
import React, { useState, useEffect, useRef } from 'react';
import { queryPortfolioAI } from '../services/geminiService';

interface TerminalOverlayProps {
  onClose: () => void;
}

export const TerminalOverlay: React.FC<TerminalOverlayProps> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'user' | 'bot', text: string }[]>([
    { type: 'bot', text: 'ARCHITECT_OS v2.0.4 Connection Established...' },
    { type: 'bot', text: 'How can I assist you with the system profile today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userQuery = input.trim();
    setInput('');
    setHistory(prev => [...prev, { type: 'user', text: userQuery }]);
    setIsLoading(true);

    const response = await queryPortfolioAI(userQuery);
    setHistory(prev => [...prev, { type: 'bot', text: response || "Empty response received." }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 dark:bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-[600px] bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-[scale-in_0.3s_ease-out]">
        {/* Title Bar */}
        <div className="bg-slate-100 dark:bg-zinc-900 px-4 py-2 flex justify-between items-center border-b border-slate-200 dark:border-zinc-800">
          <div className="flex items-center space-x-2 group">
            <div className="w-3 h-3 rounded-full bg-red-500/30 dark:bg-red-500/50 group-hover:bg-red-500 transition-colors" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/30 dark:bg-yellow-500/50 group-hover:bg-yellow-500 transition-colors" />
            <div className="w-3 h-3 rounded-full bg-green-500/30 dark:bg-green-500/50 group-hover:bg-green-500 transition-colors" />
            <span className="ml-4 font-mono text-[10px] text-slate-400 dark:text-zinc-500 uppercase tracking-widest group-hover:text-emerald-500 transition-colors">system_terminal_query.sh</span>
          </div>
          <button onClick={onClose} className="text-slate-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 transition-all hover:scale-125 active:scale-90 p-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Console Area */}
        <div 
          ref={scrollRef}
          className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-4 bg-slate-50 dark:bg-transparent"
        >
          {history.map((entry, i) => (
            <div key={i} className={`flex ${entry.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded transition-all hover:scale-[1.02] ${
                entry.type === 'user' ? 'bg-slate-200 dark:bg-zinc-800 text-slate-800 dark:text-zinc-300 hover:shadow-lg' : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/5'
              }`}>
                <span className="opacity-50 mr-2">{entry.type === 'user' ? '>' : '$'}</span>
                {entry.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-emerald-600 dark:text-emerald-400 animate-pulse">
              $ Processing query...
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-zinc-900/50 border-t border-slate-200 dark:border-zinc-800 flex space-x-4 transition-all focus-within:bg-slate-50 dark:focus-within:bg-zinc-900 group">
          <span className="text-emerald-600 dark:text-emerald-500 font-mono self-center transition-transform group-focus-within:scale-150">&gt;</span>
          <input 
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about my tech stack, projects, or bike..."
            className="flex-1 bg-transparent border-none outline-none text-emerald-700 dark:text-emerald-400 font-mono placeholder:text-slate-300 dark:placeholder:text-zinc-700"
          />
        </form>
      </div>
    </div>
  );
};
