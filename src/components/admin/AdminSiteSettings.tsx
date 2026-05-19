import React, { useState, useEffect } from 'react';
import { SiteSettings } from '../../types';
import { siteSettingsService } from '../../services/dataService';
import { Save, RotateCcw } from 'lucide-react';

export default function AdminSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    setSettings(siteSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      siteSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật thông tin thương hiệu', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục thông tin mặc định?')) {
      const defaultSettings = siteSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Thông tin Thương hiệu</h3>
          <p className="text-sm text-gray-500">Quản lý tên thương hiệu, slogan và thông tin cơ bản.</p>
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

      <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tên thương hiệu</label>
          <input 
            type="text" 
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
            value={settings.brandName} 
            onChange={e => setSettings({...settings, brandName: e.target.value})} 
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Slogan</label>
          <input 
            type="text" 
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
            value={settings.slogan} 
            onChange={e => setSettings({...settings, slogan: e.target.value})} 
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả thương hiệu</label>
          <textarea 
            rows={4}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none"
            value={settings.description} 
            onChange={e => setSettings({...settings, description: e.target.value})} 
          ></textarea>
        </div>
      </div>
    </div>
  );
}
