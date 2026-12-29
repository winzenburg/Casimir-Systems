'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({ children, delay = 0, className, once = true }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: '-70px 0px' });
  const prefersReducedMotion = useReducedMotion();

  // Keep the same element on server and client. Swapping to a plain <div> for
  // reduced motion left the server's opacity:0 style in place after hydration,
  // so content in view on load stayed invisible.
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={prefersReducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={prefersReducedMotion ? { duration: 0 } : {
        duration: 0.52,
        delay: delay / 1000,
        ease: [0.18, 1.15, 0.32, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerRevealProps {
  children: React.ReactNode[];
  staggerMs?: number;
  className?: string;
}

export function StaggerReveal({ children, staggerMs = 80, className }: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px 0px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={prefersReducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={prefersReducedMotion ? { duration: 0 } : {
            duration: 0.52,
            delay: (i * staggerMs) / 1000,
            ease: [0.18, 1.15, 0.32, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
