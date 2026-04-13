import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle2, AlertCircle, HelpCircle, Power, User, Brain } from 'lucide-react';
import TypingIndicator from './TypingIndicator';

const ChatWindow = ({ messages, isTyping, sendMessage, setStatus, onEnd, customer, sessionId }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);
  const [isEnded, setIsEnded] = useState(false);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isEnded) return;
    sendMessage(input);
    setInput('');
  };

  const handleEnd = () => {
    setIsEnded(true);
    onEnd();
  };

  const initials = customer?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'C';

  return (
    <div className="flex-1 flex flex-col h-full bg-white border-l border-r border-sandal-light relative">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-sandal-light flex justify-between items-center bg-sandal-pale/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-maroon-pale border-2 border-maroon-mid flex items-center justify-center font-display font-bold text-maroon text-sm shadow-sm">
            {initials}
          </div>
          <div>
            <h2 className="text-base font-bold text-maroon font-display leading-none">{customer?.name || 'Customer'}</h2>
            <p className="text-[10px] text-maroon/60 font-semibold uppercase tracking-widest mt-1">
              {isEnded ? 'Session Archived' : 'Live Interaction'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className={`badge ${
            customer?.plan === 'enterprise' ? 'badge-enterprise' : 
            customer?.plan === 'pro' ? 'badge-pro' : 'badge-free'
          }`}>
            {customer?.plan || 'Free'}
          </span>
          {!isEnded && (
            <button 
              onClick={handleEnd}
              className="flex items-center gap-2 px-3 py-1.5 bg-maroon-pale text-maroon border border-maroon-mid/30 hover:bg-maroon-pale/70 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all"
            >
              End Session <Power className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-white" ref={scrollRef}>
        {messages.length === 0 && !isTyping && (
           <div className="h-full flex flex-col items-center justify-center opacity-20 text-maroon">
             <Brain className="w-16 h-16 mb-4" />
             <p className="font-display font-bold text-lg uppercase tracking-[0.2em]">Mnemo Engine Ready</p>
             <p className="text-xs font-medium uppercase tracking-widest mt-2">Historical context loaded</p>
           </div>
        )}

        {messages.map((msg, i) => {
          const isAssistant = msg.role === 'assistant';
          const isLastMessage = i === messages.length - 1;
          
          return (
            <div key={i} className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'} animate-fade-slide-up`}>
              {/* Intelligence Tag */}
              {isAssistant && (
                <div className="flex items-center gap-2 mb-2 ml-1">
                  <span className="text-[7px] font-black uppercase tracking-[0.2em] text-maroon bg-sandal-light/30 px-1.5 py-0.5 rounded leading-none">
                    Recursive Hindsight
                  </span>
                  <span className="text-[7px] font-bold text-maroon/30 uppercase tracking-widest leading-none">
                    Confidence: 98.4%
                  </span>
                </div>
              )}
              
              <div className={`max-w-[80%] group`}>
                <div className={`px-5 py-4 shadow-[0_8px_30px_rgba(107,30,46,0.04)] leading-relaxed ${
                  isAssistant 
                    ? 'bg-sandal-pale/40 backdrop-blur-sm border border-sandal-light text-text-dark rounded-[24px] rounded-tl-[4px]' 
                    : 'bg-maroon text-white/95 rounded-[24px] rounded-tr-[4px]'
                }`}>
                  <p className="text-[13px] font-body">{msg.content}</p>
                  
                  {isAssistant && !msg.streaming && isLastMessage && !isEnded && (
                     <div className="mt-6 pt-5 border-t border-sandal-light/60 flex gap-2">
                       <button 
                         onClick={() => setStatus('resolved', null)}
                         className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all active:scale-95"
                       >
                         <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
                       </button>
                       <button 
                         onClick={() => setStatus('open', null)}
                         className="flex-1 flex items-center justify-center gap-2 py-2 bg-sandal-pale text-sandal-dark border border-sandal hover:bg-sandal/20 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all active:scale-95"
                       >
                         <HelpCircle className="w-3.5 h-3.5" /> Clarify
                       </button>
                       <button 
                         onClick={() => setStatus('escalated', null)}
                         className="flex-1 flex items-center justify-center gap-2 py-2 bg-maroon-pale text-maroon border border-maroon-mid/30 hover:bg-maroon-pale/70 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all active:scale-95"
                       >
                         <AlertCircle className="w-3.5 h-3.5" /> Escalate
                       </button>
                     </div>
                  )}
                </div>
                <p className={`text-[8px] mt-2 font-black uppercase tracking-[0.2em] text-maroon/20 px-2 ${!isAssistant && 'text-right'}`}>
                  {isAssistant ? 'Neural Synthesis' : 'External Input'} • {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Realtime'}
                </p>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-sandal-pale border border-sandal-light px-4 py-3 rounded-[4px] rounded-tr-[12px] rounded-br-[12px] rounded-bl-[12px]">
              <TypingIndicator />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-sandal-pale/30 border-t border-sandal-light">
        <form onSubmit={handleSend} className="flex gap-3">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isTyping || isEnded}
            placeholder={isEnded ? "Session has ended. View memory in Right Panel." : isTyping ? "Mnemo is synthesizing context..." : "Enter your response..."}
            className="flex-1 bg-white border border-sandal-light rounded-xl px-5 py-3 text-sm text-text-dark font-medium placeholder:text-maroon/20 focus:outline-none focus:border-maroon/40 focus:ring-1 focus:ring-maroon/20 transition-all disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping || isEnded}
            className="bg-maroon text-sandal-light rounded-xl px-6 py-3 text-sm font-bold font-display hover:bg-maroon-light active:scale-[0.97] transition-all disabled:opacity-50 shadow-md shadow-maroon/10"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <p className="text-[8px] text-maroon/30 text-center mt-3 font-black uppercase tracking-[0.25em]">
          All interactions are recorded as Hindsight Memory
        </p>
      </div>
    </div>
  );
};

export default ChatWindow;
