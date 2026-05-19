import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { userService, orderService } from '../services/dataService';
import { User, Order } from '../types';
import { LogOut, Package, MapPin, Edit, User as UserIcon, Shield } from 'lucide-react';
import { formatPrice, cn } from '../lib/utils';

export default function Account() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'info' | 'orders'>('info');
  const navigate = useNavigate();

  useEffect(() => {
    const handleUserUpdate = () => {
      const currentUser = userService.getCurrentUser();
      if (!currentUser) {
        navigate('/login');
      } else {
        setUser(currentUser);
        // Find orders using customer email or phone
        const allOrders = orderService.getOrders();
        const userOrders = allOrders.filter(o => o.email === currentUser.email || o.phone === currentUser.phone);
        setOrders(userOrders);
      }
    };

    handleUserUpdate();
    window.addEventListener('luxehome-user-updated', handleUserUpdate);
    return () => window.removeEventListener('luxehome-user-updated', handleUserUpdate);
  }, [navigate]);

  const handleLogout = () => {
    userService.logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50 flex justify-center px-4">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-1"
        >
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-primary/5 text-primary flex items-center justify-center text-4xl serif italic mb-4 overflow-hidden border-2 border-white shadow-sm font-light">
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.fullName.substring(0, 1)}
              </div>
              <h2 className="text-xl font-bold tracking-tight mb-1">{user.fullName}</h2>
              <p className="text-xs text-gray-500 mb-4">{user.email}</p>
              <div className="flex gap-2 justify-center w-full">
                {user.role === 'admin' && (
                  <span className="px-3 py-1 rounded bg-purple-100 text-purple-700 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                    <Shield size={10} /> Admin
                  </span>
                )}
                <span className={cn(
                  "px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest",
                  user.memberType === 'vip' ? "bg-amber-100 text-amber-700" : "bg-gray-100 text-gray-600"
                )}>
                  {user.memberType === 'vip' ? 'Phân hạng VIP' : 'Thành viên'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex flex-col mt-4">
            <button 
              onClick={() => setActiveTab('info')}
              className={cn("flex items-center gap-3 w-full p-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all text-left", activeTab === 'info' ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-50")}
            >
              <UserIcon size={18} />
              Thông tin
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={cn("flex items-center gap-3 w-full p-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all text-left", activeTab === 'orders' ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-50")}
            >
              <Package size={18} />
              Đơn hàng ({orders.length})
            </button>
            {user.role === 'admin' && (
              <button 
                onClick={() => {
                  localStorage.setItem('luxehome_is_admin', 'true');
                  navigate('/admin');
                }}
                className="flex items-center gap-3 w-full p-4 rounded-xl text-sm font-bold uppercase tracking-widest text-purple-600 hover:bg-purple-50 transition-all text-left mt-2"
              >
                <Shield size={18} />
                Vào trang Admin
              </button>
            )}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 w-full p-4 rounded-xl text-sm font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 mt-auto transition-all text-left border-t border-gray-50"
            >
              <LogOut size={18} />
              Đăng xuất
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-3 space-y-6"
        >
          {activeTab === 'info' && (
            <div className="bg-white rounded-3xl p-8 xl:p-12 shadow-sm border border-gray-100 relative">
              <button className="absolute top-8 right-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary/40 hover:text-primary transition-colors">
                <Edit size={14} /> Chỉnh sửa
              </button>
              
              <h3 className="text-3xl serif italic mb-8">Thông tin cá nhân</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Họ và tên</p>
                  <p className="text-lg font-medium">{user.fullName}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Email</p>
                  <p className="text-lg font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Số điện thoại</p>
                  <p className="text-lg font-medium">{user.phone || 'Chưa cập nhật'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Ngày tham gia</p>
                  <p className="text-lg font-medium">{new Date(user.registeredAt).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="md:col-span-2 pt-6 border-t border-gray-100">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2 flex items-center gap-2"><MapPin size={12} /> Địa chỉ giao hàng mặc định</p>
                  <p className="text-lg font-medium">{user.address || 'Chưa cập nhật địa chỉ. Hãy thêm địa chỉ để thanh toán nhanh hơn.'}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="text-3xl serif italic px-2">Lịch sử đơn hàng</h3>
              {orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 text-center">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Package size={40} className="text-gray-300" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Chưa có đơn hàng nào</h4>
                  <p className="text-gray-500 mb-8">Bạn chưa mua sản phẩm nào từ LuxeHome.</p>
                  <button onClick={() => navigate('/products')} className="bg-primary text-white py-3 px-8 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all">
                    Khám phá sản phẩm
                  </button>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="font-bold text-lg">{order.id}</h4>
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest",
                            order.status === 'completed' ? "bg-green-100 text-green-700" :
                            order.status === 'shipping' ? "bg-blue-100 text-blue-700" :
                            order.status === 'cancelled' ? "bg-red-100 text-red-700" :
                            "bg-amber-100 text-amber-700"
                          )}>
                            {order.status === 'completed' ? 'Hoàn thành' :
                             order.status === 'shipping' ? 'Đang giao' :
                             order.status === 'cancelled' ? 'Đã hủy' : 'Đang xử lý'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString('vi-VN')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1">Tổng cộng</p>
                        <p className="text-xl font-bold tracking-tighter text-primary">{formatPrice(order.total)}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded bg-gray-50 flex items-center justify-center text-xs font-bold text-primary/50">{item.quantity}x</span>
                            <span className="font-medium">{item.name}</span>
                          </div>
                          <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
