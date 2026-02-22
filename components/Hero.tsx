
import React, { useEffect, useState } from 'react';

export const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "I build resilient distributed systems and orchestrate global-scale infrastructure.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-center px-6 md:px-24 overflow-hidden bg-slate-50 dark:bg-transparent pt-20">
      {/* Code Rain Background */}
      <div className="absolute inset-0 opacity-[0.05] dark:opacity-10 pointer-events-none select-none font-mono text-[10px] leading-tight flex flex-wrap content-start overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="w-1/4 p-2 text-slate-400 dark:text-emerald-300">
            {`import { createServer } from 'node:http';
const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'UP', load: Math.random() }));
});
server.listen(3000, '127.0.0.1');`}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-5xl">
        <h2 className="text-emerald-600 dark:text-emerald-500 font-mono text-sm mb-6 tracking-[0.3em] uppercase font-bold">
          &gt; Senior Backend & DevOps Engineer
        </h2>
        <h1 className="text-6xl md:text-[9rem] font-extrabold text-slate-900 dark:text-white mb-10 tracking-tight leading-[0.9] md:leading-[0.85]">
          Evolving <span className="text-emerald-600 dark:text-emerald-500">Silicon</span> <br /> 
          Into <span className="text-emerald-600 dark:text-emerald-500">Systems</span>.
        </h1>
        <p className="text-xl md:text-3xl text-slate-600 dark:text-zinc-400 font-light max-w-3xl leading-relaxed min-h-[4rem]">
          {displayText}<span className="inline-block w-2 h-8 bg-emerald-600 dark:bg-emerald-500 ml-2 animate-pulse align-middle" />
        </p>
        
        <div className="mt-14 flex flex-wrap gap-6">
          <button className="px-10 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-sm hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:text-white transition-all transform hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] active:scale-95 text-sm uppercase tracking-widest">
            VIEW PROJECTS
          </button>
          <button className="px-10 py-4 border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 font-bold rounded-sm hover:border-emerald-600 dark:hover:border-emerald-500 transition-all transform hover:scale-105 active:scale-95 text-sm uppercase tracking-widest">
            GET CV
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-zinc-500 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-slate-400 dark:bg-zinc-500 mt-2 rounded-full" />
        </div>
      </div>
    </div>
  );
};
