import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MemoryTimeline = ({ memories }) => {
  if (!memories || memories.length === 0) {
    return (
      <div className="text-center py-12 px-6 border border-dashed border-maroon/10 rounded-2xl">
        <p className="text-[10px] font-black text-maroon/30 uppercase tracking-[0.2em]">
          This is their first session
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 relative">
      <AnimatePresence mode="popLayout">
        {memories.map((m, index) => (
          <motion.div
            key={m._id || index}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-sandal-light rounded-xl p-4 shadow-sm relative overflow-hidden group"
          >
            {/* Left Accent Bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-maroon" />

            {/* Date and New Badge */}
            <div className="flex items-center mb-2">
              <span className="text-[9px] font-bold text-maroon/40 uppercase tracking-[0.15em]">
                {new Date(m.createdAt).toLocaleDateString()}
              </span>
              {index === 0 && (
                <span className="ml-2 bg-maroon text-sandal-pale text-[8px] px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider animate-pulse">
                  NEW
                </span>
              )}
            </div>

            {/* Summary */}
            <p className="text-[11.5px] text-maroon/90 font-medium leading-relaxed font-body mb-3">
              {m.summary}
            </p>

            {/* Tags Row */}
            <div className="flex flex-wrap gap-1.5">
              {m.unresolvedIssues?.map((issue, i) => (
                <span key={i} className="bg-maroon-pale text-maroon text-[9px] px-2 py-0.5 rounded-full font-bold border border-maroon-mid/30">
                  ⚠️ {issue}
                </span>
              ))}
              {m.resolvedIssues?.map((issue, i) => (
                <span key={i} className="bg-green-50 text-green-700 text-[9px] px-2 py-0.5 rounded-full font-bold border border-green-200">
                  ✓ {issue}
                </span>
              ))}
              <span className="bg-sandal-pale text-sandal-dark text-[9px] px-2 py-0.5 rounded-full font-bold border border-sandal">
                Mode: {m.customerMood || 'Neutral'}
              </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MemoryTimeline;
