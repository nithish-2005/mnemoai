import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, Activity, AlertTriangle, CheckSquare, 
  Search, ExternalLink, ChevronRight, Brain 
} from 'lucide-react';

const Admin = () => {
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState({
    totalCustomers: 0,
    activeSessions: 0,
    avgFrustration: 0,
    openTickets: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/customer/all`);
      setCustomers(data);
      
      // Compute mock/real stats
      const total = data.length;
      const issues = data.reduce((acc, c) => acc + (c.frustrationScore > 5 ? 1 : 0), 0);
      const avg = (data.reduce((acc, c) => acc + c.frustrationScore, 0) / total).toFixed(1);
      
      setStats({
        totalCustomers: total,
        activeSessions: Math.floor(total * 0.4),
        avgFrustration: avg,
        openTickets: issues
      });
    } catch (err) {
      console.error('Admin data fetch error');
    }
  };

  const StatCard = ({ label, value, icon: Icon, color }) => (
    <div className="bg-maroon-dark/20 border border-white/10 rounded-2xl p-6 flex items-center justify-between">
      <div>
        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{label}</p>
        <p className="text-white text-3xl font-display font-bold">{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream flex flex-col font-body">
      {/* Admin Header */}
      <header className="bg-maroon px-10 py-8 shrink-0">
        <div className="flex justify-between items-center mb-10">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display text-3xl font-bold text-sandal">Mnemo Dashboard</h1>
              <span className="bg-sandal/20 text-sandal text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-sandal/30">
                Staff Access
              </span>
            </div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em] mt-2">
              Memory Audit & Control Center
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white text-sm font-display font-bold">Admin User</p>
              <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Global Controller</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sandal flex items-center justify-center text-maroon font-bold font-display">
              AD
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard label="Total Intelligence" value={stats.totalCustomers} icon={Users} color="text-sandal" />
          <StatCard label="Live Sessions" value={stats.activeSessions} icon={Activity} color="text-green-400" />
          <StatCard label="Avg Frustration" value={stats.avgFrustration} icon={AlertTriangle} color="text-amber-400" />
          <StatCard label="Pending Memory" value={stats.openTickets} icon={CheckSquare} color="text-red-400" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-10 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-maroon font-display text-2xl font-bold">Customer Directory</h2>
            <p className="text-maroon/50 text-xs font-medium uppercase tracking-widest mt-1">Audit all active and archived profiles</p>
          </div>
          <div className="relative group w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon/30 group-focus-within:text-maroon transition-colors" />
            <input 
              type="text" 
              placeholder="Filter by name, email, or issue..."
              className="w-full bg-white border border-sandal-light rounded-2xl pl-12 pr-4 py-3 text-sm text-text-dark font-medium focus:outline-none focus:border-maroon/40 shadow-sm"
            />
          </div>
        </div>

        {/* Intelligence Table */}
        <div className="bg-white border border-sandal-light rounded-2xl overflow-hidden shadow-xl shadow-maroon/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sandal-pale/50 border-b border-sandal-light">
                <th className="px-6 py-4 text-[10px] font-black text-maroon/60 uppercase tracking-widest">Customer Intelligence</th>
                <th className="px-6 py-4 text-[10px] font-black text-maroon/60 uppercase tracking-widest">Plan Tier</th>
                <th className="px-6 py-4 text-[10px] font-black text-maroon/60 uppercase tracking-widest">Frustration Index</th>
                <th className="px-6 py-4 text-[10px] font-black text-maroon/60 uppercase tracking-widest">Recent Context</th>
                <th className="px-6 py-4 text-[10px] font-black text-maroon/60 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sandal-light/60">
              {customers.map((c) => (
                <tr key={c.customerId} className="hover:bg-sandal-pale/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-maroon-pale border border-maroon-mid/30 flex items-center justify-center font-display font-bold text-maroon text-sm">
                        {c.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-maroon font-display leading-none">{c.name}</p>
                        <p className="text-[10px] text-maroon/40 font-medium uppercase tracking-widest mt-1.5">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`badge ${
                      c.plan === 'enterprise' ? 'badge-enterprise' : 
                      c.plan === 'pro' ? 'badge-pro' : 'badge-free'
                    }`}>
                      {c.plan}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-1.5 bg-sandal-light rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-700 ${
                            c.frustrationScore >= 7 ? 'bg-red-500' : 
                            c.frustrationScore >= 4 ? 'bg-amber-400' : 'bg-green-400'
                          }`}
                          style={{ width: `${c.frustrationScore * 10}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold font-display ${
                        c.frustrationScore >= 7 ? 'text-red-600' : 
                        c.frustrationScore >= 4 ? 'text-amber-600' : 'text-green-600'
                      }`}>
                        {c.frustrationScore}/10
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-[11px] text-maroon/60 font-body italic truncate max-w-[180px]">
                      Searching for billing issues...
                    </p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-maroon-pale text-maroon border border-maroon-mid/30 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-maroon-pale/70 transition-all">
                      Audit Memory <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {customers.length === 0 && (
             <div className="text-center py-20 opacity-30">
               <Brain className="w-12 h-12 mx-auto mb-3" />
               <p className="font-display font-bold text-lg uppercase tracking-widest">No intelligence found</p>
               <p className="text-xs font-bold uppercase mt-2">Database is empty</p>
             </div>
          )}
        </div>
      </main>

      <footer className="p-8 text-center bg-maroon-pale/30 border-t border-sandal-light">
        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-maroon/30">
          Mnemo Intelligence Engine • Security Authenticated • Version 2.0.4
        </p>
      </footer>
    </div>
  );
};

export default Admin;
