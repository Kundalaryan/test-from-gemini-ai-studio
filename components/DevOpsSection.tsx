
import React, { useState, useEffect } from 'react';

const PipelineStage = ({ title, status, desc }: { title: string, status: 'success' | 'pending' | 'active', desc: string }) => (
  <div className="relative flex flex-col items-center group cursor-default transition-all duration-300 hover:-translate-y-1 w-full md:w-auto">
    {/* Active Stage Rotating Ring */}
    {status === 'active' && (
      <div className="absolute inset-0 -top-2 -m-2 border-2 border-dashed border-blue-500/40 rounded-2xl animate-[spin_4s_linear_infinite] h-20 w-20 left-1/2 -translate-x-1/2" />
    )}
    
    <div className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center transition-all duration-500 relative z-10 ${
      status === 'success' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)] scale-105' :
      status === 'active' ? 'border-blue-500 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]' :
      'border-slate-200 dark:border-zinc-800 text-slate-300 dark:text-zinc-700 group-hover:border-slate-400 dark:group-hover:border-zinc-600 bg-white dark:bg-zinc-950'
    }`}>
      {status === 'success' ? (
        <svg className="w-6 h-6 animate-[scale-in_0.2s_ease-out]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      ) : status === 'active' ? (
        <div className="flex space-x-1">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
        </div>
      ) : (
        <div className="w-2 h-2 rounded-full bg-current opacity-30" />
      )}
    </div>

    <div className="mt-4 text-center w-full min-h-[40px]">
      <h4 className={`text-sm font-mono font-bold transition-colors ${
        status === 'success' ? 'text-emerald-600 dark:text-emerald-400' :
        status === 'active' ? 'text-blue-600 dark:text-blue-400' :
        'text-slate-400 dark:text-zinc-600 group-hover:text-slate-600 dark:group-hover:text-zinc-400'
      }`}>{title}</h4>
      <p className="text-[10px] text-slate-500 dark:text-zinc-500 uppercase mt-1 transition-opacity duration-300 tracking-wider">
        {status === 'active' ? 'Processing...' : desc}
      </p>
    </div>
  </div>
);

const Line = ({ active, pulse }: { active: boolean, pulse: boolean }) => (
  <div className="hidden md:block flex-1 relative h-[4px] mx-4 bg-slate-100 dark:bg-zinc-900/50 self-start mt-8 overflow-hidden rounded-full border border-slate-200/50 dark:border-zinc-800/30">
    {/* Base flow track */}
    <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent animate-[data-flow_3s_linear_infinite]" />
    
    {/* Completed State Fill */}
    <div className={`absolute inset-y-0 left-0 bg-emerald-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(16,185,129,0.5)] ${active ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
    
    {/* Active Transition Pulses */}
    {pulse && (
      <>
        {/* Rapid "Data Bits" surge */}
        <div className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-blue-400 to-transparent blur-sm animate-[data-surge_0.8s_linear_infinite]" />
        <div className="absolute top-0 h-full w-12 bg-gradient-to-r from-transparent via-emerald-400 to-transparent blur-md animate-[data-surge_1.2s_linear_infinite] [animation-delay:0.4s]" />
        
        {/* Floating glow point */}
        <div className="absolute top-1/2 -translate-y-1/2 h-1.5 w-1.5 bg-white dark:bg-emerald-200 rounded-full shadow-[0_0_8px_#fff] animate-[data-surge_1.5s_ease-in-out_infinite]" />
      </>
    )}
  </div>
);

export const DevOpsSection: React.FC = () => {
  const [isDeploying, setIsDeploying] = useState(false);
  const [stage, setStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => setLogs(prev => [msg, ...prev].slice(0, 4));

  const startPipeline = () => {
    setIsDeploying(true);
    setLogs(['Initiating pipeline sequence...']);
    setStage(1);
    
    const sequence = [
      { t: 1500, log: 'Authentication successful. Fetching repo...' },
      { t: 2500, next: 2, log: 'Docker build started (Layer 4/12 cached)' },
      { t: 5000, next: 3, log: 'Image pushed to ECR. Running Unit Tests...' },
      { t: 7500, next: 4, log: 'Tests Passed. Triggering Canary Deploy...' },
      { t: 10000, next: 5, log: 'Deployment verified. Traffic shifted 100%.' },
    ];

    sequence.forEach((step, i) => {
      setTimeout(() => {
        if (step.next) setStage(step.next);
        if (step.log) addLog(step.log);
      }, step.t);
    });

    setTimeout(() => {
      setIsDeploying(false);
      setStage(0);
      addLog('System Idle. Ready for next commit.');
    }, 12500);
  };

  return (
    <div className="py-32 px-6 md:px-24 bg-white dark:bg-[#0d0d0f] border-y border-slate-100 dark:border-zinc-900 overflow-hidden">
      <style>{`
        @keyframes data-flow {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes data-surge {
          0% { left: -30%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 130%; opacity: 0; }
        }
        @keyframes scale-in {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 space-y-6">
          <div>
            <h2 className="text-emerald-600 dark:text-emerald-500 font-mono text-sm tracking-widest mb-3 uppercase font-bold">Core Competency</h2>
            <h3 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white tracking-tight">DevOps & Cloud Native</h3>
          </div>
          <p className="text-slate-500 dark:text-zinc-500 max-w-md md:text-right font-light text-lg leading-relaxed">
            Architecting Zero-Downtime deployments, Kubernetes orchestration, and immutable infrastructure.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-[#050505] p-10 md:p-16 rounded-3xl border border-slate-200 dark:border-zinc-800/50 shadow-xl dark:shadow-2xl relative transition-all hover:border-emerald-500/20 group">
          <div className="absolute top-6 left-8 flex space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/30 dark:bg-red-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30 dark:bg-yellow-500/50" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/30 dark:bg-green-500/50" />
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start justify-between mt-12 relative gap-y-12 md:gap-y-0">
            <PipelineStage 
              title="COMMIT" 
              status={stage === 1 ? 'active' : stage > 1 ? 'success' : 'pending'} 
              desc="GitHub Webhook"
            />
            <Line active={stage > 1} pulse={stage === 1} />
            <PipelineStage 
              title="BUILD" 
              status={stage === 2 ? 'active' : stage > 2 ? 'success' : 'pending'} 
              desc="Containerization"
            />
            <Line active={stage > 2} pulse={stage === 2} />
            <PipelineStage 
              title="TEST" 
              status={stage === 3 ? 'active' : stage > 3 ? 'success' : 'pending'} 
              desc="Quality Gate"
            />
            <Line active={stage > 3} pulse={stage === 3} />
            <PipelineStage 
              title="DEPLOY" 
              status={stage === 4 ? 'active' : stage > 4 || (!isDeploying && stage === 0 && logs.length > 1) ? 'success' : 'pending'} 
              desc="Canary Release"
            />
          </div>

          <div className="mt-20 flex flex-col md:flex-row gap-10">
            <div className="flex-1 space-y-6">
              <div className="bg-white dark:bg-zinc-900/50 p-8 rounded-xl border border-slate-200 dark:border-zinc-800 transition-all hover:bg-white/80 dark:hover:bg-zinc-900 group/stack min-h-[160px]">
                <div className="flex justify-between items-center mb-6">
                  <h5 className="font-mono text-xs text-slate-400 dark:text-zinc-500 transition-colors group-hover/stack:text-emerald-500 font-bold tracking-widest">&gt; RUNTIME_LOGS</h5>
                  <span className="text-[10px] font-mono text-emerald-500/50 uppercase font-bold">Session Active</span>
                </div>
                <div className="space-y-3 h-28 overflow-hidden">
                  {logs.length > 0 ? logs.map((log, i) => (
                    <div key={i} className="text-xs font-mono text-slate-600 dark:text-zinc-400 flex items-start animate-[scale-in_0.2s_ease-out] tracking-tight">
                      <span className="text-emerald-500 mr-3">$</span>
                      {log}
                    </div>
                  )) : (
                    <div className="text-xs font-mono text-slate-400 italic opacity-50">Awaiting trigger event...</div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center items-center p-10 bg-white dark:bg-zinc-900/30 rounded-xl border border-slate-200 dark:border-zinc-800 md:w-80 transition-all hover:border-emerald-500/40 shrink-0">
              <button 
                onClick={startPipeline}
                disabled={isDeploying}
                className={`w-full py-5 px-8 rounded-lg font-mono text-sm font-bold uppercase tracking-widest transition-all transform active:scale-95 ${
                  isDeploying 
                    ? 'bg-slate-200 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 cursor-not-allowed' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 hover:shadow-emerald-500/40 hover:-translate-y-1'
                }`}
              >
                {isDeploying ? 'Deploying...' : 'Initiate Sync'}
              </button>
              <div className="mt-6 flex flex-col items-center">
                 <p className="text-[11px] text-slate-500 dark:text-zinc-500 text-center leading-relaxed">
                  Trigger automated CI/CD lifecycle <br/> orchestration via AWS Fargate.
                </p>
                {isDeploying && (
                   <div className="mt-3 text-[10px] font-bold text-emerald-500 animate-pulse tracking-[0.2em]">
                     BIT_STREAM_ACTIVE
                   </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
