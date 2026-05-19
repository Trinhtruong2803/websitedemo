import React, { useState, useEffect } from 'react';
import { FooterColumn, FooterSettings, MenuItem } from '../../types';
import { footerSettingsService } from '../../services/dataService';
import { Save, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function AdminFooterSettings() {
  const [settings, setSettings] = useState<FooterSettings | null>(null);

  useEffect(() => {
    setSettings(footerSettingsService.getSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      footerSettingsService.saveSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật Footer', type: 'success' } }));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục mặc định?')) {
      const defaultSettings = footerSettingsService.resetSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục mặc định', type: 'success' } }));
    }
  };

  const addColumn = () => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: [
        ...settings.columns,
        { id: Math.random().toString(), title: 'Cột mới', links: [], enabled: true }
      ]
    });
  };

  const removeColumn = (id: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: settings.columns.filter(c => c.id !== id)
    });
  };

  const addLink = (colId: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: settings.columns.map(c => {
        if (c.id === colId) {
          return {
            ...c,
            links: [...c.links, { id: Math.random().toString(), label: 'Link mới', path: '#', enabled: true }]
          };
        }
        return c;
      })
    });
  };

  const removeLink = (colId: string, linkId: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: settings.columns.map(c => {
        if (c.id === colId) {
          return {
            ...c,
            links: c.links.filter(l => l.id !== linkId)
          };
        }
        return c;
      })
    });
  };

  const updateColumn = (colId: string, updates: Partial<FooterColumn>) => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: settings.columns.map(c => c.id === colId ? { ...c, ...updates } : c)
    });
  };

  const updateLink = (colId: string, linkId: string, updates: Partial<MenuItem>) => {
    if (!settings) return;
    setSettings({
      ...settings,
      columns: settings.columns.map(c => {
        if (c.id === colId) {
          return {
            ...c,
            links: c.links.map(l => l.id === linkId ? { ...l, ...updates } : l)
          };
        }
        return c;
      })
    });
  };

  if (!settings) return null;

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Nội dung Footer</h3>
          <p className="text-sm text-gray-500">Quản lý các cột và đường dẫn hiển thị dưới cuối trang.</p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border shadow-sm space-y-6">
          <h4 className="font-bold mb-4">Thông tin chung Footer</h4>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Mô tả ngắn</label>
            <textarea 
              rows={3}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary resize-none"
              value={settings.description} 
              onChange={e => setSettings({...settings, description: e.target.value})} 
            ></textarea>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Bản quyền (Copyright)</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
              value={settings.copyright} 
              onChange={e => setSettings({...settings, copyright: e.target.value})} 
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold">Các cột liên kết</h4>
            <button 
              onClick={addColumn}
              className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1 hover:text-accent transition-colors"
            >
              <Plus size={14} /> Thêm cột
            </button>
          </div>

          <div className="space-y-8">
            {settings.columns.map((col, idx) => (
              <div key={col.id} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <div className="flex gap-4 items-center mb-4 pb-4 border-b border-gray-200">
                  <div className="flex-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tên cột {idx + 1}</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-gray-300 py-1 outline-none focus:border-primary font-bold"
                      value={col.title}
                      onChange={e => updateColumn(col.id, { title: e.target.value })}
                    />
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 text-primary" 
                      checked={col.enabled}
                      onChange={e => updateColumn(col.id, { enabled: e.target.checked })}
                    />
                    <span className="text-xs font-bold uppercase text-gray-500">Hiển thị</span>
                  </label>
                  <button onClick={() => removeColumn(col.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                </div>

                <div className="space-y-3">
                  {col.links.map((link) => (
                    <div key={link.id} className="flex gap-3 items-center bg-white p-3 rounded-lg border border-gray-100">
                      <div className="flex-1">
                        <input 
                          type="text" 
                          placeholder="Tên link"
                          className="w-full text-xs bg-transparent outline-none focus:text-primary mb-1 font-bold"
                          value={link.label}
                          onChange={e => updateLink(col.id, link.id, { label: e.target.value })}
                        />
                        <input 
                          type="text" 
                          placeholder="Đường dẫn"
                          className="w-full text-xs font-mono text-gray-500 bg-transparent outline-none focus:text-primary"
                          value={link.path}
                          onChange={e => updateLink(col.id, link.id, { path: e.target.value })}
                        />
                      </div>
                      <button onClick={() => removeLink(col.id, link.id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-md"><Trash2 size={14} /></button>
                    </div>
                  ))}
                  <button 
                    onClick={() => addLink(col.id)}
                    className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-xs font-bold text-gray-500 hover:text-primary hover:border-primary transition-colors flex justify-center items-center gap-2"
                  >
                    <Plus size={14} /> Thêm link
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
