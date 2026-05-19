import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ContactSettings, FooterSettings, SiteSettings } from '../types';
import { contactSettingsService, footerSettingsService, siteSettingsService } from '../services/dataService';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const [settings, setSettings] = useState<ContactSettings | null>(null);
  const [footerSettings, setFooterSettings] = useState<FooterSettings | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    const loadData = () => {
      setSettings(contactSettingsService.getContactSettings());
      setFooterSettings(footerSettingsService.getSettings());
      setSiteSettings(siteSettingsService.getSettings());
    };

    loadData();
    window.addEventListener('luxehome-contact-updated', loadData);
    window.addEventListener('luxehome-data-updated', loadData);
    
    return () => {
      window.removeEventListener('luxehome-contact-updated', loadData);
      window.removeEventListener('luxehome-data-updated', loadData);
    };
  }, []);

  if (!settings || !footerSettings || !siteSettings) return null;

  return (
    <footer className="bg-white border-t border-neutral-100 pt-20 pb-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h2 className="text-3xl serif italic mb-6 tracking-tighter text-primary">{siteSettings.brandName}</h2>
            <p className="text-primary/50 text-sm font-light leading-relaxed mb-8">
              {footerSettings.description || settings.intro.shortDescription}
            </p>
            {settings.workingHours.enabled && (
              <div className="flex items-start gap-3 text-primary/60 text-sm font-light">
                <Clock size={18} className="mt-0.5 opacity-50" />
                <p>{settings.workingHours.workingHours}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/30 mb-8">Liên hệ</h4>
            <ul className="space-y-4 text-sm font-light text-primary/60">
              {settings.hotline.enabled && (
                <li>
                  <a href={settings.hotline.tel} className="flex items-center gap-3 hover:text-accent transition-colors group">
                    <Phone size={16} className="group-hover:scale-110 transition-transform" />
                    <span>{settings.hotline.phone}</span>
                  </a>
                </li>
              )}
              {settings.email.enabled && (
                <li>
                  <a href={settings.email.mailto} className="flex items-center gap-3 hover:text-accent transition-colors group">
                    <Mail size={16} className="group-hover:scale-110 transition-transform" />
                    <span>{settings.email.email}</span>
                  </a>
                </li>
              )}
              {settings.address.enabled && (
                <li>
                  <a href={settings.address.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-accent transition-colors group">
                    <MapPin size={16} className="mt-0.5 group-hover:scale-110 transition-transform shrink-0" />
                    <span className="leading-relaxed">{settings.address.address}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/30 mb-8">Kết nối</h4>
            <ul className="space-y-4 text-sm font-light text-primary/60">
              {settings.facebook.enabled && (
                <li>
                  <a href={settings.facebook.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent transition-colors group">
                    <Facebook size={16} className="group-hover:scale-110 transition-transform" />
                    <span>{settings.facebook.name}</span>
                  </a>
                </li>
              )}
              {settings.zalo.enabled && (
                <li>
                  <a href={settings.zalo.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent transition-colors group">
                    <span className="font-bold text-xs group-hover:scale-110 transition-transform">Zalo</span>
                    <span>{settings.zalo.phone}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:block lg:space-y-8">
            {footerSettings.columns.filter(c => c.enabled).map(col => (
               <div key={col.id}>
                 <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/30 mb-8">{col.title}</h4>
                 <ul className="space-y-4 text-sm font-light text-primary/60">
                   {col.links.filter(l => l.enabled).map(link => (
                     <li key={link.id}><Link to={link.path} className="hover:text-accent transition-colors">{link.label}</Link></li>
                   ))}
                 </ul>
               </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold text-primary/30 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <span>{footerSettings.copyright}</span>
          </div>
          <p className="italic lowercase tracking-normal text-xs font-normal">{siteSettings.slogan}</p>
        </div>
      </motion.div>
    </footer>
  );
}
