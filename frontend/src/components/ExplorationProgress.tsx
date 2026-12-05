import React from 'react';
import { Compass, CheckCircle } from 'lucide-react';

interface ExplorationProgressProps {
  exploredSections: Set<string>;
  activeSection: string;
}

export const ExplorationProgress: React.FC<ExplorationProgressProps> = ({
  exploredSections,
  activeSection,
}) => {
  const sections = [
    { id: 'hero', code: '01', label: 'OVERVIEW' },
    { id: 'about', code: '02', label: 'ABOUT' },
    { id: 'experience', code: '03', label: 'JOURNEY' },
    { id: 'skills', code: '04', label: 'WORKBENCH' },
    { id: 'projects', code: '05', label: 'LEVELS' },
    { id: 'lab', code: '06', label: 'DIAGNOSTICS' },
    { id: 'contact', code: '07', label: 'DISPATCH' },
  ];

  const total = sections.length;
  const exploredCount = exploredSections.size;
  const percentage = Math.min(100, Math.round((exploredCount / total) * 100));

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hidden lg:flex items-center justify-between px-6 py-2.5 bg-ink-950/95 border-b border-steel-800 text-xs font-mono text-slate-400">
      <div className="flex items-center gap-3">
        <Compass className="w-4 h-4 text-copper-400 animate-spin-slow" />
        <span className="text-slate-300 font-bold">ENGINEERING DISCOVERY:</span>
        <div className="flex items-center gap-2 bg-ink-900 px-3 py-1 rounded border border-steel-800">
          <div className="w-24 h-2 bg-ink-800 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-copper-500 via-cobalt-500 to-sage-500 h-full transition-all duration-500 motion-reduce:transition-none"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-copper-400 font-bold">{percentage}%</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {sections.map((sec) => {
          const isExplored = exploredSections.has(sec.id);
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              data-cursor="JUMP"
              className={`flex items-center gap-1.5 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1 active:opacity-80 disabled:opacity-50 ${
                isActive
                  ? 'text-copper-400 font-bold border-b-2 border-copper-500 pb-0.5'
                  : isExplored
                  ? 'text-sage-400 hover:text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isExplored ? (
                <CheckCircle className="w-3 h-3 text-sage-400" />
              ) : (
                <span className="text-xs text-slate-400 font-bold">{sec.code}</span>
              )}
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
