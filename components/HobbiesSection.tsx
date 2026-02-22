
import React, { useState, useMemo } from 'react';

interface HardwareComponent {
  id: string;
  name: string;
  type: string;
  description: string;
  specs: string;
  clockSpeed?: string; // For the logic analyzer simulation
  powerDraw?: string;
  position: { top: string; left: string; width: string; height: string };
  traces: string[]; // SVG path coordinates or simple descriptors
}

const HARDWARE_PARTS: HardwareComponent[] = [
  {
    id: 'mcu',
    name: 'STM32-H7 Core',
    type: 'Processing Unit',
    description: 'The central nervous system. Dual-core architecture handling real-time task scheduling and system interrupts.',
    specs: '480MHz / 2MB Flash / 1MB RAM',
    clockSpeed: 'high',
    powerDraw: 'High (85mW)',
    position: { top: '35%', left: '35%', width: '30%', height: '30%' },
    traces: ['M 50,50 L 10,10', 'M 50,50 L 90,10', 'M 50,50 L 10,90', 'M 50,50 L 90,90']
  },
  {
    id: 'ram',
    name: 'SDRAM Array',
    type: 'Volatile Memory',
    description: 'External high-speed memory for buffering large datasets and managing complex data structures in real-time.',
    specs: '32MB / 166MHz / 32-bit Bus',
    clockSpeed: 'medium',
    powerDraw: 'Medium (45mW)',
    position: { top: '10%', left: '35%', width: '30%', height: '15%' },
    traces: ['M 50,15 L 50,35']
  },
  {
    id: 'vrm',
    name: 'Power Stage',
    type: 'Voltage Regulator',
    description: 'Clean power delivery. Multi-phase buck converter for ultra-stable 3.3V and 1.8V supply rails.',
    specs: 'Input 12V / Efficiency 94%',
    clockSpeed: 'low',
    powerDraw: 'Low (Active)',
    position: { top: '35%', left: '10%', width: '15%', height: '30%' },
    traces: ['M 10,50 L 35,50']
  },
  {
    id: 'storage',
    name: 'QSPI Flash',
    type: 'Persistence Layer',
    description: 'Non-volatile storage for firmware images and telemetry logs. Serial quad interface for high throughput.',
    specs: '128Mbit / 133MHz / Quad-SPI',
    clockSpeed: 'medium',
    powerDraw: 'Low (12mW)',
    position: { top: '75%', left: '45%', width: '10%', height: '15%' },
    traces: ['M 50,75 L 50,65']
  }
];

const LogicAnalyzer = ({ speed }: { speed: string }) => {
  const duration = speed === 'high' ? '0.5s' : speed === 'medium' ? '1.5s' : '3s';
  return (
    <div className="flex items-center space-x-1 h-8 opacity-40">
      {[...Array(12)].map((_, i) => (
        <div 
          key={i} 
          className="w-1 bg-emerald-500 rounded-full"
          style={{ 
            height: `${Math.random() * 100}%`,
            animation: `bounce ${duration} ease-in-out infinite alternate`,
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  );
};

const HardwareSchematic = () => {
  const [activePart, setActivePart] = useState<HardwareComponent | null>(null);

  return (
    <div className="relative w-full min-h-[600px] lg:h-[450px] bg-white dark:bg-zinc-950 rounded-2xl border border-slate-200 dark:border-zinc-800 overflow-hidden p-6 md:p-8 shadow-inner transition-all hover:shadow-2xl hover:border-emerald-500/30 group/schem flex flex-col lg:flex-row gap-10">
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#52525b 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      {/* Background Schematics Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 dark:opacity-20 pointer-events-none" viewBox="0 0 800 400">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative z-10 flex-[0.8] flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,1)]" />
            <h4 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">System Architecture</h4>
          </div>
          <p className="text-slate-600 dark:text-zinc-400 font-light leading-relaxed">
            I approach software from the silicon up. Understanding memory constraints, interrupt latency, and power envelopes is crucial for building world-class backend systems.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-zinc-900/40 p-5 rounded-xl border border-slate-200 dark:border-zinc-800/80 min-h-[180px] relative overflow-hidden backdrop-blur-md transition-all group-hover/schem:border-emerald-500/30">
          <div className="absolute top-0 right-0 p-3 opacity-20 font-mono text-[8px] uppercase tracking-[0.2em] pointer-events-none">
            Diagnostics_Engine v1.0
          </div>
          
          {activePart ? (
            <div className="animate-[fade-in_0.3s_ease-out] relative z-10">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-500 font-bold uppercase tracking-widest px-2 py-0.5 bg-emerald-500/10 rounded">
                  {activePart.type}
                </span>
                <LogicAnalyzer speed={activePart.clockSpeed || 'low'} />
              </div>
              <h5 className="text-xl font-bold text-slate-900 dark:text-white flex items-center">
                {activePart.name}
                <span className="ml-2 w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              </h5>
              <p className="text-sm text-slate-600 dark:text-zinc-400 mt-2 leading-snug">{activePart.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-200 dark:border-zinc-800 text-[10px] font-mono">
                <div>
                  <span className="text-slate-400 block mb-1">CAPACITY / FREQ</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">{activePart.specs}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">POWER_STATE</span>
                  <span className="text-blue-500 font-bold">{activePart.powerDraw}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-3 py-4">
              <svg className="w-8 h-8 text-slate-300 dark:text-zinc-700 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0014 20.211m10.258-1.544a1 1 0 11-1.242 1.566 11.005 11.005 0 01-13.639-1.566l-.054-.09M12 11a1 1 0 100-2 1 1 0 000 2zM12 11V3m0 0a1 1 0 011-1h2.5" />
              </svg>
              <p className="text-[10px] font-mono text-slate-400 text-center tracking-widest uppercase">
                Awaiting Hardware Selection <br /> <span className="text-[8px] opacity-60 italic">Initiate manual scan on the PCB...</span>
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="relative flex-1 flex items-center justify-center p-4">
        {/* Visual PCB Representation */}
        <div className="w-full max-w-[360px] aspect-square bg-slate-100 dark:bg-zinc-900 rounded-xl border-4 border-slate-200 dark:border-zinc-800 relative shadow-2xl overflow-hidden group/board transition-all duration-700 hover:scale-105 hover:rotate-1">
          {/* Internal board texture */}
          <div className="absolute inset-0 bg-[#f1f5f9] dark:bg-[#0c0c0e] opacity-100" />
          
          {/* Board Silk Screen */}
          <div className="absolute inset-0 opacity-[0.1] dark:opacity-20 pointer-events-none" style={{ 
            backgroundImage: 'linear-gradient(45deg, #10b981 1px, transparent 1px), linear-gradient(-45deg, #10b981 1px, transparent 1px)',
            backgroundSize: '8px 8px'
          }} />

          {/* Logic Traces - Animated and Dynamic */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100">
             {HARDWARE_PARTS.map(part => (
               <g key={`trace-${part.id}`}>
                 {part.traces.map((path, idx) => (
                   <path 
                     key={idx}
                     d={path} 
                     fill="none" 
                     stroke={activePart?.id === part.id ? '#10b981' : '#1e293b'} 
                     strokeWidth={activePart?.id === part.id ? '0.8' : '0.3'}
                     strokeDasharray={activePart?.id === part.id ? 'none' : '2,2'}
                     className="transition-all duration-500"
                   >
                     {activePart?.id === part.id && (
                       <animate 
                         attributeName="stroke-opacity" 
                         values="0.3;1;0.3" 
                         dur="1s" 
                         repeatCount="indefinite" 
                       />
                     )}
                   </path>
                 ))}
               </g>
             ))}
             {/* Center Glow */}
             {activePart && (
               <circle 
                 cx="50" cy="50" r="2" 
                 fill="#10b981" 
                 className="animate-ping" 
               />
             )}
          </svg>

          {/* Component Hotspots */}
          {HARDWARE_PARTS.map((part) => (
            <div
              key={part.id}
              className={`absolute cursor-help transition-all duration-500 rounded-md border-2 z-20 flex items-center justify-center
                ${activePart?.id === part.id 
                  ? 'border-emerald-500 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.5)] rotate-0' 
                  : 'border-slate-300 dark:border-white/10 bg-slate-200/50 dark:bg-white/5 hover:border-emerald-400/50 hover:bg-emerald-400/10'}`}
              style={{
                top: part.position.top,
                left: part.position.left,
                width: part.position.width,
                height: part.position.height,
              }}
              onMouseEnter={() => setActivePart(part)}
              onMouseLeave={() => setActivePart(null)}
            >
              <div className={`text-[6px] font-mono text-center px-1 transition-opacity duration-300 ${activePart?.id === part.id ? 'text-emerald-400' : 'text-slate-400 opacity-40'}`}>
                {part.id.toUpperCase()}<br/>
                {activePart?.id === part.id && <span className="animate-pulse">ONLINE</span>}
              </div>
              
              {/* Corner Accents for active part */}
              {activePart?.id === part.id && (
                <>
                  <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-emerald-500" />
                  <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-emerald-500" />
                </>
              )}
            </div>
          ))}

          {/* Decorative Logic Gates */}
          <div className="absolute top-2 right-2 flex space-x-1 opacity-20">
            {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />)}
          </div>
          
          <div className="absolute bottom-2 left-2 font-mono text-[6px] text-slate-400 dark:text-emerald-500/40 uppercase tracking-tighter">
            ARCH_MODULE_B88 • LAYER_4 • FR4_GLASS_EPOXY
          </div>
        </div>
      </div>
    </div>
  );
};

const BicycleTrack = () => (
  <div className="mt-24 space-y-12">
    <div className="flex justify-between items-end">
      <h4 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tighter">Kinetic Energy</h4>
      <p className="text-slate-400 dark:text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">Distance // Velocity // Focus</p>
    </div>
    
    <div className="relative h-64 border-b border-slate-200 dark:border-zinc-800 overflow-hidden group/bike">
      {/* Moving Ground */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse group-hover:via-emerald-400 transition-colors" />
      
      {/* Animated Bicycle Silhouette */}
      <div className="absolute bottom-4 left-1/4 animate-[bounce_2s_infinite] transition-all group-hover:left-[30%] duration-[2000ms]">
         <svg className="w-24 h-24 text-slate-300 dark:text-zinc-700 opacity-50 dark:opacity-50 group-hover:text-emerald-500 group-hover:opacity-100 transition-all" fill="currentColor" viewBox="0 0 24 24">
           <path d="M15.5 5.5C14.12 5.5 13 6.62 13 8s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5zm-3.14 7l-1.31-2.27c-.37-.64-1.07-1.03-1.81-1.03H5c-.55 0-1 .45-1 1s.45 1 1 1h3.69l.75 1.29L6.58 16.5H5.5c-.28 0-.5.22-.5.5s.22.5.5.5h1.76c.15 0 .28-.06.38-.17L10.38 14l1.31 2.27c.37.64 1.07 1.03h1.81 1.03h3.5c.55 0 1-.45 1-1s-.45-1-1-1h-3.69l-.75-1.29 2.86-4.94h1.08c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-1.76c-.15 0-.28.06-.38.17L12.36 12.5zM7.5 19c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zm11 0c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
         </svg>
      </div>

      <div className="absolute bottom-12 right-0 md:right-24 space-y-4 max-w-sm text-right group-hover:translate-x-[-10px] transition-transform">
        <h5 className="text-xl font-bold text-slate-900 dark:text-white">Mechanical Purity</h5>
        <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed">
          When I'm not in front of a monitor, I'm maintaining my bike. There's a parallel between cleaning a chain and cleaning code — both require precision, the right tools, and an eye for mechanical failure points.
        </p>
      </div>
    </div>
  </div>
);

export const HobbiesSection: React.FC = () => {
  return (
    <div className="py-24 px-6 md:px-24 bg-slate-50 dark:bg-[#0a0a0b]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-emerald-600 dark:text-emerald-500 font-mono text-sm tracking-widest mb-2 uppercase">Physical Systems</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Hardware & Mechanics</h3>
        </div>

        <HardwareSchematic />
        <BicycleTrack />
      </div>
    </div>
  );
};
