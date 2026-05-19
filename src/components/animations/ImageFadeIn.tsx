import React, { useState, ImgHTMLAttributes } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export interface ImageFadeInProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  src?: string;
  alt?: string;
  className?: string;
}

export function ImageFadeIn({ src, alt, className, containerClassName, ...props }: ImageFadeInProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={cn('relative overflow-hidden bg-neutral-100', containerClassName)}>
      {!isLoaded && !hasError && (
        <motion.div 
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1, repeatType: 'reverse' }}
          className="absolute inset-0 bg-neutral-200" 
        />
      )}
      
      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center text-primary/20 text-xs uppercase tracking-widest font-bold">
          Image not found
        </div>
      ) : (
        <motion.img
          initial={{ opacity: 0, scale: 1.05 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          src={src}
          alt={alt}
          className={cn('w-full h-full object-cover', className)}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          loading="lazy"
          {...props}
        />
      )}
    </div>
  );
}
