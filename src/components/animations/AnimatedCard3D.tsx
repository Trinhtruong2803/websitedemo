import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export interface AnimatedCard3DProps extends React.HTMLAttributes<HTMLDivElement> {
  key?: React.Key | null;
  children: React.ReactNode;
  className?: string;
  delay?: number;
  index?: number;
}

export default function AnimatedCard3D({ children, className, delay = 0, index = 0 }: AnimatedCard3DProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const staggerDelay = delay + (index * 0.1);

  return (
    <motion.div
      initial={isMobile ? { opacity: 0, y: 30 } : { opacity: 0, y: 50, rotateX: 6, scale: 0.96 }}
      whileInView={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.6, 
        delay: staggerDelay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      whileHover={isMobile ? {} : { 
        y: -8, 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
        transition: { duration: 0.3 }
      }}
      style={isMobile ? {} : { transformPerspective: 1000 }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
