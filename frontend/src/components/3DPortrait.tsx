import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Server, Layers, Database, Cloud } from 'lucide-react';

export const Portrait3D: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  const [activeConstellation, setActiveConstellation] = useState<string | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;

    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setActiveConstellation(null);
  };

  const constellationNodes = [
    { id: 'dotnet', label: '.NET 9 & C#', icon: <Server className="w-3.5 h-3.5 text-copper-400" />, pos: 'top-2 -left-6' },
    { id: 'react', label: 'React & TS', icon: <Layers className="w-3.5 h-3.5 text-cobalt-400" />, pos: 'top-20 -right-8' },
    { id: 'db', label: 'SQL & Postgres', icon: <Database className="w-3.5 h-3.5 text-sage-400" />, pos: 'bottom-16 -left-8' },
    { id: 'azure', label: 'Azure Cloud', icon: <Cloud className="w-3.5 h-3.5 text-purple-400" />, pos: 'bottom-4 -right-4' },
  ];

  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center perspective-1000">
      {/* Dynamic 3D Card Container */}
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        data-cursor="INSPECT 3D"
        className="relative w-72 sm:w-80 h-[360px] sm:h-[400px] rounded-2xl preserve-3d cursor-grab active:cursor-grabbing tactile-card-dark border border-steel-700 p-2.5 shadow-lg transition-shadow duration-300 motion-reduce:transition-none"
      >
        {/* Real Candidate Photograph Container */}
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-ink-950">
          <img
            src="/musharraf.jpg"
            alt="Mohamed Musharraf Bookbinder"
            className="w-full h-full object-cover object-top scale-105 transition-transform duration-500 hover:scale-110 motion-reduce:transition-none"
          />

          {/* Dynamic Light Glare Overlay */}
          <motion.div
            style={{
              background: `radial-gradient(circle at ${glareX} ${glareY}, var(--surface-white) 0%, transparent 65%)`,
            }}
            className="absolute inset-0 pointer-events-none opacity-20"
          />

          {/* Bottom Identity Badge */}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-ink-950 via-ink-950/90 to-transparent font-mono text-left">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-copper-400 animate-ping motion-reduce:animate-none" />
              <span className="text-white font-bold text-sm tracking-tight font-display">
                M. MUSHARRAF BOOKBINDER
              </span>
            </div>
            <p className="text-xs text-slate-400">Senior Full Stack Engineer</p>
          </div>
        </div>

        {/* Floating Constellation Tech Metadata Nodes around Portrait */}
        {constellationNodes.map((node) => {
          const isActive = activeConstellation === node.id;
          return (
            <motion.div
              key={node.id}
              onMouseEnter={() => setActiveConstellation(node.id)}
              onMouseLeave={() => setActiveConstellation(null)}
              className={`absolute ${node.pos} z-20 flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all motion-reduce:transition-none border shadow-md ${
                isActive
                  ? 'bg-copper-500 text-white border-copper-400 scale-105'
                  : 'bg-ink-900/95 text-slate-200 border-steel-700 hover:border-copper-500/60'
              }`}
            >
              {node.icon}
              <span>{node.label}</span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Decorative Blueprint Corner Frame Accents */}
      <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-copper-500/60 pointer-events-none" />
      <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-copper-500/60 pointer-events-none" />
      <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-copper-500/60 pointer-events-none" />
      <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-copper-500/60 pointer-events-none" />
    </div>
  );
};
