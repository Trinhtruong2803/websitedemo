import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useCart } from '../hooks/useCart';

export interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addItem(product);
    setTimeout(() => {
      setIsAdding(false);
    }, 1500);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 ease-out flex flex-col h-full transform-gpu hover:-translate-y-2">
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-neutral-50 shrink-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.22, 1, 0.36, 1]"
          loading="lazy"
        />
        
        {/* Badges with staggered entry */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.isBestSeller && (
            <div className="bg-primary text-white text-[9px] px-3 py-1.5 uppercase tracking-[0.2em] font-bold rounded-full shadow-lg group-hover:-translate-y-1 transition-transform duration-500 ease-out">
              Bán chạy
            </div>
          )}
          {product.discount && (
            <div className="bg-accent text-white text-[9px] px-3 py-1.5 uppercase tracking-[0.2em] font-bold rounded-full shadow-lg group-hover:-translate-y-1 transition-transform duration-500 delay-75 ease-out">
              -{product.discount}
            </div>
          )}
        </div>

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700" />
        
        {/* Animated Add to Cart Button */}
        <button 
          onClick={handleAddToCart}
          disabled={isAdding}
          className="absolute bottom-6 right-6 bg-white/90 backdrop-blur text-primary w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 animate-in fade-in slide-in-from-bottom-2 hover:bg-primary hover:text-white hover:scale-110 shadow-xl z-20"
        >
          <AnimatePresence mode="wait">
            {isAdding ? (
              <motion.div
                key="check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="text-green-500"
              >
                <Check size={18} strokeWidth={3} />
              </motion.div>
            ) : (
              <motion.div
                key="cart"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
              >
                <ShoppingCart size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </Link>

      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <p className="text-[10px] text-primary/40 uppercase tracking-[0.2em] font-bold">{product.category}</p>
          <div className="flex items-center gap-1.5 text-accent">
            <Star size={11} fill="currentColor" />
            <span className="text-[10px] font-bold tracking-tighter">{product.rating || '4.8'}</span>
          </div>
        </div>
        
        <Link to={`/product/${product.id}`} className="mb-4 inline-block">
          <h3 className="text-xl font-serif font-medium group-hover:text-accent transition-colors leading-tight line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-3 mt-auto">
          <p className="text-lg font-bold tracking-tight text-primary">
            {formatPrice(product.price)}
          </p>
          {product.oldPrice && (
            <span className="text-xs text-primary/30 line-through font-medium">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
