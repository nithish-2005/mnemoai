import React from 'react';

const FrustrationMeter = ({ score }) => {
  // 0-3: low, 4-6: mid, 7-10: high
  const getLevelColor = (val) => {
    if (val >= 7) return 'bg-gradient-to-r from-red-400 to-red-700';
    if (val >= 4) return 'bg-amber-400';
    return 'bg-green-400';
  };

  const getTextColor = (val) => {
    if (val >= 7) return 'text-red-600';
    if (val >= 4) return 'text-amber-600';
    return 'text-green-600';
  };

  return (
    <div className="mt-4" title="Updated this session">
      <div className="flex justify-between text-xs mb-1.5 font-body">
        <span className="text-maroon/60 font-medium">Frustration Score</span>
        <span className={`font-bold transition-all duration-300 ${getTextColor(score)} animate-pulse-once`}>
          {score}/10
        </span>
      </div>
      <div className="h-2 bg-sandal-light rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-700 ease-out ${getLevelColor(score)}`}
          style={{ width: `${(score / 10) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default FrustrationMeter;
