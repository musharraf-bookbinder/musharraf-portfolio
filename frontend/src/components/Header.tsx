import React, { useState } from 'react';
import { Command, FileText, Cpu, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  activeSection: string;
  apiOnline: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCommandPalette,
  onOpenResume,
  activeSection,
  apiOnline,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: '01 Overview' },
    { id: 'about', label: '02 About' },
    { id: 'experience', label: '03 Journey' },
    { id: 'skills', label: '04 Workbench' },
    { id: 'projects', label: '05 Levels' },
    { id: 'lab', label: '06 Diagnostics' },
    { id: 'contact', label: '07 Dispatch' },
  ];

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-ink-950/95 border-b border-steel-800 px-4 py-3 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          data-cursor="HOME"
          className="flex items-center gap-2.5 text-left group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 rounded active:scale-[0.98] disabled:opacity-50"
        >
          <div className="w-9 h-9 rounded bg-ink-900 border border-steel-700 flex items-center justify-center shrink-0 group-hover:border-copper-500 transition-colors motion-reduce:transition-none">
            <Cpu className="w-4 h-4 text-copper-400 group-hover:rotate-12 transition-transform motion-reduce:transition-none" />
          </div>
          <div className="whitespace-nowrap">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-slate-100 tracking-tight">
                M. MUSHARRAF
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono font-medium border whitespace-nowrap ${
                  apiOnline
                    ? 'bg-sage-500/10 text-sage-400 border-sage-500/20'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    apiOnline ? 'bg-sage-400 animate-ping motion-reduce:animate-none' : 'bg-amber-400'
                  }`}
                />
                {apiOnline ? 'API LIVE' : 'DEMO MODE'}
              </span>
            </div>
            <p className="hidden xl:block text-xs text-slate-400 font-mono">Senior Full Stack .NET Engineer</p>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1 bg-ink-900 p-1 rounded border border-steel-800 shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                data-cursor="NAVIGATE"
                className={`px-2.5 py-1.5 rounded text-xs font-mono whitespace-nowrap transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50 ${
                  isActive
                    ? 'bg-copper-500/20 text-copper-400 font-bold border border-copper-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-ink-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            data-cursor="SEARCH"
            aria-label="Open Command Palette"
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-ink-900 text-slate-300 hover:text-white border border-steel-700 hover:border-copper-500/50 text-xs font-mono whitespace-nowrap transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50"
            title="Open Console Search (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-copper-400" />
            <span className="hidden sm:inline">Palette</span>
            <kbd className="hidden sm:inline px-1.5 py-0.5 text-xs bg-ink-950 text-slate-400 rounded border border-steel-800">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            data-cursor="CV"
            aria-label="View Resume"
            className="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded bg-copper-500 hover:bg-copper-600 text-white font-medium text-xs font-mono whitespace-nowrap transition-colors motion-reduce:transition-none border border-copper-400/50 shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-1.5 rounded bg-ink-900 text-slate-300 hover:text-white border border-steel-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="lg:hidden mt-3 pt-3 border-t border-steel-800 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-2 rounded text-xs font-mono text-left transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50 ${
                  isActive
                    ? 'bg-copper-500/20 text-copper-400 font-bold border border-copper-500/40'
                    : 'bg-ink-900 text-slate-300 border border-steel-800 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
