import React, { useState, useEffect } from 'react';
import { ThemeSettings } from '../../types';
import { themeSettingsService } from '../../services/dataService';
import { Save, RotateCcw } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function AdminThemeSettings() {
  const [settings, setSettings] = useState<ThemeSettings | null>(null);

  useEffect(() => {
    setSettings(themeSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      themeSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật giao diện', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục mặc định?')) {
      const defaultSettings = themeSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  if (!settings) return null;

  const themes = [
    { id: 'light', name: 'Sang trọng sáng', desc: 'Tone màu Minimal White & Back' },
    { id: 'dark', name: 'Tối cao cấp', desc: 'Tone màu Dark Elegance' },
    { id: 'beige', name: 'Be nâu nội thất', desc: 'Tone màu Warm Beige & Brown Woods' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Cài đặt Giao diện</h3>
          <p className="text-sm text-gray-500">Tùy chỉnh màu sắc và phong cách thiết kế.</p>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {themes.map(theme => (
          <button
            key={theme.id}
            onClick={() => setSettings({ ...settings, themeMode: theme.id as any })}
            className={cn(
              "p-6 rounded-3xl border shadow-sm text-left transition-all",
              settings.themeMode === theme.id ? "border-accent bg-accent/5 ring-2 ring-accent/20" : "border-gray-200 hover:border-accent/40"
            )}
          >
            <div className="w-16 h-16 rounded-full mb-4 shadow-inner flex items-center justify-center overflow-hidden">
              {theme.id === 'light' && <div className="w-full h-full bg-gradient-to-br from-white to-gray-100 border border-gray-200" />}
              {theme.id === 'dark' && <div className="w-full h-full bg-gradient-to-br from-gray-800 to-black border border-gray-700" />}
              {theme.id === 'beige' && <div className="w-full h-full bg-gradient-to-br from-[#f5f5dc] to-[#d2b48c] border border-[#d2b48c]" />}
            </div>
            <h4 className="font-bold text-lg mb-1">{theme.name}</h4>
            <p className="text-xs text-gray-500">{theme.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
