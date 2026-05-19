import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productService, categoryService, heroSettingsService, homeSettingsService } from '../services/dataService';
import { Category, HeroSettings, HomeSettings } from '../types';
import ProductCard from '../components/ProductCard';
import ImageMarquee from '../components/ImageMarquee';
import SectionReveal3D from '../components/animations/SectionReveal3D';
import AnimatedCard3D from '../components/animations/AnimatedCard3D';

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [heroSettings, setHeroSettings] = useState<HeroSettings | null>(null);
  const [homeSettings, setHomeSettings] = useState<HomeSettings | null>(null);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroY = useTransform(scrollY, [0, 400], [0, -100]);
  const heroImageScale = useTransform(scrollY, [0, 400], [1, 1.1]);

  useEffect(() => {
    const loadData = () => {
      setCategories(categoryService.getCategories().filter(c => c.enabled !== false));
      setHeroSettings(heroSettingsService.getSettings());
      setHomeSettings(homeSettingsService.getSettings());
    };

    loadData();
    
    window.addEventListener('luxehome-data-updated', loadData);
    return () => window.removeEventListener('luxehome-data-updated', loadData);
  }, []);

  const products = productService.getProducts();
  const featuredProducts = products.filter(p => p.isFeatured && p.status === 'active').slice(0, 4);
  const bestSellers = products.filter(p => p.isBestSeller && p.status === 'active').slice(0, 4);

  if (!heroSettings || !homeSettings) return null;

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-base">
        <div className="max-w-7xl mx-auto px-10 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full">
          <motion.div 
            className="lg:col-span-7 py-20"
            style={{ opacity: heroOpacity, y: heroY }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block px-4 py-1 bg-amber-50 text-amber-800 text-[10px] font-bold uppercase tracking-[0.2em] mb-8 rounded-full border border-amber-200"
            >
              {heroSettings.subtitle}
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, filter: 'blur(20px)', y: 30 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl md:text-[5.5rem] serif font-semibold leading-[1.05] tracking-tight mb-8 whitespace-pre-line"
            >
              {heroSettings.title} <br />
              <span className="italic text-primary/40">{heroSettings.titleHighlight}</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg text-primary/60 max-w-md mb-12 font-light leading-relaxed"
            >
              {heroSettings.description}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link 
                to={heroSettings.buttonLink}
                className="shimmer bg-primary text-white px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-[11px] hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95"
              >
                {heroSettings.buttonText}
              </Link>
              <button className="border border-primary/10 bg-white px-8 py-5 rounded-sm font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 hover:bg-base hover:border-primary/20 hover:shadow-lg transition-all">
                Xem Showroom 3D
                <Play size={14} fill="currentColor" />
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="mt-20 flex gap-16 border-t border-primary/5 pt-12"
            >
              <div>
                <p className="text-3xl font-bold mb-1 tracking-tighter">500+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-primary/30 font-bold">Sản phẩm cao cấp</p>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1 tracking-tighter">4.9★</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-primary/30 font-bold">Đánh giá thực tế</p>
              </div>
              <div>
                <p className="text-3xl font-bold mb-1 tracking-tighter">10K+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-primary/30 font-bold">Khách hàng tin dùng</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Image with Mask */}
        <div className="absolute top-0 right-0 h-full w-full lg:w-[45%] z-0 hidden lg:block overflow-hidden">
          <motion.div 
            initial={{ scale: 1.1, x: 50, opacity: 0, filter: 'blur(10px)' }}
            animate={{ x: 0, opacity: 0.9, filter: 'blur(0px)' }}
            style={{ scale: heroImageScale }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full hero-image-mask shadow-2xl relative"
          >
             <motion.div 
               className="absolute inset-0"
               style={{ 
                  backgroundImage: `url('${heroSettings.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  scale: heroImageScale
                }}
             />
          </motion.div>
        </div>
      </section>

      {/* Marquee Section */}
      <ImageMarquee />

      {/* Categories */}
      {homeSettings.categories.enabled && (
      <SectionReveal3D className="py-32">
        <div id="categories" className="max-w-7xl mx-auto px-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
          >
            <div className="max-w-2xl">
              <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">{homeSettings.categories.title}</span>
              <h2 className="text-5xl serif tracking-tighter leading-tight italic whitespace-pre-line">{homeSettings.categories.description.replace('\\n', '\n')}</h2>
            </div>
            <Link to="/products" className="text-[10px] font-bold uppercase tracking-[0.2em] border-b-2 border-primary/10 pb-1 hover:text-accent hover:border-accent hover:pb-2 transition-all">
              Tất cả danh mục
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {categories.map((cat, idx) => (
              <AnimatedCard3D key={cat.id} index={idx}>
                <div className="group relative h-[30rem] rounded-3xl overflow-hidden cursor-pointer shadow-premium hover:shadow-premium-hover transition-all duration-700">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.22, 1, 0.36, 1]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 group-hover:via-black/40 transition-colors duration-700 ease-in-out" />
                  <div className="absolute bottom-12 left-12 text-white transform-gpu transition-all duration-500 ease-out group-hover:-translate-y-2">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/70 mb-3 transition-colors duration-500">
                      {cat.count} Sản phẩm
                    </p>
                    <h3 className="text-4xl serif italic leading-none">{cat.name}</h3>
                  </div>
                  <div className="absolute bottom-12 right-12 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-white z-10">
                    <Link to={`/products?category=${encodeURIComponent(cat.name)}`} className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:text-primary transition-all duration-300">
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </AnimatedCard3D>
            ))}
          </div>
        </div>
      </SectionReveal3D>
      )}

      {/* Featured Products */}
      {homeSettings.featuredProducts.enabled && (
      <SectionReveal3D className="py-32 bg-primary/[0.02]">
        <div className="max-w-7xl mx-auto px-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-20"
          >
            <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">{homeSettings.featuredProducts.title}</span>
            <h2 className="text-5xl serif tracking-tighter mb-8 italic whitespace-pre-line">{homeSettings.featuredProducts.description.replace('\\n', '\n')}</h2>
            <div className="w-20 h-0.5 bg-primary/10 mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((p, idx) => (
                <AnimatedCard3D key={p.id} index={idx}>
                  <ProductCard product={p} />
                </AnimatedCard3D>
              ))
            ) : (
                <p className="col-span-full text-center py-12 text-primary/40 italic">Đang cập nhật sản phẩm...</p>
            )}
          </div>
        </div>
      </SectionReveal3D>
      )}

      {/* Best Sellers */}
      {homeSettings.bestSellers.enabled && (
      <SectionReveal3D className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-accent uppercase tracking-widest text-xs font-bold mb-4 block">{homeSettings.bestSellers.title}</span>
              <h2 className="text-5xl font-serif tracking-tighter whitespace-pre-line">{homeSettings.bestSellers.description.replace('\\n', '\n')}</h2>
            </div>
            <Link to="/products" className="text-sm font-bold uppercase tracking-widest text-primary/40 hover:text-primary transition-colors">
              Xem toàn bộ
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.length > 0 ? (
              bestSellers.map((p, idx) => (
                <AnimatedCard3D key={p.id} index={idx}>
                  <ProductCard product={p} />
                </AnimatedCard3D>
              ))
            ) : (
              <p className="col-span-full text-center py-12 text-primary/40 italic">Đang cập nhật sản phẩm...</p>
            )}
          </div>
        </div>
      </SectionReveal3D>
      )}

      {/* Testimonials or Stats Banner */}
      <SectionReveal3D className="py-32 bg-primary">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif italic mb-10 leading-snug text-white">
              "Sứ mệnh của chúng tôi là mang cái đẹp và sự tinh tế vào từng centimet của không gian sống, tạo nên một tổ ấm thực thụ cho khách hàng."
            </h2>
            <div className="w-16 h-[1px] bg-accent mx-auto mb-8" />
            <p className="text-sm uppercase tracking-widest font-bold text-accent">Lâm Nguyên - Founder LuxeHome</p>
          </motion.div>
        </div>
      </SectionReveal3D>
    </div>
  );
}
