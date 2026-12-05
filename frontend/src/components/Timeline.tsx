import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';
import type { ExperienceItem, EducationItem, AchievementItem } from '../types';

interface TimelineProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ experiences, education, achievements }) => {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);

  const activeExp = experiences.find((e) => e.id === selectedChapterId) || experiences[0];

  return (
    <section id="experience" className="section-dark py-24 relative z-10 border-t border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-left max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 font-mono text-xs text-cobalt-400 font-bold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>03 // CAREER JOURNEY & CHAPTERS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Playable <span className="text-cobalt-400">Career Journey</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed font-sans">
            Select a career chapter to unlock milestone deliverables, technology choices, and architectural responsibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 space-y-3">
            {experiences.map((exp, idx) => {
              const isSelected = selectedChapterId === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setSelectedChapterId(exp.id)}
                  data-cursor="CHAPTER"
                  className={`w-full text-left p-4 rounded-xl border font-mono transition-all motion-reduce:transition-none flex items-center justify-between active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50 ${
                    isSelected
                      ? 'bg-slate-900 border-cobalt-500 shadow-md shadow-cobalt-500/10 text-white'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`font-bold ${isSelected ? 'text-cobalt-400' : 'text-slate-400'}`}>
                        CHAPTER 0{idx + 1}
                      </span>
                      {exp.isCurrent && (
                        <span className="px-2 py-0.5 rounded text-xs bg-sage-500/10 text-sage-400 border border-sage-500/20 font-bold">
                          PRESENT
                        </span>
                      )}
                    </div>
                    <div className="font-display font-bold text-sm text-white">{exp.role}</div>
                    <div className="text-xs text-slate-400">{exp.company}</div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform motion-reduce:transition-none ${isSelected ? 'text-cobalt-400 translate-x-1' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            {activeExp && (
              <motion.div
                key={activeExp.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="tactile-card-dark p-6 sm:p-7 rounded-2xl border border-slate-800 space-y-6 bg-slate-900/90"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{activeExp.role}</h3>
                    <p className="text-cobalt-400 font-mono text-xs font-semibold mt-0.5">{activeExp.company}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-500" />{activeExp.period}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-500" />{activeExp.location}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Chapter Deliverables & Engineering Accomplishments
                  </h4>
                  <div className="space-y-2.5">
                    {activeExp.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300 text-xs leading-relaxed font-sans">
                        <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Chapter Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeExp.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

        </div>

        <div className="mt-16 pt-10 border-t border-slate-800">
          <div className="text-left mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 font-mono text-xs text-sage-400 font-bold">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>ACADEMIC CREDENTIALS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div key={edu.id} className="tactile-card-dark p-5 rounded-2xl border border-slate-800 space-y-2.5 bg-slate-900/90">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-display text-base font-bold text-white">{edu.degree}</h4>
                    <p className="text-cobalt-400 font-mono text-xs font-semibold">{edu.institution}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-sage-500/10 text-sage-400 border border-sage-500/20 text-xs font-mono font-bold">
                    {edu.grade}
                  </span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        {achievements.length > 0 && (
          <div className="mt-12 pt-10 border-t border-slate-800">
            <div className="text-left mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 font-mono text-xs text-copper-400 font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>ACHIEVEMENTS & RECOGNITION</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((ach) => (
                <div key={ach.id} className="tactile-card-dark p-5 rounded-2xl border border-slate-800 space-y-2.5 bg-slate-900/90">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h4 className="font-display text-base font-bold text-white">{ach.title}</h4>
                      <p className="text-copper-400 font-mono text-xs font-semibold">{ach.organization}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-copper-500/10 text-copper-400 border border-copper-500/20 text-xs font-mono font-bold shrink-0">
                      {ach.badgeText}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans">{ach.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
