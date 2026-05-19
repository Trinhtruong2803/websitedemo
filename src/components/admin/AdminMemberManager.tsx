import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { userService } from '../../services/dataService';
import { Search, Edit, Trash2, Lock, Unlock, Mail, Phone, MapPin, XCircle, MoreVertical, Shield, MoreHorizontal, User as UserIcon } from 'lucide-react';
import { formatPrice, cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminMemberManager() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  
  useEffect(() => {
    loadUsers();
    
    const handleUpdate = () => {
      loadUsers();
    };
    window.addEventListener('luxehome-users-updated', handleUpdate);
    return () => window.removeEventListener('luxehome-users-updated', handleUpdate);
  }, []);

  const loadUsers = () => {
    setUsers(userService.getUsers());
  };

  const handleBlock = (id: string, isBlocked: boolean) => {
    const action = isBlocked ? 'Mở khóa' : 'Khóa';
    if (window.confirm(`Bạn có chắc muốn ${action.toLowerCase()} tài khoản này?`)) {
      userService.updateUser(id, { status: isBlocked ? 'active' : 'blocked' });
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: `Đã ${action.toLowerCase()} tài khoản`, type: 'success' } }));
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa thành viên này? Dữ liệu không thể phục hồi.')) {
      userService.deleteUser(id);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã xóa thành viên', type: 'success' } }));
      if (editingUser?.id === id) setEditingUser(null);
    }
  };

  const handleMakeVip = (id: string) => {
    userService.updateUser(id, { memberType: 'vip' });
    window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã nâng cấp VIP', type: 'success' } }));
  };

  const handleSaveUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;
    
    // update is handled implicitly by 2-way binding to state, but we need to commit
    userService.updateUser(editingUser.id, {
      fullName: editingUser.fullName,
      phone: editingUser.phone,
      address: editingUser.address,
      role: editingUser.role,
      status: editingUser.status,
      memberType: editingUser.memberType,
      notes: editingUser.notes
    });
    
    window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật thông tin', type: 'success' } }));
    setEditingUser(null);
  };

  const filteredUsers = users.filter(u => {
    const matchSearch = (u.fullName || '').toLowerCase().includes(search.toLowerCase()) || 
                       (u.email || '').toLowerCase().includes(search.toLowerCase()) || 
                       (u.phone || '').includes(search);
    
    let matchFilter = true;
    if (filterType === 'active') matchFilter = u.status === 'active';
    else if (filterType === 'blocked') matchFilter = u.status === 'blocked';
    else if (filterType === 'vip') matchFilter = u.memberType === 'vip';
    else if (filterType === 'new') matchFilter = u.memberType === 'new';
    else if (filterType === 'admin') matchFilter = u.role === 'admin';
    else if (filterType === 'customer') matchFilter = u.role === 'customer';

    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Tổng thành viên', val: users.length, color: 'text-primary' },
          { label: 'Khách hàng VIP', val: users.filter(u => u.memberType === 'vip').length, color: 'text-amber-500' },
          { label: 'Tài khoản khóa', val: users.filter(u => u.status === 'blocked').length, color: 'text-red-500' },
          { label: 'Khách hàng mới', val: users.filter(u => u.memberType === 'new').length, color: 'text-green-500' },
        ].map((s, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">{s.label}</p>
              <p className={cn("text-3xl font-serif tracking-tighter", s.color)}>{s.val}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
              <UserIcon size={20} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-100">
          <div className="relative w-full md:w-96">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" />
            <input 
              type="text" 
              placeholder="Tìm tên, email, sđt..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-accent/20 transition-all font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {[
              { id: 'all', label: 'Tất cả' },
              { id: 'active', label: 'Hoạt động' },
              { id: 'blocked', label: 'Đã khóa' },
              { id: 'vip', label: 'VIP' },
              { id: 'admin', label: 'Admin' },
            ].map(f => (
              <button 
                key={f.id}
                onClick={() => setFilterType(f.id)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors",
                  filterType === f.id ? "bg-primary text-white" : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-primary/40">Thành viên</th>
                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-primary/40">Liên hệ</th>
                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-primary/40">Vai trò</th>
                <th className="px-8 py-4 text-left text-[10px] font-bold uppercase tracking-widest text-primary/40">Chi tiêu</th>
                <th className="px-8 py-4 text-right text-[10px] font-bold uppercase tracking-widest text-primary/40">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center text-primary font-bold uppercase text-xs overflow-hidden">
                        {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.fullName.substring(0, 2)}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-primary flex items-center gap-2">
                          {user.fullName}
                          {user.status === 'blocked' && <XCircle size={14} className="text-red-500" />}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Đăng ký: {new Date(user.registeredAt).toLocaleDateString('vi-VN')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="text-sm">
                      <div className="flex items-center gap-2 mb-1"><Mail size={12} className="text-gray-400" /> {user.email}</div>
                      <div className="flex items-center gap-2 text-gray-500"><Phone size={12} className="text-gray-400" /> {user.phone || 'Chưa cập nhật'}</div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex flex-col gap-1 items-start">
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase",
                        user.role === 'admin' ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {user.role}
                      </span>
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-widest",
                        user.memberType === 'vip' ? "text-amber-500" : 
                        user.memberType === 'new' ? "text-green-500" : "text-gray-400"
                      )}>
                        {user.memberType}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="font-bold text-sm">{formatPrice(user.totalSpent)}</div>
                    <div className="text-xs text-gray-500">{user.totalOrders} đơn hàng</div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center justify-end gap-2">
                       <button onClick={() => setEditingUser({ ...user })} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Sửa & Chi tiết">
                         <Edit size={16} />
                       </button>
                       {user.id !== 'ADMIN-001' && (
                         <>
                           <button onClick={() => handleBlock(user.id, user.status === 'blocked')} className={cn("p-2 rounded-lg transition-colors", user.status === 'blocked' ? "text-green-600 hover:bg-green-50" : "text-amber-600 hover:bg-amber-50")} title={user.status === 'blocked' ? 'Mở khóa' : 'Khóa'}>
                             {user.status === 'blocked' ? <Unlock size={16} /> : <Lock size={16} />}
                           </button>
                           <button onClick={() => handleDelete(user.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">
                             <Trash2 size={16} />
                           </button>
                         </>
                       )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 italic text-sm">
                    Không tìm thấy thành viên nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {editingUser && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingUser(null)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl relative z-10 shadow-2xl p-8 no-scrollbar"
            >
              <header className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-serif italic mb-1">Chi tiết Thành viên</h3>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{editingUser.id}</p>
                </div>
                <button onClick={() => setEditingUser(null)} className="p-2 hover:bg-gray-100 rounded-full transition-all"><XCircle size={24} /></button>
              </header>

              <form onSubmit={handleSaveUser} className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl flex gap-6 items-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 border-2 border-white shadow-sm flex items-center justify-center text-2xl font-bold text-primary">
                    {editingUser.avatar ? <img src={editingUser.avatar} className="w-full h-full rounded-full object-cover" /> : editingUser.fullName.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{editingUser.fullName}</h4>
                    <p className="text-sm text-gray-500">{editingUser.email}</p>
                    <div className="flex gap-2 auto-cols-auto mt-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-blue-100 text-blue-700">{editingUser.role}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-gray-200 text-gray-700">{editingUser.status}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-100 text-amber-700">{editingUser.memberType}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Họ & Tên</label>
                    <input 
                      type="text" 
                      value={editingUser.fullName}
                      onChange={e => setEditingUser({ ...editingUser, fullName: e.target.value })}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Số điện thoại</label>
                    <input 
                      type="text" 
                      value={editingUser.phone || ''}
                      onChange={e => setEditingUser({ ...editingUser, phone: e.target.value })}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Địa chỉ</label>
                    <input 
                      type="text" 
                      value={editingUser.address || ''}
                      onChange={e => setEditingUser({ ...editingUser, address: e.target.value })}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border border-gray-100 rounded-2xl">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Vai trò</label>
                    <select 
                      value={editingUser.role} 
                      onChange={e => setEditingUser({...editingUser, role: e.target.value as any})}
                      className="w-full p-2 bg-gray-50 border-none rounded-lg text-sm font-medium outline-none"
                      disabled={editingUser.id === 'ADMIN-001'}
                    >
                      <option value="customer">Khách hàng</option>
                      <option value="admin">Quản trị viên</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Trạng thái</label>
                    <select 
                      value={editingUser.status} 
                      onChange={e => setEditingUser({...editingUser, status: e.target.value as any})}
                      className="w-full p-2 bg-gray-50 border-none rounded-lg text-sm font-medium outline-none"
                      disabled={editingUser.id === 'ADMIN-001'}
                    >
                      <option value="active">Hoạt động</option>
                      <option value="blocked">Đã khóa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Hạng TV</label>
                    <select 
                      value={editingUser.memberType} 
                      onChange={e => setEditingUser({...editingUser, memberType: e.target.value as any})}
                      className="w-full p-2 bg-gray-50 border-none rounded-lg text-sm font-medium outline-none"
                    >
                      <option value="new">Mới</option>
                      <option value="normal">Thường</option>
                      <option value="vip">VIP</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Ghi chú nội bộ</label>
                  <textarea 
                    rows={3}
                    value={editingUser.notes || ''}
                    onChange={e => setEditingUser({ ...editingUser, notes: e.target.value })}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm"
                    placeholder="Thêm ghi chú về sở thích, thói quen mua hàng..."
                  />
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                  <div className="text-xs text-gray-400">
                    <p>Lần đăng nhập cuối: {editingUser.lastLogin ? new Date(editingUser.lastLogin).toLocaleString('vi-VN') : 'Chưa đăng nhập'}</p>
                  </div>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setEditingUser(null)} className="px-6 py-3 rounded-xl border border-gray-200 text-sm font-bold uppercase tracking-widest hover:bg-gray-50">Hủy</button>
                    <button type="submit" className="px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold uppercase tracking-widest hover:bg-accent shadow-lg">Lưu lại</button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
