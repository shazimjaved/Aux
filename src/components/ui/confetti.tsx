'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

const NUM_CONFETTI = 70;

const variants = {
  initial: {
    y: -20,
    opacity: 1,
  },
  animate: (i: number) => ({
    y: '100vh',
    x: `${Math.sin(i / 2) * 60 * (i % 2 === 0 ? 1 : -1)}px`,
    scale: Math.random() * 0.5 + 0.5,
    opacity: [1, 0.8, 0],
    transition: {
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 3,
      ease: 'linear',
      repeat: Infinity,
      repeatDelay: 5,
    },
  }),
};

export function Confetti() {
  const confetti = useMemo(() => Array.from({ length: NUM_CONFETTI }).map((_, i) => {
    const randomHue = 210 + Math.random() * 60; // Blues and Purples
    const randomSaturation = Math.random() * 20 + 70; // 70-90%
    const randomLightness = Math.random() * 20 + 50; // 50-70%
    return {
        id: i,
        color: `hsl(${randomHue}, ${randomSaturation}%, ${randomLightness}%)`,
        size: Math.random() * 6 + 3, // 3px to 9px
        left: `${Math.random() * 100}%`,
    };
  }), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
      {confetti.map((c) => (
        <motion.div
          key={c.id}
          custom={c.id}
          variants={variants}
          initial="initial"
          animate="animate"
          style={{
            position: 'absolute',
            top: -20,
            left: c.left,
            width: c.size,
            height: c.size,
            backgroundColor: c.color,
            borderRadius: '50%',
            filter: `blur(${c.size < 5 ? 1 : 0}px)`
          }}
        />
      ))}
    </div>
  );
}
