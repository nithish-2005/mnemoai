import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import useSocket from '../hooks/useSocket';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import RightPanel from '../components/RightPanel';
import Toast from '../components/Toast';
import { Brain } from 'lucide-react';

const Chat = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [activeCustomerId, setActiveCustomerId] = useState(localStorage.getItem('mnemo_customerId'));
  const [context, setContext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: '' });

  // useSocket hook with memory_saved and ticket_updated callbacks
  const { messages, isTyping, sessionId, sendMessage, setStatus, endSession } = useSocket(
    activeCustomerId, 
    (newMemory) => {
      // Refresh memory timeline instantly
      setContext(prev => ({
        ...prev,
        memories: [newMemory, ...(prev?.memories || [])]
      }));
      showToast("Memory saved — Mnemo will remember this session");
    },
    (updatedTicket) => {
      // Refresh audit (tickets) list instantly
      setContext(prev => {
        if (!prev) return prev;
        
        const isExisting = prev.openTickets?.find(t => t.ticketId === updatedTicket.ticketId) || 
                          prev.resolvedTickets?.find(t => t.ticketId === updatedTicket.ticketId);

        let newOpen = prev.openTickets || [];
        let newResolved = prev.resolvedTickets || [];

        // Remove from both lists first to avoid duplicates
        newOpen = newOpen.filter(t => t.ticketId !== updatedTicket.ticketId);
        newResolved = newResolved.filter(t => t.ticketId !== updatedTicket.ticketId);

        if (updatedTicket.status === 'resolved') {
          newResolved = [updatedTicket, ...newResolved];
        } else {
          newOpen = [updatedTicket, ...newOpen];
        }

        return { ...prev, openTickets: newOpen, resolvedTickets: newResolved };
      });

      showToast(`Audit Updated: ${updatedTicket.status.toUpperCase()}`);
      
      // Refresh customer frustration score in UI
      fetchContext(); 
    }
  );

  const showToast = (msg) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => setToast({ visible: false, message: '' }), 4000);
  };

  useEffect(() => {
    if (!activeCustomerId) {
        navigate('/login');
        return;
    }
    fetchCustomers();
  }, []);

  useEffect(() => {
    if (activeCustomerId) {
      localStorage.setItem('mnemo_customerId', activeCustomerId);
      fetchContext();
    }
  }, [activeCustomerId]);

  const handleCustomerChange = (id) => {
    setActiveCustomerId(id);
    // Force a reload of the socket session by updating localStorage first
    localStorage.setItem('mnemo_customerId', id);
  };

  const fetchCustomers = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/customer/all`);
      setCustomers(data);
    } catch (err) {
      console.error('Failed to fetch customers');
    }
  };

  const fetchContext = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/customer/${activeCustomerId}/context`);
      setContext(data);
    } catch (err) {
      console.error('Data loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-cream overflow-hidden font-body">
      {/* Premium Toast Notification */}
      <Toast message={toast.message} visible={toast.visible} />

      {/* 260px Sidebar */}
      <Sidebar 
        customers={customers} 
        activeCustomerId={activeCustomerId} 
        onCustomerSelect={handleCustomerChange}
        sessionId={sessionId}
      />

      {/* 1fr Main Chat Area */}
      <ChatWindow 
        messages={messages}
        isTyping={isTyping}
        sendMessage={sendMessage}
        setStatus={setStatus}
        onEnd={endSession}
        customer={context?.customer}
        sessionId={sessionId}
      />

      {/* 300px Right Intelligence Panel */}
      <RightPanel 
        customer={context?.customer}
        memories={context?.memories}
        tickets={context?.openTickets}
      />
    </div>
  );
};

export default Chat;
