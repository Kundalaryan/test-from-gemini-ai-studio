
import React from 'react';

export const ContactSection: React.FC = () => {
  return (
    <div className="py-32 px-6 md:px-24 bg-gradient-to-b from-slate-50 to-white dark:from-[#0a0a0b] dark:to-[#050505]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-emerald-600 dark:text-emerald-500 font-mono text-sm tracking-widest mb-4 uppercase">Let's Interface</h2>
        <h3 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-12 tracking-tighter">New Socket?</h3>
        
        <div className="bg-white dark:bg-zinc-900/40 p-10 rounded-3xl border border-slate-200 dark:border-zinc-800 shadow-xl dark:shadow-none backdrop-blur-sm text-left transition-all hover:shadow-2xl hover:border-emerald-500/20">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 group">
                <label className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase transition-colors group-focus-within:text-emerald-500">IDENTIFIER</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 p-4 text-slate-900 dark:text-white focus:border-emerald-600 dark:focus:border-emerald-500 outline-none transition-all rounded-lg focus:shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:border-slate-300 dark:hover:border-zinc-700"
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase transition-colors group-focus-within:text-emerald-500">PROTOCOL</label>
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 p-4 text-slate-900 dark:text-white focus:border-emerald-600 dark:focus:border-emerald-500 outline-none transition-all rounded-lg focus:shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:border-slate-300 dark:hover:border-zinc-700"
                />
              </div>
            </div>
            <div className="space-y-2 group">
              <label className="text-xs font-mono text-slate-500 dark:text-zinc-500 uppercase transition-colors group-focus-within:text-emerald-500">PAYLOAD</label>
              <textarea 
                rows={5}
                placeholder="Message transmission details..."
                className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 p-4 text-slate-900 dark:text-white focus:border-emerald-600 dark:focus:border-emerald-500 outline-none transition-all rounded-lg resize-none focus:shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:border-slate-300 dark:hover:border-zinc-700"
              />
            </div>
            <button 
              type="submit"
              className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-emerald-900/10 dark:shadow-emerald-900/20 hover:shadow-emerald-500/30"
            >
              ESTABLISH CONNECTION
            </button>
          </form>
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
          <a href="#" className="font-mono text-slate-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-500 transition-all hover:scale-110 active:scale-95">GITHUB</a>
          <a href="#" className="font-mono text-slate-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-500 transition-all hover:scale-110 active:scale-95">LINKEDIN</a>
          <a href="#" className="font-mono text-slate-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-500 transition-all hover:scale-110 active:scale-95">TWITTER</a>
          <a href="#" className="font-mono text-slate-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-500 transition-all hover:scale-110 active:scale-95">RESUME.PDF</a>
        </div>
      </div>
    </div>
  );
};
