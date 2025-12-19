
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import StudioCard from './components/StudioCard';
import GenericStudio from './components/GenericStudio';
import { StudioType } from './types';
import { STUDIOS } from './constants';

const App: React.FC = () => {
  const [activeStudioId, setActiveStudioId] = useState<StudioType | undefined>(undefined);

  // Sync with Hash for basic navigation support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as StudioType;
      if (Object.values(StudioType).includes(hash)) {
        setActiveStudioId(hash);
      } else {
        setActiveStudioId(undefined);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (id?: StudioType) => {
    window.location.hash = id ? id : '';
  };

  const activeStudio = STUDIOS.find(s => s.id === activeStudioId);

  return (
    <Layout activeStudio={activeStudioId} onNavigate={navigateTo}>
      {activeStudio ? (
        <GenericStudio studio={activeStudio} />
      ) : (
        <div className="space-y-12 py-10">
          <section className="text-center max-w-3xl mx-auto space-y-6">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight text-white">
              Smarter <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-500">Vertical</span> AI.
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              Experience the next generation of specialized intelligence. Select a studio to begin high-fidelity reasoning tailored for your industry.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/${i + 20}/40/40`} 
                    className="w-10 h-10 rounded-full border-2 border-slate-950" 
                    alt="User avatar" 
                  />
                ))}
              </div>
              <p className="text-xs font-medium text-slate-500">TRUSTED BY 1,000+ ENTERPRISES</p>
            </div>
          </section>

          <div className="studio-grid">
            {STUDIOS.map(studio => (
              <StudioCard 
                key={studio.id} 
                studio={studio} 
                onClick={() => navigateTo(studio.id)} 
              />
            ))}
          </div>

          <section className="glass rounded-[3rem] p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -mr-32 -mt-32 rounded-full" />
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Universal Reasoning Engine</h3>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Our Nexus studios leverage the Gemini 3 Pro model, refined for domain-specific contexts in medical, financial, and educational sectors. Each studio is a specialized environment designed for precision.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 glass rounded-2xl border-slate-800">
                    <p className="text-2xl font-black">99.9%</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Uptime SLA</p>
                  </div>
                  <div className="p-4 glass rounded-2xl border-slate-800">
                    <p className="text-2xl font-black">&lt;2s</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">Latency</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square glass rounded-3xl border-slate-800 p-8 flex flex-col justify-center gap-6 overflow-hidden">
                   <div className="h-2 w-3/4 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[80%] animate-pulse" />
                   </div>
                   <div className="h-2 w-1/2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500 w-[60%] animate-pulse" />
                   </div>
                   <div className="h-2 w-2/3 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-400 w-[90%] animate-pulse" />
                   </div>
                   <div className="space-y-2 mt-4">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700" />
                          <div className="h-2 flex-1 bg-slate-900 rounded-full" />
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </Layout>
  );
};

export default App;
