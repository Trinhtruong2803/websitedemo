import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { userService } from '../services/dataService';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // simulate network request
      await new Promise(resolve => setTimeout(resolve, 800));
      userService.login(email, password);
      
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đăng nhập thành công', type: 'success' } }));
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
        className="bg-white max-w-md w-full rounded-3xl p-8 md:p-12 shadow-premium"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl serif italic text-primary mb-2">Đăng nhập</h1>
          <p className="text-gray-500 text-sm">Chào mừng bạn trở lại với LuxeHome</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-xl text-sm mb-6 font-medium text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="Nhập email của bạn"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-none outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <a href="#" className="font-bold text-xs hover:text-accent transition-colors">Quên mật khẩu?</a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-accent text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex justify-center items-center gap-2 transition-all disabled:opacity-50"
          >
            {isLoading ? 'Đang xử lý...' : 'Đăng nhập'} <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center mt-10 text-sm text-gray-500">
          Chưa có tài khoản? <Link to="/register" className="font-bold text-primary hover:text-accent transition-colors">Đăng ký ngay</Link>
        </p>
      </motion.div>
    </div>
  );
}
