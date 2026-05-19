import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowLeft, CreditCard, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../lib/utils';
import { orderService, userService } from '../services/dataService';

export default function Checkout() {
  const { getCart, getTotal, clearCart } = useCart();
  const [items, setItems] = useState<any[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    note: '',
    paymentMethod: 'cod'
  });

  useEffect(() => {
    const cartItems = getCart();
    if (cartItems.length === 0 && !isSuccess) {
      navigate('/products');
    }
    setItems(cartItems);

    const currentUser = userService.getCurrentUser();
    if (currentUser && !isSuccess) {
      setFormData(prev => ({
        ...prev,
        fullName: currentUser.fullName,
        phone: currentUser.phone || '',
        email: currentUser.email,
        address: currentUser.address || ''
      }));
    }
  }, [navigate, isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create actual order
    const currentTotal = getTotal();
    orderService.createOrder({
      customerName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      items: items.map(i => ({ productId: i.id, quantity: i.quantity, price: i.price, name: i.name })),
      total: currentTotal,
      status: 'pending',
      paymentMethod: formData.paymentMethod === 'cod' ? 'Thanh toán trực tiếp' : 'Chuyển khoản'
    });

    const currentUser = userService.getCurrentUser();
    if (currentUser) {
      userService.updateUser(currentUser.id, {
        totalOrders: currentUser.totalOrders + 1,
        totalSpent: currentUser.totalSpent + currentTotal
      });
    }

    setIsSuccess(true);
    clearCart();
    window.scrollTo(0, 0);
  };

  if (isSuccess) {
    return (
      <div className="pt-48 pb-32 max-w-xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-lg"
        >
          <CheckCircle2 size={56} />
        </motion.div>
        <h1 className="text-5xl font-serif mb-6 italic tracking-tight">Đặt hàng thành công!</h1>
        <p className="text-primary/60 mb-12 font-light text-lg">
          Cảm ơn bạn đã tin tưởng lựa chọn LuxeHome. Chúng tôi sẽ sớm liên hệ để xác nhận đơn hàng của bạn.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-primary text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-accent transition-all shadow-xl"
        >
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-primary/30 hover:text-primary transition-colors mb-12 uppercase text-[10px] font-bold tracking-widest"
      >
        <ArrowLeft size={16} /> Quay lại giỏ hàng
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-serif mb-8 italic">Thông tin giao hàng</h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Họ và tên</label>
                  <input
                    name="fullName"
                    className="w-full p-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Số điện thoại</label>
                  <input
                    name="phone"
                    className="w-full p-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Email</label>
                <input
                  name="email"
                  type="email"
                  className="w-full p-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Địa chỉ cụ thể</label>
                <textarea
                  name="address"
                  rows={3}
                  className="w-full p-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Ghi chú (Tùy chọn)</label>
                <textarea
                  name="note"
                  rows={2}
                  className="w-full p-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none"
                  value={formData.note}
                  onChange={handleChange}
                />
              </div>
            </form>
          </section>

          <section>
            <h2 className="text-3xl font-serif mb-8 italic">Phương thức thanh toán</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label 
                className={`p-6 rounded-3xl border-2 flex flex-col gap-4 cursor-pointer transition-all ${formData.paymentMethod === 'cod' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'}`}
              >
                <input type="radio" name="paymentMethod" value="cod" className="hidden" onChange={handleChange} checked={formData.paymentMethod === 'cod'} />
                <div className="flex justify-between items-start">
                  <Truck size={28} className={formData.paymentMethod === 'cod' ? 'text-accent' : 'text-primary/20'} />
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'cod' ? 'border-accent' : 'border-gray-300'}`}>
                    {formData.paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-accent" />}
                  </div>
                </div>
                <div className={formData.paymentMethod === 'cod' ? 'text-primary' : 'text-primary/40'}>
                  <p className="font-bold text-sm uppercase tracking-widest leading-none mb-2">Thanh toán trực tiếp</p>
                  <p className="text-[10px] italic">Thanh toán khi nhận hàng (COD)</p>
                </div>
              </label>

              <label 
                className={`p-6 rounded-3xl border-2 flex flex-col gap-4 cursor-pointer transition-all ${formData.paymentMethod === 'transfer' ? 'border-accent bg-accent/5' : 'border-gray-100 hover:border-gray-200'}`}
              >
                <input type="radio" name="paymentMethod" value="transfer" className="hidden" onChange={handleChange} checked={formData.paymentMethod === 'transfer'} />
                <div className="flex justify-between items-start">
                  <CreditCard size={28} className={formData.paymentMethod === 'transfer' ? 'text-accent' : 'text-primary/20'} />
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.paymentMethod === 'transfer' ? 'border-accent' : 'border-gray-300'}`}>
                    {formData.paymentMethod === 'transfer' && <div className="w-2 h-2 rounded-full bg-accent" />}
                  </div>
                </div>
                <div className={formData.paymentMethod === 'transfer' ? 'text-primary' : 'text-primary/40'}>
                  <p className="font-bold text-sm uppercase tracking-widest leading-none mb-2">Chuyển khoản</p>
                  <p className="text-[10px] italic">Chuyển khoản ngân hàng 24/7</p>
                </div>
              </label>
            </div>
          </section>
        </div>

        <aside>
          <div className="bg-primary text-white p-10 rounded-[40px] shadow-2xl sticky top-32">
            <h2 className="text-2xl font-serif mb-10 italic border-b border-white/20 pb-6 tracking-tight">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-6 mb-10 max-h-[300px] overflow-y-auto no-scrollbar">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-white/10 p-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-medium line-clamp-1">{item.name}</h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">SL: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-10 border-t border-white/10">
              <div className="flex justify-between text-white/60 text-sm italic">
                <span>Tạm tính</span>
                <span>{formatPrice(getTotal())}</span>
              </div>
              <div className="flex justify-between text-white/60 text-sm italic">
                <span>Giao hàng</span>
                <span className="text-accent">Miễn phí</span>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-6 text-accent">
                <span className="font-serif">Tổng cộng</span>
                <span>{formatPrice(getTotal())}</span>
              </div>
            </div>

            <button 
              form="checkout-form"
              type="submit"
              className="w-full bg-accent text-white py-5 rounded-2xl font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-xl active:scale-95 mt-10"
            >
              Đặt hàng ngay
            </button>

            <div className="mt-8 flex items-center justify-center gap-2 text-white/20">
              <ShieldCheck size={14} />
              <span className="text-[9px] uppercase tracking-[0.2em] font-bold">Thanh toán bảo mật SSL</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
