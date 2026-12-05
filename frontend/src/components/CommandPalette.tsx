import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, Layers, Cpu, Briefcase, Mail, FileText, X } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResume,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const actions = [
    { id: 'hero', title: '01 System Overview & Hero', category: 'Navigation', icon: <Terminal className="w-4 h-4 text-copper-400" /> },
    { id: 'about', title: '02 Engineer Profile & About', category: 'About', icon: <Cpu className="w-4 h-4 text-cobalt-400" /> },
    { id: 'experience', title: '03 Playable Career Journey', category: 'Experience', icon: <Briefcase className="w-4 h-4 text-sage-400" /> },
    { id: 'skills', title: '04 Technical Workbench', category: 'Skills', icon: <Cpu className="w-4 h-4 text-purple-400" /> },
    { id: 'projects', title: '05 System Project Levels', category: 'Projects', icon: <Layers className="w-4 h-4 text-blue-400" /> },
    { id: 'lab', title: '06 Tactical Diagnostic Deck', category: 'Lab', icon: <Terminal className="w-4 h-4 text-copper-400" /> },
    { id: 'terminal', title: '07 Engineering Diagnostic Console', category: 'Tools', icon: <Terminal className="w-4 h-4 text-amber-400" /> },
    { id: 'contact', title: '08 Mission Dispatch Channel', category: 'Contact', icon: <Mail className="w-4 h-4 text-sage-400" /> },
    { id: 'resume', title: 'View Curriculum Vitae', category: 'Document', icon: <FileText className="w-4 h-4 text-copper-400" />, action: onOpenResume },
  ];

  const filtered = actions.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item: (typeof actions)[number]) => {
    if (item.action) {
      item.action();
    } else {
      const elem = document.getElementById(item.id);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-paper-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          className="relative w-full max-w-xl tactile-card rounded-xl border border-steel-700 shadow-lg z-10 overflow-hidden"
        >
          <div className="p-4 border-b border-steel-800 flex items-center gap-3">
            <Search className="w-4 h-4 text-copper-400 shrink-0" />
            <label htmlFor="command-palette-search" className="sr-only">Filter portfolio sections</label>
            <input
              id="command-palette-search"
              aria-label="Filter portfolio sections"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type to filter sections, levels, workbench..."
              className="w-full bg-transparent border-none outline-none text-white font-mono text-xs placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-copper-400 rounded px-1"
              autoFocus
            />
            <button
              onClick={onClose}
              aria-label="Close command palette"
              className="p-1 rounded text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2 max-h-80 overflow-y-auto space-y-1">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <button
                  key={item.title}
                  onClick={() => handleSelect(item)}
                  data-cursor="SELECT"
                  className="w-full flex items-center justify-between p-3 rounded hover:bg-paper-900 transition-all motion-reduce:transition-none text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-[0.99] disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-paper-950 border border-steel-800 group-hover:border-copper-500">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white font-mono group-hover:text-copper-400">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-400 font-mono">{item.category}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 group-hover:text-copper-400">Jump →</span>
                </button>
              ))
            ) : (
              <div className="p-6 text-center text-xs font-mono text-slate-400">No matching section found.</div>
            )}
          </div>

          <div className="p-3 bg-paper-950 border-t border-steel-800 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Palette Navigation</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
};
