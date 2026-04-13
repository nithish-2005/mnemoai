import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const useSocket = (customerId, onMemorySaved, onTicketUpdated) => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState(localStorage.getItem('mnemo_sessionId') || '');
  const socketRef = useRef(null);
  const streamBufferRef = useRef('');

  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_SERVER_URL);
    
    socketRef.current.on('connect', () => {
        const email = localStorage.getItem('mnemo_user_email');
        if (email && customerId) {
            socketRef.current.emit('join_session', { email, customerId });
        }
    });

    socketRef.current.on('session_ready', (data) => {
        setSessionId(data.sessionId);
        localStorage.setItem('mnemo_sessionId', data.sessionId);
    });
    
    socketRef.current.on('agent_message_chunk', (chunk) => {
      const chunkStr = typeof chunk === 'string' ? chunk : (chunk?.content || "");
      streamBufferRef.current += chunkStr;
      
      setMessages(prev => {
        const last = prev.length > 0 ? prev[prev.length - 1] : null;
        if (last && last.role === 'assistant' && last.streaming) {
          const updatedMessages = [...prev];
          updatedMessages[updatedMessages.length - 1] = { 
            ...last, 
            content: streamBufferRef.current,
            timestamp: last.timestamp || new Date()
          };
          return updatedMessages;
        }
        return [...prev, { 
          role: 'assistant', 
          content: chunkStr, 
          streaming: true,
          timestamp: new Date()
        }];
      });
    });
    
    socketRef.current.on('agent_message_done', (data) => {
      setMessages(prev => prev.map((m, i) => 
        i === prev.length - 1 ? { ...m, content: data?.fullContent || m.content, streaming: false } : m
      ));
      streamBufferRef.current = '';
    });
    
    socketRef.current.on('agent_typing', (val) => setIsTyping(val));
    
    socketRef.current.on('memory_saved', (data) => {
        if (onMemorySaved) onMemorySaved(data.memory);
    });

    socketRef.current.on('ticket_updated', (data) => {
        if (onTicketUpdated) onTicketUpdated(data.ticket);
    });

    socketRef.current.on('error', (err) => {
        console.error('Socket error:', err);
    });
    
    return () => socketRef.current.disconnect();
  }, [customerId]);

  const sendMessage = (message) => {
    if (!message.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: message, timestamp: new Date() }]);
    socketRef.current.emit('user_message', { sessionId, customerId, message });
  };

  const setStatus = (status, ticketId) => {
    socketRef.current.emit('update_status', { sessionId, customerId, status, ticketId });
  };

  const endSession = () => {
    socketRef.current.emit('end_session', { sessionId, customerId });
  };

  return { messages, isTyping, sessionId, sendMessage, setStatus, endSession };
};

export default useSocket;
