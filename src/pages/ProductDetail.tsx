import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, ArrowLeft, Check } from 'lucide-react';
import * as Icons from 'lucide-react';
import { productService } from '../services/dataService';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import { useCart } from '../hooks/useCart';
import ProductCard from '../components/ProductCard';
import { ImageFadeIn } from '../components/animations/ImageFadeIn';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [activeImage, setActiveImage] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (id) {
      const p = productService.getProductById(id);
      if (p) {
        setProduct(p);
        setActiveImage(p.image);
        setRelatedProducts(productService.getProducts().filter(item => item.id !== id && item.category === p.category).slice(0, 4));
      } else {
        navigate('/products');
      }
    }
  }, [id, navigate]);

  if (!product) return null;

  const allImages = [product.image, ...(product.gallery || [])];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-primary/40 hover:text-primary transition-colors mb-12 uppercase text-[10px] font-bold tracking-widest"
        >
          <ArrowLeft size={16} /> Quay lại
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="aspect-square bg-neutral-50 rounded-[40px] overflow-hidden"
            >
              <ImageFadeIn src={activeImage} alt={product.name} containerClassName="w-full h-full" />
            </motion.div>

            {allImages.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
                {allImages.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(img)}
                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-accent shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <ImageFadeIn src={img} alt={`Thumbnail ${idx}`} containerClassName="w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-8">
              <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">{product.category}</span>
              <h1 className="text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-gray-200"} />
                  ))}
                  <span className="text-xs font-bold ml-2">{product.rating}</span>
                </div>
                <span className="text-primary/20">|</span>
                
                {product.stock > 5 && (
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-widest">
                    Còn hàng ({product.stock})
                  </span>
                )}
                {product.stock > 0 && product.stock <= 5 && (
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-widest">
                    Sắp hết hàng (Chỉ còn {product.stock})
                  </span>
                )}
                {product.stock === 0 && (
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                    Hết hàng
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl font-bold">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-xl text-primary/20 line-through font-light">{formatPrice(product.oldPrice)}</span>
              )}
            </div>

            {product.shortDescription && (
              <p className="text-primary/70 font-medium mb-6 text-sm italic border-l-2 border-accent pl-4">
                {product.shortDescription}
              </p>
            )}

            <p className="text-primary/60 font-light leading-relaxed mb-10 text-lg">
              {product.description}
            </p>

            {(product.material || product.dimensions || product.style || product.origin || product.warranty || product.sku) && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-12 p-8 bg-white rounded-3xl border border-gray-100 italic">
                {product.material && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Chất liệu</p>
                    <p className="text-sm font-medium">{product.material}</p>
                  </div>
                )}
                {product.dimensions && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Kích thước</p>
                    <p className="text-sm font-medium">{product.dimensions}</p>
                  </div>
                )}
                {product.style && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Kiểu dáng</p>
                    <p className="text-sm font-medium">{product.style}</p>
                  </div>
                )}
                {product.origin && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Xuất xứ</p>
                    <p className="text-sm font-medium">{product.origin}</p>
                  </div>
                )}
                {product.warranty && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Bảo hành</p>
                    <p className="text-sm font-medium">{product.warranty}</p>
                  </div>
                )}
                {product.sku && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary/30 mb-1">Mã SP</p>
                    <p className="text-sm font-medium uppercase">{product.sku}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-6 mb-12">
              <div className="flex items-center border border-primary/10 rounded-2xl p-2 h-16">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-12 h-full flex items-center justify-center hover:text-accent transition-colors text-xl"
                >-</button>
                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-12 h-full flex items-center justify-center hover:text-accent transition-colors text-xl"
                >+</button>
              </div>
              
              <button
                onClick={() => {
                  setIsAdding(true);
                  for(let i=0; i<quantity; i++) addItem(product);
                  setQuantity(1);
                  setTimeout(() => setIsAdding(false), 1500);
                }}
                disabled={isAdding}
                className="flex-grow h-16 bg-primary text-white rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-accent transition-all shadow-xl active:scale-95 disabled:opacity-80"
              >
                <AnimatePresence mode="wait">
                  {isAdding ? (
                    <motion.div key="success" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                       <Check size={20} /> Đã thêm vào giỏ
                    </motion.div>
                  ) : (
                    <motion.div key="default" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                       <ShoppingCart size={20} /> Thêm vào giỏ hàng
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {product.features && product.features.filter(f => f.enabled).length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-12 border-t border-gray-100">
                {product.features.filter(f => f.enabled).sort((a,b) => a.sortOrder - b.sortOrder).map(feature => {
                  const Icon = (Icons as any)[feature.icon] || Icons.CheckCircle;
                  return (
                    <div key={feature.id} className="flex flex-col items-center text-center gap-3">
                      <Icon size={24} className="text-accent" />
                      <span className="text-[10px] font-bold uppercase tracking-tight text-primary/60 leading-tight block px-2">
                        {feature.title}
                      </span>
                      {feature.description && (
                        <span className="text-[10px] text-primary/40 block mt-[-8px]">
                          {feature.description}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <h2 className="text-4xl font-serif italic">Sản phẩm liên quan</h2>
              <button 
                onClick={() => navigate('/products')}
                className="text-[10px] font-bold uppercase tracking-widest border-b border-primary/20 pb-1 hover:text-accent hover:border-accent transition-colors"
              >
                Xem tất cả
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
