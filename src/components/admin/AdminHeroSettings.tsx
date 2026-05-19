import React, { useState, useEffect } from 'react';
import { HeroSettings } from '../../types';
import { heroSettingsService } from '../../services/dataService';
import ImageUploader from './ImageUploader';
import { Save, RotateCcw } from 'lucide-react';

export default function AdminHeroSettings() {
  const [settings, setSettings] = useState<HeroSettings | null>(null);

  useEffect(() => {
    setSettings(heroSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      heroSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật banner/hero', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục ảnh và nội dung mặc định?')) {
      const defaultSettings = heroSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Quản lý Ảnh Banner / Hero</h3>
          <p className="text-sm text-gray-500">Tùy chỉnh ảnh và nội dung hiển thị ở đầu trang chủ.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border shadow-sm">
          <h4 className="font-bold mb-6 text-lg">Chỉnh sửa Ảnh</h4>
          <ImageUploader 
            label="Ảnh Hero (Trang chủ)" 
            value={settings.image} 
            onChange={(val) => setSettings({...settings, image: val})} 
            recommendedSize="1600x900"
          />
        </div>

        <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <h4 className="font-bold mb-2 text-lg">Nội dung hiển thị</h4>
          
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề phụ (Subtitle)</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
              value={settings.subtitle} 
              onChange={e => setSettings({...settings, subtitle: e.target.value})} 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề chính (Dòng 1)</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
              value={settings.title} 
              onChange={e => setSettings({...settings, title: e.target.value})} 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tiêu đề nhấn mạnh (Khác màu)</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
              value={settings.titleHighlight} 
              onChange={e => setSettings({...settings, titleHighlight: e.target.value})} 
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả ngắn</label>
            <textarea 
              rows={3}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none"
              value={settings.description} 
              onChange={e => setSettings({...settings, description: e.target.value})} 
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tên nút bấm (CTA)</label>
              <input 
                type="text" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
                value={settings.buttonText} 
                onChange={e => setSettings({...settings, buttonText: e.target.value})} 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Link Nút bấm</label>
              <input 
                type="text" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
                value={settings.buttonLink} 
                onChange={e => setSettings({...settings, buttonLink: e.target.value})} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
