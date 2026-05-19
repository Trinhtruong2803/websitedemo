import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, User } from 'lucide-react';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('luxehome_is_admin', 'true');
      navigate('/admin');
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không chính xác.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-premium p-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif mb-2">LuxeHome Admin</h1>
          <p className="text-primary/40 text-sm italic font-light">Đăng nhập vào hệ thống quản trị</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Tên đăng nhập</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 transition-all font-medium"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" size={18} />
              <input
                type="password"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 transition-all font-medium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-500 px-1 italic">{error}</p>}

          <button
            type="submit"
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-accent transition-colors shadow-lg active:scale-95"
          >
            Đăng nhập
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-primary/20 uppercase tracking-widest font-medium">
          Protected demo environment
        </p>
      </motion.div>
    </div>
  );
}
