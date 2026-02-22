
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { DevOpsSection } from './components/DevOpsSection';
import { HobbiesSection } from './components/HobbiesSection';
import { ContactSection } from './components/ContactSection';
import { Navbar } from './components/Navbar';
import { TerminalOverlay } from './components/TerminalOverlay';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showTerminal, setShowTerminal] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'devops', 'hobbies', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0b] text-slate-800 dark:text-zinc-300 relative">
      <div className="scanline hidden dark:block" />
      
      <Navbar 
        activeSection={activeSection} 
        onTerminalClick={() => setShowTerminal(true)} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="devops">
          <DevOpsSection />
        </section>
        
        <section id="hobbies">
          <HobbiesSection />
        </section>
        
        <section id="contact">
          <ContactSection />
        </section>
      </main>

      {showTerminal && <TerminalOverlay onClose={() => setShowTerminal(false)} />}
      
      <footer className="py-12 px-6 border-t border-slate-200 dark:border-zinc-800 text-center text-slate-500 dark:text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} • Engineered for Scale • Built with React & Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
