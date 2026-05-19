import React, { useState, useEffect } from 'react';
import { HomeSettings } from '../../types';
import { homeSettingsService } from '../../services/dataService';
import { Save, RotateCcw } from 'lucide-react';

export default function AdminHomeContent() {
  const [settings, setSettings] = useState<HomeSettings | null>(null);

  useEffect(() => {
    setSettings(homeSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      homeSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật nội dung trang chủ', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục nội dung mặc định?')) {
      const defaultSettings = homeSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Nội dung Trang chủ</h3>
          <p className="text-sm text-gray-500">Quản lý các section hiển thị ngoài trang chủ.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm font-bold uppercase tracking-widest"
          >
            <RotateCcw size={16} /> Khôi phục
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white hover:bg-accent transition-colors shadow-lg text-sm font-bold uppercase tracking-widest"
          >
            <Save size={16} /> Lưu cài đặt
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Categories Section */}
        <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold">Danh mục sản phẩm</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-primary" checked={settings.categories.enabled} onChange={e => setSettings({...settings, categories: {...settings.categories, enabled: e.target.checked}})} />
              <span className="text-xs font-bold uppercase text-gray-500">Hiển thị</span>
            </label>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề</label>
            <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary text-sm" value={settings.categories.title} onChange={e => setSettings({...settings, categories: {...settings.categories, title: e.target.value}})} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả</label>
            <textarea rows={3} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none text-sm" value={settings.categories.description} onChange={e => setSettings({...settings, categories: {...settings.categories, description: e.target.value}})}></textarea>
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold">Sản phẩm tiêu biểu</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-primary" checked={settings.featuredProducts.enabled} onChange={e => setSettings({...settings, featuredProducts: {...settings.featuredProducts, enabled: e.target.checked}})} />
              <span className="text-xs font-bold uppercase text-gray-500">Hiển thị</span>
            </label>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề</label>
            <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary text-sm" value={settings.featuredProducts.title} onChange={e => setSettings({...settings, featuredProducts: {...settings.featuredProducts, title: e.target.value}})} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả</label>
            <textarea rows={3} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none text-sm" value={settings.featuredProducts.description} onChange={e => setSettings({...settings, featuredProducts: {...settings.featuredProducts, description: e.target.value}})}></textarea>
          </div>
        </div>

        {/* Best Sellers Section */}
        <div className="bg-white p-6 rounded-3xl border shadow-sm space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold">Bán chạy nhất</h4>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-primary" checked={settings.bestSellers.enabled} onChange={e => setSettings({...settings, bestSellers: {...settings.bestSellers, enabled: e.target.checked}})} />
              <span className="text-xs font-bold uppercase text-gray-500">Hiển thị</span>
            </label>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề</label>
            <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary text-sm" value={settings.bestSellers.title} onChange={e => setSettings({...settings, bestSellers: {...settings.bestSellers, title: e.target.value}})} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả</label>
            <textarea rows={3} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none text-sm" value={settings.bestSellers.description} onChange={e => setSettings({...settings, bestSellers: {...settings.bestSellers, description: e.target.value}})}></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}
