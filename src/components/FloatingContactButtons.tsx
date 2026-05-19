import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PhoneCall, MessageCircle, Facebook, ArrowUp } from 'lucide-react';
import { ContactSettings } from '../types';
import { contactSettingsService } from '../services/dataService';

export default function FloatingContactButtons() {
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setSettings(contactSettingsService.getContactSettings());
    
    const handleStorageChange = () => setSettings(contactSettingsService.getContactSettings());
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('luxehome-contact-updated', handleStorageChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('luxehome-contact-updated', handleStorageChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!settings) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 items-end pointer-events-none">
      <AnimatePresence>
        {settings.facebook.enabled && (
          <motion.a
            key="fb"
            href={settings.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white shadow-lg hover:-translate-y-1 transition-transform group relative"
          >
            <Facebook size={22} fill="currentColor" />
            <span className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-white text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Facebook
            </span>
          </motion.a>
        )}

        {settings.zalo.enabled && (
          <motion.a
            key="zl"
            href={settings.zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-blue-400 text-white shadow-lg hover:-translate-y-1 transition-transform group relative"
          >
            <span className="font-bold text-sm">Zalo</span>
            <span className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-white text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Chat Zalo
            </span>
          </motion.a>
        )}

        {settings.hotline.enabled && (
          <motion.a
            key="phone"
            href={settings.hotline.tel}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="pointer-events-auto flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:-translate-y-1 transition-transform group relative"
          >
            <div className="absolute inset-0 rounded-full animate-ping bg-green-400 opacity-20"></div>
            <PhoneCall size={22} className="animate-pulse" />
            <span className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-white text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {settings.hotline.label}
            </span>
          </motion.a>
        )}

        {showScrollTop && (
          <motion.button
            key="up"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="pointer-events-auto mt-4 flex items-center justify-center w-10 h-10 rounded-full bg-white text-primary border border-neutral-200 shadow-premium hover:-translate-y-1 hover:border-primary transition-all group relative"
          >
            <ArrowUp size={18} />
            <span className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-white text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Lên đầu trang
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
