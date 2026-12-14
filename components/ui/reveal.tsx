
'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  duration?: number;
  once?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  className = '',
  duration = 0.9,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              scale: 0.965,
              y: 24,
              filter: 'blur(6px)',
            }
      }
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{
        once,
        amount: 0.18,
        margin: '0px 0px -60px 0px',
      }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
