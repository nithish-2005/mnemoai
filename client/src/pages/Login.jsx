import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Brain, ShieldCheck, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg('Synthesizing Identity Audit...');
    
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/customer/identify`, {
        email,
        environment: {
          os: window.navigator.platform,
          browser: window.navigator.userAgent.includes('Chrome') ? 'Chrome' : 'Other'
        }
      });

      localStorage.setItem('mnemo_user_email', data.customer.email);
      localStorage.setItem('mnemo_customerId', data.customer.customerId);
      
      if (data.isReturning) {
        setStatusMsg('Aura synchronized. Accessing Hindsight Memory...');
      } else {
        setStatusMsg('New profile initialized. Welcome to the Neural Network.');
      }

      setTimeout(() => navigate('/chat'), 800);
    } catch (err) {
      console.error('Login error:', err);
      setStatusMsg('Signal failure. Is the core engine active?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6 relative overflow-hidden font-body">
      {/* Organic Brand Shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-maroon/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[500px] h-[500px] bg-sandal/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[80%] w-[300px] h-[300px] bg-maroon-pale rounded-full blur-[80px]" />

      <div className="w-full max-w-md animate-fade-slide-up relative z-10">
        <div className="bg-white/80 backdrop-blur-xl border border-sandal-light rounded-[2.5rem] p-12 shadow-[0_32px_80px_rgba(107,30,46,0.12)]">
          <div className="text-center mb-12">
           
            <h1 className="font-display text-5xl font-bold text-maroon tracking-tight mb-3">Mnemo</h1>
            <p className="font-body text-[11px] font-black uppercase tracking-[0.3em] text-maroon/40">The Support Agent That Never Forgets</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-maroon/60 uppercase tracking-[0.2em] mb-2 px-1">
                Access Identifier (Email)
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon/30 group-focus-within:text-maroon transition-colors" />
                <input 
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-sandal-pale/40 border border-sandal-light rounded-xl pl-11 pr-4 py-3.5 text-maroon font-body text-sm focus:outline-none focus:border-maroon/40 focus:ring-2 focus:ring-maroon/10 placeholder:text-maroon/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-maroon/60 uppercase tracking-[0.2em] mb-2 px-1">
                Customer ID (Optional)
              </label>
              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon/30 group-focus-within:text-maroon transition-colors" />
                <input 
                  type="text"
                  placeholder="CUST-XXX"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="w-full bg-sandal-pale/40 border border-sandal-light rounded-xl pl-11 pr-4 py-3.5 text-maroon font-body text-sm focus:outline-none focus:border-maroon/40 focus:ring-2 focus:ring-maroon/10 placeholder:text-maroon/20 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-maroon text-sandal-light font-display font-bold text-base py-4 rounded-xl hover:bg-maroon-light active:scale-[0.98] transition-all duration-200 mt-2 flex items-center justify-center gap-2 group shadow-lg shadow-maroon/20 disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-sandal-light/30 border-t-sandal-light rounded-full animate-spin" />
              ) : (
                <>
                  Initialize Session <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {statusMsg && (
            <div className={`mt-8 p-4 rounded-xl text-center text-xs font-bold font-body animate-fade-in ${
              statusMsg.includes('Welcome') 
                ? 'bg-maroon-pale text-maroon border border-maroon-mid/30' 
                : 'bg-sandal-pale text-sandal-dark border border-sandal/30'
            }`}>
              {statusMsg}
            </div>
          )}
        </div>

       
      </div>
    </div>
  );
};

export default Login;
