import React, { useState, useEffect } from 'react';
import { MenuSettings } from '../../types';
import { menuSettingsService } from '../../services/dataService';
import { Save, RotateCcw } from 'lucide-react';

export default function AdminMenuSettings() {
  const [settings, setSettings] = useState<MenuSettings | null>(null);

  useEffect(() => {
    setSettings(menuSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      menuSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật Menu Header', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục menu mặc định?')) {
      const defaultSettings = menuSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Cài đặt Menu</h3>
          <p className="text-sm text-gray-500">Quản lý các đường dẫn hiển thị trên Header.</p>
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

      <div className="bg-white p-6 rounded-3xl border shadow-sm">
        <h4 className="font-bold mb-4">Danh sách Menu Item</h4>
        <div className="space-y-4">
          {settings.items.map((item, index) => (
            <div key={item.id} className="flex gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tên hiển thị</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gray-300 py-1 outline-none focus:border-primary font-medium"
                  value={item.label}
                  onChange={e => {
                    const newItems = [...settings.items];
                    newItems[index].label = e.target.value;
                    setSettings({...settings, items: newItems});
                  }}
                />
              </div>
              <div className="flex-1">
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Đường dẫn (Link)</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gray-300 py-1 outline-none focus:border-primary font-mono text-sm text-gray-600"
                  value={item.path}
                  onChange={e => {
                    const newItems = [...settings.items];
                    newItems[index].path = e.target.value;
                    setSettings({...settings, items: newItems});
                  }}
                />
              </div>
              <div className="w-24 text-right pt-4">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-primary" 
                    checked={item.enabled}
                    onChange={e => {
                      const newItems = [...settings.items];
                      newItems[index].enabled = e.target.checked;
                      setSettings({...settings, items: newItems});
                    }}
                  />
                  <span className="text-xs font-bold uppercase text-gray-500">Hiển thị</span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
