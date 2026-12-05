import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Code2, Cloud, CheckCircle, Zap } from 'lucide-react';
import type { SkillCategory, SkillDetail } from '../types';

interface SkillsMatrixProps {
  skillCategories: SkillCategory[];
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ skillCategories }) => {
  const [activeSkill, setActiveSkill] = useState<SkillDetail | null>(
    skillCategories[0]?.skills[0] || null
  );

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-copper-400" />;
      case 'Server':
        return <Server className="w-4 h-4 text-sage-400" />;
      case 'Cloud':
        return <Cloud className="w-4 h-4 text-blue-400" />;
      default:
        return <Cpu className="w-4 h-4 text-copper-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-steel-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-paper-900 border border-steel-700 font-mono text-xs text-copper-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>04 // TACTILE TECHNICAL WORKBENCH</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering <span className="text-copper-400">Workbench</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Click any technical node on the workbench to inspect usage scope, connected system modules, and verified production projects.
          </p>
        </div>

        {/* Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Workbench Tool Categories */}
          <div className="lg:col-span-7 space-y-6">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="tactile-card p-5 rounded-xl border border-steel-800 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-steel-800 pb-3 font-mono text-xs font-bold text-white">
                  {getCategoryIcon(cat.iconName)}
                  <span>{cat.categoryName.toUpperCase()}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => {
                    const isSelected = activeSkill?.name === s.name;
                    return (
                      <button
                        key={s.name}
                        onClick={() => setActiveSkill(s)}
                        data-cursor="INSPECT"
                        className={`flex items-center gap-2 px-3.5 py-2 rounded font-mono text-xs font-semibold transition-all motion-reduce:transition-none border active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50 ${
                          isSelected
                            ? 'bg-copper-500 text-white border-copper-400 shadow-md scale-105'
                            : 'bg-paper-950 text-slate-300 border-steel-800 hover:border-steel-700 hover:text-white'
                        }`}
                      >
                        <span>{s.name}</span>
                        <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white animate-ping' : 'bg-steel-600'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Workbench Dynamic Node Inspector */}
          <div className="lg:col-span-5 sticky top-24">
            {activeSkill ? (
              <motion.div
                key={activeSkill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="tactile-card p-6 rounded-xl border border-copper-500/50 shadow-lg space-y-5"
              >
                <div className="flex items-center justify-between border-b border-steel-800 pb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-copper-400" />
                    <h3 className="font-display text-xl font-bold text-white">{activeSkill.name}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-copper-500/10 text-copper-400 border border-copper-500/20 font-mono text-xs font-bold">
                    {activeSkill.level} Scope
                  </span>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
                    Engineering Usage Context
                  </label>
                  <p className="text-slate-300 text-xs font-sans leading-relaxed bg-paper-950 p-3.5 rounded border border-steel-800">
                    {activeSkill.context}
                  </p>
                </div>

                {activeSkill.usedInProjects.length > 0 && (
                  <div className="space-y-2">
                    <label className="font-mono text-xs text-slate-400 uppercase tracking-wider block">
                      Connected Enterprise Projects
                    </label>
                    <div className="space-y-1.5">
                      {activeSkill.usedInProjects.map((pName) => (
                        <div key={pName} className="flex items-center gap-2 text-xs font-mono text-sage-400 bg-paper-950 px-3 py-2 rounded border border-steel-800">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{pName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 text-xs font-mono text-slate-400 flex justify-between border-t border-steel-800">
                  <span>Source: Resume & Production Systems</span>
                  <span className="text-copper-400 font-bold">AUTHENTIC</span>
                </div>
              </motion.div>
            ) : (
              <div className="tactile-card p-8 rounded-xl border border-steel-800 text-center font-mono text-xs text-slate-400">
                Select a technology node on the workbench to inspect system integration details.
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
