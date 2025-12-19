
import React from 'react';
import { StudioType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeStudio?: StudioType;
  onNavigate: (studio?: StudioType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeStudio, onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => onNavigate(undefined)}
          >
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-400 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-xl font-bold">N</span>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">NEXUS STUDIOS</h1>
              <p className="text-[10px] text-slate-400 tracking-[0.2em] uppercase">Vertical Intelligence</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => onNavigate(undefined)}
              className={`text-sm font-medium transition-colors ${!activeStudio ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            >
              Overview
            </button>
            <div className="h-4 w-[1px] bg-slate-800" />
            <span className="text-xs text-slate-500 font-mono">MODEL: GEMINI-3-PRO</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 animate-in fade-in duration-500">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-10 mt-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">
            © 2024 Nexus Vertical AI Platforms. Built for high-stakes reasoning.
          </p>
          <div className="flex gap-4">
            <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
              STABLE RELEASE 2.5.0
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
