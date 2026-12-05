import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });

      const target = (e.target as HTMLElement)?.closest('[data-cursor]') as HTMLElement | null;
      if (target) {
        setCursorText(target.getAttribute('data-cursor') || 'VIEW');
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (typeof window !== 'undefined' && window.innerWidth < 1024) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center font-mono text-xs font-bold tracking-wider uppercase"
      animate={{
        x: pos.x - (isHovered ? 40 : 16),
        y: pos.y - (isHovered ? 40 : 16),
        width: isHovered ? 80 : 32,
        height: isHovered ? 80 : 32,
      }}
      transition={{ type: 'spring', damping: 28, stiffness: 400, mass: 0.1 }}
    >
      <div
        className={`w-full h-full rounded-full border flex items-center justify-center text-center transition-all motion-reduce:transition-none ${
          isHovered
            ? 'bg-copper-500/85 text-white border-copper-400 shadow-lg scale-100'
            : 'bg-transparent border-copper-500/40 scale-75 opacity-40'
        }`}
      >
        {isHovered && <span>{cursorText}</span>}
      </div>
    </motion.div>
  );
};
