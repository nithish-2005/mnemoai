import React from 'react';

const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-1.5 px-2 py-1">
      {[0, 200, 400].map(delay => (
        <span 
          key={delay} 
          className="w-1.5 h-1.5 rounded-full bg-sandal animate-bounce" 
          style={{ animationDelay: `${delay}ms` }} 
        />
      ))}
      <span className="text-[10px] font-bold uppercase tracking-widest text-maroon/40 ml-2 font-body">
        Mnemo is thinking...
      </span>
    </div>
  );
};

export default TypingIndicator;
