import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { cn } from '../../lib/utils';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface SectionReveal3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionReveal3D({ children, className, delay = 0 }: SectionReveal3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "0.4 1"] // Trigger earlier
  });

  // Extremely subtle 3D effects on desktop
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [3, 0]);

  // Smoother spring physics
  const springConfig = { stiffness: 60, damping: 20, mass: 1, bounce: 0 };
  const smoothY = useSpring(y, springConfig);
  const smoothOpacity = useSpring(opacity, springConfig);
  const smoothScale = useSpring(scale, springConfig);
  const smoothRotateX = useSpring(rotateX, springConfig);

  return (
    <motion.div
      ref={ref}
      style={isMobile ? {
        y: smoothY,
        opacity: smoothOpacity,
      } : {
        y: smoothY,
        opacity: smoothOpacity,
        scale: smoothScale,
        rotateX: smoothRotateX,
        transformPerspective: 1800,
        transformOrigin: "center bottom"
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
