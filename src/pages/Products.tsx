import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { productService, categoryService } from '../services/dataService';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';

export default function Products() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'Tất cả';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('newest');
  
  const [products, setProducts] = useState(productService.getProducts());
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setCategories(categoryService.getCategories().filter(c => c.enabled !== false));

    const handleDataUpdate = () => {
      setProducts(productService.getProducts());
      setCategories(categoryService.getCategories().filter(c => c.enabled !== false));
    };

    window.addEventListener('luxehome-data-updated', handleDataUpdate);
    return () => window.removeEventListener('luxehome-data-updated', handleDataUpdate);
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.status === 'active')
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'Tất cả' || p.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return 0;
      });
  }, [products, search, selectedCategory, sortBy]);

  return (
    <div className="pt-40 pb-32 max-w-7xl mx-auto px-10">
      <motion.header 
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <span className="text-accent uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Bộ sưu tập</span>
        <h1 className="text-6xl md:text-7xl serif italic tracking-tighter mb-6">Nội thất cao cấp</h1>
        <p className="text-primary/40 font-light max-w-lg leading-relaxed">
          Tuyển chọn các thiết kế đỉnh cao nhất từ các nhà thiết kế hàng đầu, mang lại sự sang trọng và tiện nghi tuyệt đối cho không gian sống của bạn.
        </p>
      </motion.header>

      {/* Filters & Sorting */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="flex flex-col md:flex-row gap-6 justify-between mb-16"
      >
        <div className="flex flex-wrap gap-4 flex-grow">
          <div className="relative flex-grow max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-primary/5 shadow-premium rounded-2xl focus:border-primary/20 focus:shadow-premium-hover outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="relative group">
            <select
              className="appearance-none pl-6 pr-12 py-4 bg-white border border-primary/5 shadow-premium rounded-2xl cursor-pointer hover:shadow-premium-hover outline-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="Tất cả">Tất cả danh mục</option>
              {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-20" />
          </div>
        </div>

        <div className="relative group">
          <select
            className="appearance-none pl-6 pr-12 py-4 bg-white border border-primary/5 shadow-premium rounded-2xl cursor-pointer hover:shadow-premium-hover outline-none"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Mới nhất</option>
            <option value="price-low">Giá: Thấp đến Cao</option>
            <option value="price-high">Giá: Cao đến Thấp</option>
            <option value="popular">Bán chạy nhất</option>
          </select>
          <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-20" />
        </div>
      </motion.div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p, idx) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.3 } }}
                transition={{ duration: 0.6, delay: (idx % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-32 bg-white rounded-3xl shadow-premium border border-neutral-100"
            >
              <p className="text-xl serif italic text-primary/30">Không tìm thấy sản phẩm phù hợp.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
