import React from 'react';

const MoodInsights = ({ score = 0 }) => {
  // Generate a mock "Wave" path based on frustration/mood
  const getWavePath = () => {
    const points = [];
    for (let i = 0; i <= 10; i++) {
      const x = (i / 10) * 100;
      // High score = more erratic waves
      const amplitude = 5 + (score * 1.5);
      const frequency = 0.5 + (i * 0.4); // Use i for frequency shift
      const y = 25 + Math.sin(frequency) * amplitude;
      points.push(`L ${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M 0,25 ${points.join(' ')} L 100,50 L 0,50 Z`;
  };

  return (
    <div className="bg-white/40 backdrop-blur-sm border border-sandal-light rounded-2xl p-4 mt-6 overflow-hidden relative group">
      <div className="flex justify-between items-center mb-4 relative z-10">
        <div>
           <p className="text-[8px] font-black uppercase tracking-[0.2em] text-maroon/40 leading-none mb-1">Neural Mood Flux</p>
           <p className="text-xs font-display font-bold text-maroon">Identity Resonance</p>
        </div>
        <div className="w-8 h-8 rounded-lg bg-maroon-pale border border-maroon-mid/20 flex items-center justify-center text-[10px] font-bold text-maroon">
          {score * 10}%
        </div>
      </div>

      <div className="h-16 relative">
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full">
          <path 
            d={getWavePath()} 
            fill="url(#moodGradient)" 
            className="transition-all duration-1000 ease-in-out"
          />
          <defs>
            <linearGradient id="moodGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6B1E2E" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6B1E2E" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Floating Data Points */}
        <div className="absolute top-2 left-1/4 w-1 h-1 bg-maroon rounded-full animate-ping" />
        <div className="absolute top-8 left-2/3 w-1 h-1 bg-maroon/30 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
      </div>

      <p className="text-[7px] font-bold uppercase tracking-[0.3em] text-maroon/20 mt-3 text-center">
        Real-time emotional synthesis active
      </p>
    </div>
  );
};

export default MoodInsights;
