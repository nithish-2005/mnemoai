import React, { useState } from 'react';
import CustomerCard from './CustomerCard';
import MemoryTimeline from './MemoryTimeline';
import MoodInsights from './MoodInsights';
import { User, Brain, Ticket, Fingerprint } from 'lucide-react';

const RightPanel = ({ customer, memories, tickets }) => {
  const [activeTab, setActiveTab] = useState('memory');

  const tabs = [
    { id: 'memory', label: 'Intelligence', icon: Fingerprint },
    { id: 'profile', label: 'Identity', icon: User },
    { id: 'tickets', label: 'Audit', icon: Ticket },
  ];

  return (
    <div className="w-[300px] h-full bg-cream border-l border-sandal-light flex flex-col shrink-0">
      {/* Tabs Header */}
      <div className="flex bg-sandal-pale border-b border-sandal-light shrink-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all flex flex-col items-center gap-1.5 relative ${
                activeTab === tab.id 
                  ? 'text-maroon bg-white' 
                  : 'text-maroon/40 hover:text-maroon/60'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${activeTab === tab.id ? 'text-maroon' : 'text-maroon/30'}`} />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-maroon" />
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-5">
        {activeTab === 'profile' && customer && (
          <div className="animate-fade-slide-up">
            <CustomerCard customer={customer} />
          </div>
        )}
        
        {activeTab === 'memory' && (
          <div className="animate-fade-slide-up">
            <h3 className="text-[10px] font-black text-maroon/40 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Brain className="w-3 h-3" /> Hindsight Timeline
            </h3>
            
            <MoodInsights score={customer?.frustrationScore || 0} />
            
            <div className="mt-8">
               <h4 className="text-[9px] font-black text-maroon/20 uppercase tracking-[0.2em] mb-4">Historical Synthesis</h4>
               <MemoryTimeline memories={memories} />
            </div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="animate-fade-slide-up space-y-3">
             <h3 className="text-[10px] font-black text-maroon/40 uppercase tracking-[0.2em] mb-4">Active & History</h3>
             {tickets && tickets.length > 0 ? (
               tickets.map(t => (
                 <div key={t.ticketId} className="bg-white border border-sandal-light rounded-xl p-3 shadow-sm">
                   <div className="flex justify-between items-start mb-2">
                     <span className="text-[10px] font-bold text-maroon/40 border border-sandal-light px-1.5 py-0.5 rounded leading-none">
                       {t.ticketId}
                     </span>
                     <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                       t.status === 'open' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                     }`}>
                       {t.status}
                     </span>
                   </div>
                   <p className="text-xs font-semibold text-text-dark font-display mb-1">{t.issue}</p>
                   <p className="text-[10px] text-maroon/50 font-body">{new Date(t.createdAt).toLocaleDateString()}</p>
                 </div>
               ))
             ) : (
               <div className="text-center py-10 opacity-30">
                 <Ticket className="w-8 h-8 mx-auto mb-2" />
                 <p className="text-xs font-bold uppercase">No open issues</p>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RightPanel;
