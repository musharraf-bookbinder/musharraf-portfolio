import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Play, ArrowRight, Download, Zap } from 'lucide-react';
import type { ProfileInfo } from '../types';
import { Portrait3D } from './3DPortrait';
import { LinkedinIcon } from './LinkedinIcon';

interface HeroProps {
  profile: ProfileInfo;
  onOpenResume: () => void;
  onEnterExperience: () => void;
  hasEnteredExperience: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  profile,
  onOpenResume,
  onEnterExperience,
  hasEnteredExperience,
}) => {
  const [showSplash, setShowSplash] = useState(!hasEnteredExperience);

  const handleStart = () => {
    setShowSplash(false);
    onEnterExperience();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="section-dark relative min-h-screen pt-28 pb-20 flex items-center justify-center">
      {/* INITIAL START OVERLAY */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-ink-950 flex items-center justify-center p-6 text-center"
          >
            <div className="max-w-xl space-y-7 p-8 rounded-2xl border border-steel-800 bg-ink-900 shadow-lg relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-copper-500/10 border border-copper-500/30 text-copper-400 font-mono text-xs font-bold">
                <Compass className="w-4 h-4 animate-spin-slow" />
                <span>PORTFOLIO INITIALIZATION // v9.0.2</span>
              </div>

              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight leading-none">
                  MOHAMED MUSHARRAF
                </h1>
                <p className="text-copper-400 font-mono text-xs tracking-widest uppercase mt-2 font-bold">
                  Senior Full Stack .NET Engineer
                </p>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed">
                Explore an interactive engineering showcase featuring real ASP.NET Core 9 REST & GraphQL APIs, system level architecture breakdowns, and interactive diagnostic environments.
              </p>

              <button
                type="button"
                onClick={handleStart}
                data-cursor="LAUNCH"
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl bg-copper-500 hover:bg-copper-600 text-white font-display text-xs font-bold tracking-wider uppercase transition-colors motion-reduce:transition-none border border-copper-400/50 shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>ENTER ENGINEERING EXPERIENCE</span>
              </button>

              <div className="text-xs font-mono text-slate-400 pt-2 border-t border-steel-800 flex justify-between">
                <span>Location: Surat, Gujarat, India</span>
                <span>Experience: 5+ Years</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Photo Anchor in 3D Interactive Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <Portrait3D />
          </motion.div>

          {/* Right Column: Hero Intro & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-900 border border-steel-700 font-mono text-xs text-copper-400">
              <span className="w-2 h-2 rounded-full bg-copper-500" />
              <span>Real Software Engineer // .NET Core 9 & Scalable APIs</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Building Scalable <br />
              <span className="text-copper-400">Backend Systems</span> & <br />
              Production Web Apps.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
              I’m <strong className="text-white font-semibold">{profile.name}</strong>, a Senior Full Stack Engineer with 5+ years of experience engineering high-concurrency <span className="text-copper-400 font-mono font-semibold">ASP.NET Core REST & GraphQL APIs</span>, modernizing legacy systems, and crafting responsive applications with <span className="text-cobalt-400 font-mono font-semibold">React, TypeScript, SQL Server, & Azure Cloud</span>.
            </p>

            {/* Core Technology Badges */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {['ASP.NET Core 9', 'C#', 'React', 'TypeScript', 'GraphQL', 'REST APIs', 'SQL Server', 'PostgreSQL', 'Azure'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-ink-900 border border-steel-800 text-slate-300 hover:border-copper-500/50 hover:text-copper-300 transition-colors motion-reduce:transition-none"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                data-cursor="LEVELS"
                className="flex items-center gap-2.5 px-6 py-3 rounded bg-copper-500 hover:bg-copper-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors motion-reduce:transition-none border border-copper-400/50 shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <span>Select Project Levels</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('lab')}
                data-cursor="LAB"
                className="flex items-center gap-2 px-5 py-3 rounded bg-ink-900 hover:bg-ink-850 text-slate-200 border border-steel-700 hover:border-copper-500/50 font-mono text-xs transition-colors motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
              >
                <Zap className="w-4 h-4 text-copper-400" />
                <span>Diagnostics Machine</span>
              </button>

              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN"
                aria-label="LinkedIn Profile"
                className="p-3 rounded bg-ink-900 text-slate-400 hover:text-white border border-steel-700 hover:border-blue-500 transition-colors motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                data-cursor="DOWNLOAD"
                aria-label="Download Resume"
                className="p-3 rounded bg-ink-900 text-slate-400 hover:text-white border border-steel-700 hover:border-sage-500 transition-colors motion-reduce:transition-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-400 disabled:opacity-50"
                title="Download Resume"
              >
                <Download className="w-4 h-4 text-sage-400" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
