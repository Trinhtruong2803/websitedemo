import { motion } from 'motion/react';

const images = [
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1583847268964-b28dc2f51892?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1617806118233-f8e13745345c?q=80&w=600&auto=format&fit=crop',
];

export default function ImageMarquee() {
  return (
    <div className="relative overflow-hidden py-24 bg-white/50 border-y border-primary/5">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex gap-8"
        >
          {[...images, ...images].map((src, idx) => (
            <div key={idx} className="w-[400px] h-[500px] flex-shrink-0 rounded-[40px] overflow-hidden shadow-premium hover:shadow-2xl transition-all duration-700">
              <img src={src} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110" alt={`Furniture ${idx}`} />
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
        <h2 className="text-[12vw] font-serif italic text-white/20 uppercase tracking-tighter mix-blend-difference">
          Heritage • Quality • Design
        </h2>
      </div>
    </div>
  );
}
