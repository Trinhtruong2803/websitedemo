import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { userService } from '../services/dataService';
import { Mail, Lock, User as UserIcon, Phone, ArrowRight } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu nhập lại không khớp');
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      userService.addUser({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: 'customer'
      });
      
      // Auto login
      userService.login(formData.email, formData.password);
      
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đăng ký thành công', type: 'success' } }));
      navigate('/account');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-gray-50 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white max-w-lg w-full rounded-3xl p-8 md:p-12 shadow-premium"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl serif italic text-primary mb-2">Đăng ký</h1>
          <p className="text-gray-500 text-sm">Trở thành thành viên của LuxeHome</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm mb-6 font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Họ và tên</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                placeholder="Nhập họ và tên"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Số điện thoại</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder="09xx xxx xxx"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder="Tối thiểu 6 ký tự"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Xác nhận</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                  placeholder="Nhập lại mật khẩu"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-accent text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex justify-center items-center gap-2 transition-all disabled:opacity-50 mt-4"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng ký tài khoản'} <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center mt-8 text-sm text-gray-500">
          Đã có tài khoản? <Link to="/login" className="font-bold text-primary hover:text-accent transition-colors">Đăng nhập</Link>
        </p>
      </motion.div>
    </div>
  );
}
