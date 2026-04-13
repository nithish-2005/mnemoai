import React from 'react';
import { Brain, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ message, type = 'memory', visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          className="fixed top-6 right-6 z-[100]"
        >
          <div className="bg-maroon text-sandal-pale px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-maroon-light">
             <div className="w-10 h-10 rounded-xl bg-maroon-light flex items-center justify-center">
                {type === 'memory' ? (
                  <Brain className="w-5 h-5 text-sandal" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                )}
             </div>
             <div>
               <p className="text-[10px] font-black uppercase tracking-[0.2em] text-sandal/50 leading-none mb-1.5">
                 System Notification
               </p>
               <p className="text-sm font-display font-bold leading-none">{message}</p>
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
