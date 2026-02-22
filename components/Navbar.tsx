
import React from 'react';

interface NavbarProps {
  activeSection: string;
  onTerminalClick: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onTerminalClick, theme, onToggleTheme }) => {
  const navItems = [
    { label: 'System.root', href: '#home' },
    { label: 'Pipelines', href: '#devops' },
    { label: 'Hardware', href: '#hobbies' },
    { label: 'Connect', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-5 flex justify-between items-center bg-white/80 dark:bg-[#0a0a0b]/80 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800 transition-all">
      <div className="flex items-center space-x-3 group cursor-default">
        <div className="w-3.5 h-3.5 bg-emerald-500 rounded-full animate-pulse group-hover:shadow-[0_0_12px_rgba(16,185,129,0.8)] transition-shadow" />
        <span className="font-mono font-bold text-slate-900 dark:text-white tracking-tighter text-lg transition-transform group-hover:scale-105">ARCHITECT_v2.0</span>
      </div>
      
      <div className="hidden lg:flex items-center space-x-10">
        <div className="flex items-center space-x-10">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-mono text-xs uppercase tracking-[0.2em] transition-all hover:scale-110 active:scale-95 py-2 ${
                activeSection === item.href.slice(1) ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
        
        <div className="flex items-center space-x-6 border-l border-slate-200 dark:border-zinc-800 pl-10 h-10">
          <button
            onClick={onToggleTheme}
            className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all hover:rotate-12 active:scale-90 text-slate-500 dark:text-zinc-400"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.071 16.071l.707.707M7.636 7.636l.707.707M12 8a4 4 0 110 8 4 4 0 010-8z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
          
          <button
            onClick={onTerminalClick}
            className="px-6 py-2 border border-emerald-600/30 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold hover:bg-emerald-500 hover:text-white dark:hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all rounded-sm active:scale-95 tracking-widest"
          >
            QUERY_AI
          </button>
        </div>
      </div>
      
      {/* Mobile Toggle Placeholder (Visual alignment only) */}
      <div className="lg:hidden flex items-center space-x-4">
          <button onClick={onToggleTheme} className="p-2 text-slate-500 dark:text-zinc-400">
             {theme === 'dark' ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.071 16.071l.707.707M7.636 7.636l.707.707M12 8a4 4 0 110 8 4 4 0 010-8z" /></svg> : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>}
          </button>
          <div className="w-6 h-[2px] bg-slate-900 dark:bg-white"></div>
      </div>
    </nav>
  );
};
