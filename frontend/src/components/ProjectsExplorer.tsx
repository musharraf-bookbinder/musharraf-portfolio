import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ArrowRight, X, Package, Ship, Building, Car, CheckCircle2, Zap } from 'lucide-react';
import type { ProjectItem } from '../types';

interface ProjectsExplorerProps {
  projects: ProjectItem[];
}

export const ProjectsExplorer: React.FC<ProjectsExplorerProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);

  const getLevelIcon = (iconName: string) => {
    switch (iconName) {
      case 'Package':
        return <Package className="w-5 h-5 text-copper-400" />;
      case 'Ship':
        return <Ship className="w-5 h-5 text-sage-400" />;
      case 'Building':
        return <Building className="w-5 h-5 text-blue-400" />;
      case 'Car':
        return <Car className="w-5 h-5 text-purple-400" />;
      default:
        return <Layers className="w-5 h-5 text-copper-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 relative z-10 border-t border-steel-800 bg-paper-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-paper-900 border border-steel-700 font-mono text-xs text-copper-400">
            <Layers className="w-3.5 h-3.5" />
            <span>05 // PROJECT LEVEL SELECT</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            System <span className="text-copper-400">Level Select</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Select an engineering level to launch the interactive full-screen architecture story and inspect request execution flows.
          </p>
        </div>

        {/* Level Select Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="tactile-card tactile-card-hover p-6 rounded-xl border border-steel-800 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-copper-400 font-bold tracking-wider">
                    LEVEL 0{idx + 1} // ARCHITECTURE
                  </span>
                  {proj.isFeatured && (
                    <span className="px-2 py-0.5 rounded bg-copper-500/10 text-copper-400 border border-copper-500/20 font-bold">
                      CORE SYSTEM
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-paper-950 border border-steel-800 flex items-center justify-center">
                    {getLevelIcon(proj.iconName)}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-copper-400 transition-colors motion-reduce:transition-none">
                      {proj.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-400">{proj.tagline}</p>
                  </div>
                </div>

                <p className="text-slate-300 text-xs font-sans leading-relaxed line-clamp-3">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.technologies.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded bg-paper-950 border border-steel-800 text-slate-300 font-mono text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedProject(proj);
                  setActiveNodeIndex(0);
                }}
                data-cursor="ENTER LEVEL"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded bg-paper-950 hover:bg-copper-500 text-slate-200 hover:text-white border border-steel-800 hover:border-copper-400 font-mono text-xs font-bold transition-all motion-reduce:transition-none active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <span>LAUNCH LEVEL 0{idx + 1} STORY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN CINEMATIC PROJECT LEVEL STORY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-paper-950/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              className="relative w-full max-w-4xl tactile-card p-6 sm:p-8 rounded-2xl border border-steel-700 shadow-lg z-10 my-8 space-y-7 text-left"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-steel-800 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded bg-paper-950 border border-copper-500/40 flex items-center justify-center">
                    {getLevelIcon(selectedProject.iconName)}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-copper-400 font-bold">LEVEL STORY DECK</span>
                    <h3 className="font-display text-2xl font-bold text-white">{selectedProject.title}</h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded bg-paper-950 text-slate-400 hover:text-white border border-steel-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 active:scale-95 disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Problem vs Solution Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 rounded bg-paper-950 border border-steel-800 space-y-1.5">
                  <div className="font-mono text-xs font-bold text-copper-400 uppercase">
                    1. Architectural Challenge
                  </div>
                  <p className="text-slate-300 text-xs font-sans leading-relaxed">{selectedProject.problem}</p>
                </div>

                <div className="p-4 rounded bg-paper-950 border border-steel-800 space-y-1.5">
                  <div className="font-mono text-xs font-bold text-sage-400 uppercase">
                    2. Implemented Solution
                  </div>
                  <p className="text-slate-300 text-xs font-sans leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              {/* Interactive Architecture Flow Diagram */}
              <div className="p-5 rounded bg-paper-950 border border-steel-800 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-white font-bold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-copper-400" /> SYSTEM PIPELINE LAYERS
                  </span>
                  <span className="text-slate-400">Click layer to inspect execution details</span>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-2 overflow-x-auto py-1">
                  {selectedProject.architectureFlow.map((node, i) => {
                    const isActive = activeNodeIndex === i;
                    return (
                      <React.Fragment key={node.name}>
                        <button
                          onClick={() => setActiveNodeIndex(i)}
                          data-cursor="LAYER"
                          className={`flex-1 min-w-[130px] p-3 rounded border text-left transition-all motion-reduce:transition-none font-mono active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50 ${
                            isActive
                              ? 'bg-copper-500/20 border-copper-400 text-white font-bold'
                              : 'bg-paper-900 border-steel-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <div className="text-xs text-copper-400 uppercase font-bold tracking-wider">{node.type}</div>
                          <div className="text-xs truncate mt-0.5">{node.name}</div>
                        </button>

                        {i < selectedProject.architectureFlow.length - 1 && (
                          <div className="hidden md:block text-slate-600 font-mono text-xs shrink-0">→</div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {selectedProject.architectureFlow[activeNodeIndex] && (
                  <div className="p-3.5 rounded bg-paper-900 border border-steel-800 text-xs font-mono space-y-1">
                    <span className="text-copper-400 font-bold">
                      [{selectedProject.architectureFlow[activeNodeIndex].type}] {selectedProject.architectureFlow[activeNodeIndex].name}:
                    </span>
                    <p className="text-slate-300 font-sans text-xs">
                      {selectedProject.architectureFlow[activeNodeIndex].description}
                    </p>
                  </div>
                )}
              </div>

              {/* Deliverables */}
              <div className="space-y-2">
                <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Verified Technical Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-paper-950 p-2.5 rounded border border-steel-800">
                      <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
