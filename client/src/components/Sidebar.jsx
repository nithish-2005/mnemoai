import React from 'react';
import { Search, User, MessageSquare, Activity } from 'lucide-react';

const Sidebar = ({ customers, activeCustomerId, onCustomerSelect, sessionId }) => {
  return (
    <div className="w-[280px] h-full bg-maroon flex flex-col shrink-0 border-r border-white/5 relative">
      {/* Branded Header with Pulse */}
      <div className="px-8 py-10 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-sandal animate-ping" />
            <h1 className="font-display text-sandal text-3xl font-bold tracking-tight">Mnemo</h1>
        </div>
        <p className="text-white/20 text-[9px] font-black uppercase tracking-[0.4em] ml-5 leading-none">
          Intelligence Audit
        </p>
      </div>

      {/* Global Search Interface */}
      <div className="px-5 py-6">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20 group-focus-within:text-sandal transition-colors" />
          <input 
            type="text"
            placeholder="Search Identity Database..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-[11px] text-white/80 placeholder:text-white/20 focus:outline-none focus:border-sandal/40 transition-all font-body"
          />
        </div>
      </div>

      {/* Identity Feed */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-1.5 pb-8">
        <h3 className="px-5 mb-4 text-[9px] font-black uppercase tracking-[0.3em] text-white/20 flex items-center gap-2">
           <Activity className="w-3 h-3" /> Live Contexts
        </h3>
        {customers.map((c) => (
          <button
            key={c.customerId}
            onClick={() => onCustomerSelect(c.customerId)}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all group relative overflow-hidden ${
              activeCustomerId === c.customerId 
                ? 'bg-sandal/15 ring-1 ring-sandal/30' 
                : 'hover:bg-white/5'
            }`}
          >
            {activeCustomerId === c.customerId && (
              <div className="absolute left-0 top-3 bottom-3 w-1 bg-sandal rounded-r-full" />
            )}
            
            <div className="flex justify-between items-start mb-1">
              <span className={`text-sm font-semibold font-display transition-colors ${
                activeCustomerId === c.customerId ? 'text-sandal' : 'text-white/90 group-hover:text-white'
              }`}>
                {c.name}
              </span>
              <div className={`w-[7px] h-[7px] rounded-full mt-1 ${
                c.frustrationScore >= 7 ? 'bg-red-400' :
                c.frustrationScore >= 4 ? 'bg-amber-400' : 'bg-green-400'
              }`} />
            </div>
            
            <div className="flex items-center gap-2 text-[10px] font-medium text-white/40 uppercase tracking-wider">
              <span className="truncate">{c.plan}</span>
              <span>•</span>
              <span>{c.totalSessions} sessions</span>
            </div>
          </button>
        ))}
      </div>

      {/* Agent Footer */}
      <div className="p-4 border-t border-white/10 bg-maroon-dark/30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sandal flex items-center justify-center font-display font-bold text-maroon text-sm shadow-inner">
            M
          </div>
          <div>
            <p className="text-white/90 text-[13px] font-display font-semibold leading-none">Mnemo AI</p>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-wider mt-1 leading-none">Always remembers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
