import React from 'react';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const MessageBubble = ({ message }) => {
  const isAi = message.role === 'assistant';

  return (
    <div className={`flex items-start gap-3 ${isAi ? '' : 'flex-row-reverse'} mb-5 animate-slide-up`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
        isAi
          ? 'bg-primary-600/20 text-primary-400 border-primary-500/30'
          : 'bg-slate-700 text-slate-300 border-slate-600'
      }`}>
        {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>

      {/* Bubble */}
      <div className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
        isAi
          ? 'bg-white/5 border border-white/10 text-slate-200 rounded-tl-sm'
          : 'bg-primary-600 text-white rounded-tr-sm shadow-lg'
      }`}>
        {isAi ? (
          <div className="space-y-2 [&_p]:mb-1 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4 [&_li]:mb-0.5 [&_strong]:text-white [&_strong]:font-semibold [&_code]:bg-black/30 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono [&_pre]:bg-black/40 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <p className="whitespace-pre-wrap">{message.content}</p>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
