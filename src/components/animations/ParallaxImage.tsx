import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { cn } from '../../lib/utils';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  speed?: number; // 0 to 1
}

export default function ParallaxImage({ src, alt, className, imageClassName, speed = 0.5 }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  // Spring physics for smoothness
  const smoothY = useSpring(y, { stiffness: 100, damping: 30, mass: 1 });

  return (
    <div ref={ref} className={cn("overflow-hidden relative", className)}>
      <motion.img
        src={src}
        alt={alt}
        className={cn("absolute inset-0 w-full h-[140%] object-cover", imageClassName)}
        style={isMobile ? {} : { y: smoothY }}
      />
    </div>
  );
}
