
import React from 'react';
import { StudioConfig } from '../types';

interface StudioCardProps {
  studio: StudioConfig;
  onClick: () => void;
}

const StudioCard: React.FC<StudioCardProps> = ({ studio, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative glass rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10"
    >
      <div className={`absolute top-0 right-0 p-8 text-4xl opacity-10 group-hover:scale-125 transition-transform`}>
        {studio.icon}
      </div>
      
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${studio.color} flex items-center justify-center text-2xl shadow-lg mb-6`}>
        {studio.icon}
      </div>

      <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-300 transition-colors">{studio.title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {studio.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-8">
        {studio.features.map(f => (
          <span key={f} className="text-[10px] uppercase tracking-wider font-bold bg-slate-800/50 text-slate-300 px-3 py-1 rounded-full border border-slate-700">
            {f}
          </span>
        ))}
      </div>

      <div className="flex items-center text-xs font-bold text-indigo-400 group-hover:gap-4 gap-2 transition-all">
        ENTER STUDIO <span className="text-lg">→</span>
      </div>
    </div>
  );
};

export default StudioCard;
