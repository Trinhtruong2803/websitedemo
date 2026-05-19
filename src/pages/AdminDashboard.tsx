import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  List, 
  ShoppingCart as OrdersIcon, 
  Settings, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  Search,
  CheckCircle,
  XCircle,
  MoreVertical,
  User,
  PhoneCall,
  Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { productService, orderService, siteSettingsService, userService } from '../services/dataService';
import { Product, Order, SiteSettings, User as UserType } from '../types';
import { formatPrice, cn } from '../lib/utils';
import ProductForm from '../components/admin/ProductForm';
import AdminContactSettings from '../components/admin/AdminContactSettings';
import AdminCategoryManager from '../components/admin/AdminCategoryManager';
import AdminHeroSettings from '../components/admin/AdminHeroSettings';
import AdminGeneralSettings from '../components/admin/AdminGeneralSettings';
import AdminMemberManager from '../components/admin/AdminMemberManager';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories' | 'orders' | 'members' | 'settings' | 'contact' | 'hero'>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const [users, setUsers] = useState<UserType[]>([]);

  useEffect(() => {
    const isAdmin = localStorage.getItem('luxehome_is_admin');
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    loadData();
    
    const handleDataUpdate = () => {
      setSiteSettings(siteSettingsService.getSettings());
      setUsers(userService.getUsers());
    };
    window.addEventListener('luxehome-data-updated', handleDataUpdate);
    window.addEventListener('luxehome-users-updated', handleDataUpdate);
    return () => {
      window.removeEventListener('luxehome-data-updated', handleDataUpdate)
      window.removeEventListener('luxehome-users-updated', handleDataUpdate)
    };
  }, [navigate]);

  const loadData = () => {
    setProducts(productService.getProducts());
    setOrders(orderService.getOrders());
    setSiteSettings(siteSettingsService.getSettings());
    setUsers(userService.getUsers());
  };

  const handleLogout = () => {
    localStorage.removeItem('luxehome_is_admin');
    navigate('/admin/login');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này không?')) {
      productService.deleteProduct(id);
      loadData();
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const stats = [
    { label: 'Tổng doanh thu', value: formatPrice(orders.reduce((acc, o) => acc + o.total, 0)), icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Đơn hàng mới', value: orders.filter(o => o.status === 'pending').length, icon: OrdersIcon, color: 'bg-blue-500' },
    { label: 'Thành viên mới', value: users.filter(u => u.memberType === 'new').length, icon: User, color: 'bg-amber-500' },
    { label: 'Hết hàng', value: products.filter(p => p.stock === 0).length, icon: XCircle, color: 'bg-red-500' },
  ];

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex min-h-screen bg-neutral-100 font-sans">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 60 }}
        className="w-64 bg-gradient-to-b from-[#1A1A1A] to-[#2D2D2D] text-white flex flex-col fixed inset-y-0 left-0 shadow-2xl z-50"
      >
        <div className="p-8">
          <div className="text-xl font-bold tracking-tighter serif flex items-center gap-2 mb-2">
            <span className="bg-white text-primary px-2 py-0.5 leading-tight text-lg uppercase">{siteSettings?.brandName.substring(0, 4) || 'LUXE'}</span>
            <span className="italic">{siteSettings ? siteSettings.brandName.substring(4) : 'Admin'}</span>
          </div>
          <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-bold">V 2.1.0 — Dashboard</p>
        </div>
        
        <nav className="flex-grow px-4">
          <ul className="space-y-1">
            {[
              { id: 'overview', name: 'Tổng quan', icon: LayoutDashboard },
              { id: 'products', name: 'Sản phẩm', icon: Package },
              { id: 'categories', name: 'Danh mục', icon: List },
              { id: 'orders', name: 'Đơn hàng', icon: OrdersIcon },
              { id: 'members', name: 'Thành viên', icon: User },
              { id: 'hero', name: 'Trang chủ', icon: ImageIcon },
              { id: 'settings', name: 'Cài đặt', icon: Settings },
              { id: 'contact', name: 'Cài đặt liên hệ', icon: PhoneCall },
            ].map((item, idx) => (
              <motion.li 
                key={item.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-xs font-bold uppercase tracking-widest group",
                    activeTab === item.id ? "bg-white/10 text-white shadow-lg" : "text-white/40 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon size={18} className={cn("transition-transform group-hover:scale-110", activeTab === item.id ? "text-accent" : "")} />
                  {item.name}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>

        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3 mb-6 px-4">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-[10px] font-bold">AL</div>
            <div className="text-[10px] uppercase font-bold tracking-widest">Admin Luxe</div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all text-[10px] uppercase font-bold tracking-widest"
          >
            <LogOut size={16} />
            Đăng xuất
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-12 overflow-x-hidden">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-5xl serif italic tracking-tighter mb-3">
              {activeTab === 'overview' && 'Hệ thống Quản trị'}
              {activeTab === 'products' && 'Danh mục Sản phẩm'}
              {activeTab === 'categories' && 'Quản lý Danh mục'}
              {activeTab === 'orders' && 'Quản lý Đơn hàng'}
              {activeTab === 'members' && 'Quản lý Thành viên'}
              {activeTab === 'hero' && 'Cài đặt Banner/Hero'}
              {activeTab === 'settings' && 'Cấu hình Hệ thống'}
              {activeTab === 'contact' && 'Cài đặt Liên hệ'}
            </h2>
            <div className="flex items-center gap-2 text-primary/30">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Máy chủ đang hoạt động • {new Date().toLocaleDateString('vi-VN')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 bg-white border border-neutral-200 rounded-full flex items-center justify-center hover:bg-neutral-50 transition-colors shadow-premium">
              <Search size={16} />
            </button>
            <div className="h-6 w-[1px] bg-neutral-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-primary tracking-tight">Admin Luxe</p>
                <p className="text-[9px] text-green-600 font-bold uppercase tracking-widest">Trực tuyến</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xs uppercase shadow-premium">AD</div>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
            transition={{ duration: 0.3 }}
          >
          {activeTab === 'overview' && (
          <div className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white p-7 rounded-2xl shadow-premium border border-neutral-200 transition-transform hover:-translate-y-1.5 group cursor-default"
                >
                  <div className={cn("w-12 h-12 rounded-xl mb-6 flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110", stat.color)}>
                    <stat.icon size={22} />
                  </div>
                  <p className="text-primary/30 text-[9px] font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold tracking-tighter text-primary">{stat.value}</p>
                  <div className="mt-4 pt-4 border-t border-neutral-50 text-[10px] font-bold text-green-600">
                    +12.5% <span className="text-primary/20 font-normal">so với tháng trước</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-10 rounded-3xl shadow-premium border border-neutral-200">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-2xl serif italic tracking-tight">Hoạt động Hệ thống</h3>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-primary/40 hover:text-primary transition-colors flex items-center gap-2">
                    Xem toàn bộ <MoreVertical size={14} />
                  </button>
                </div>
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-6 pb-6 border-b border-neutral-50 last:border-0 last:pb-0">
                      <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-primary/30">
                        <List size={16} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-sm font-bold tracking-tight">Cập nhật danh mục "{i === 1 ? 'Ghế gỗ Walnut' : 'Sofa Nordic'}"</p>
                          <span className="text-[10px] text-primary/20 font-bold uppercase">{i}h trước</span>
                        </div>
                        <p className="text-xs text-primary/40 font-light leading-relaxed">Người quản trị đã thay đổi giá và hình ảnh mô tả cho sản phẩm cao cấp.</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-primary p-10 rounded-3xl shadow-premium text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16"></div>
                <h3 className="text-2xl serif italic tracking-tight mb-6">Thông báo</h3>
                <div className="space-y-8">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-2">Lời nhắc:</p>
                    <p className="text-xs text-white/70 font-light leading-relaxed">Sản phẩm "Ghế Gỗ Walnut" đang sắp hết hàng (chỉ còn 2 chiếc). Vui lòng cập nhật kho.</p>
                  </div>
                  <div className="p-4 bg-white/10 rounded-xl">
                    <p className="text-green-400 text-[11px] font-bold mb-2">Hệ thống LuxStorage:</p>
                    <p className="text-xs text-white/80 font-light leading-relaxed">Đơn hàng số #8234 vừa hoàn thành thanh toán qua cổng điện tử.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="relative w-full md:w-96">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/30" />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm sản products..." 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button 
                onClick={handleAdd}
                className="bg-primary text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-accent transition-all text-sm font-bold uppercase tracking-widest"
              >
                <Plus size={18} /> Thêm sản phẩm
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 text-left">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Sản phẩm</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Danh mục</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Giá</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Kho</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Trạng thái</th>
                    <th className="px-8 py-4 text-[10px] font-bold uppercase tracking-widest text-primary/40">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-12 rounded-lg object-cover" alt={p.name} />
                          <span className="font-medium text-sm">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-4 text-sm font-light">{p.category}</td>
                      <td className="px-8 py-4 text-sm font-bold">{formatPrice(p.price)}</td>
                      <td className="px-8 py-4 text-sm">{p.stock}</td>
                      <td className="px-8 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                          p.status === 'active' ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"
                        )}>
                          {p.status === 'active' ? 'Hiển thị' : 'Ẩn'}
                        </span>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleEdit(p)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"><Edit3 size={18} /></button>
                          <button onClick={() => handleDelete(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'contact' && <AdminContactSettings />}
        {activeTab === 'categories' && <AdminCategoryManager />}
        {activeTab === 'members' && <AdminMemberManager />}
        {activeTab === 'hero' && <AdminHeroSettings />}
        {activeTab === 'settings' && <AdminGeneralSettings />}

        {/* ... Orders and Settings would go here ... */}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Product Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-20">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-full overflow-y-auto rounded-3xl relative z-10 shadow-2xl p-10 no-scrollbar"
            >
              <header className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-serif italic">{editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h3>
                <button onClick={() => setIsFormOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all"><XCircle size={24} /></button>
              </header>
              
              <ProductForm 
                product={editingProduct} 
                onClose={() => setIsFormOpen(false)} 
                onSubmit={() => {
                  loadData();
                  setIsFormOpen(false);
                }} 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
