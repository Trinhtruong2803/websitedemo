import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../lib/utils';

export default function Cart() {
  const { getCart, removeItem, updateQuantity, getTotal } = useCart();
  const [items, setItems] = useState<any[]>([]);
  const navigate = useNavigate();

  const refreshCart = () => {
    setItems(getCart());
  };

  useEffect(() => {
    refreshCart();
    window.addEventListener('cart-updated', refreshCart);
    return () => window.removeEventListener('cart-updated', refreshCart);
  }, []);

  if (items.length === 0) {
    return (
      <div className="pt-48 pb-32 text-center max-w-7xl mx-auto px-6">
        <div className="mb-12 flex justify-center">
          <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center text-primary/20">
            <ShoppingBag size={48} />
          </div>
        </div>
        <h1 className="text-4xl font-serif mb-6 italic">Giỏ hàng của bạn đang trống</h1>
        <p className="text-primary/40 mb-12 max-w-md mx-auto font-light">
          Hãy khám phá những mẫu nội thất tuyệt vời nhất của chúng tôi và chọn cho mình những sản phẩm ưng ý.
        </p>
        <Link 
          to="/products"
          className="inline-flex items-center gap-3 bg-primary text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-accent transition-all shadow-xl"
        >
          Tiếp tục mua sắm <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <h1 className="text-5xl font-serif mb-12 tracking-tighter">Giỏ hàng của bạn</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col sm:flex-row items-center gap-8 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm group"
              >
                <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden shadow-md">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-1 block">{item.category}</span>
                  <Link to={`/product/${item.id}`} className="text-xl font-serif hover:text-accent transition-colors block mb-2">{item.name}</Link>
                  <p className="text-primary/40 text-xs italic font-light mb-4">{item.material}</p>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <p className="font-bold text-lg">{formatPrice(item.price)}</p>
                  <div className="flex items-center border border-primary/10 rounded-xl px-2 py-1 bg-gray-50/50">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                    ><Minus size={14} /></button>
                    <span className="w-8 text-center font-bold text-sm tracking-tight">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:text-accent transition-colors"
                    ><Plus size={14} /></button>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-4 min-w-[120px]">
                  <p className="font-bold text-xl text-primary">{formatPrice(item.price * item.quantity)}</p>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-all"
                    title="Xóa sản phẩm"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-10 rounded-[40px] shadow-premium border border-gray-100 sticky top-32">
            <h2 className="text-2xl font-serif mb-8 border-b pb-6">Tổng kết giỏ hàng</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex justify-between items-center text-primary/60 font-light">
                <span>Tạm tính</span>
                <span>{formatPrice(getTotal())}</span>
              </div>
              <div className="flex justify-between items-center text-primary/60 font-light">
                <span>Phí vận chuyển</span>
                <span className="text-green-600 font-medium">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold pt-6 border-t font-serif italic text-primary">
                <span>Tổng tiền</span>
                <span className="text-accent">{formatPrice(getTotal())}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-accent transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
            >
              Tiến hành thanh toán <ArrowRight size={20} />
            </button>

            <div className="mt-8 pt-8 border-t border-gray-50 space-y-4">
              <div className="flex items-center gap-4 text-primary/30 text-xs uppercase tracking-widest font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                <span>Giao hàng tận nơi</span>
              </div>
              <div className="flex items-center gap-4 text-primary/30 text-xs uppercase tracking-widest font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                <span>Bảo hành chính hãng</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
