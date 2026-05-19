import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Save, RotateCcw, Facebook, MessageCircle, Phone, Mail, MapPin, Clock, AlignLeft } from 'lucide-react';
import { contactSettingsService } from '../../services/dataService';
import { ContactSettings } from '../../types';

export default function AdminContactSettings() {
  const [settings, setSettings] = useState<ContactSettings | null>(null);

  useEffect(() => {
    setSettings(contactSettingsService.getContactSettings());
  }, []);

  const handleSave = () => {
    if (settings) {
      contactSettingsService.saveContactSettings(settings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã lưu thông tin liên hệ', type: 'success' } }));
      window.dispatchEvent(new Event('luxehome-contact-updated'));
    }
  };

  const handleReset = () => {
    if (window.confirm('Bạn có chắc muốn khôi phục cài đặt mặc định không?')) {
      const defaultSettings = contactSettingsService.resetContactSettings();
      setSettings(defaultSettings);
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã khôi phục cài đặt mặc định', type: 'success' } }));
      window.dispatchEvent(new Event('luxehome-contact-updated'));
    }
  };

  if (!settings) return null;

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Cài đặt hiển thị liên hệ</h3>
          <p className="text-sm text-gray-500">Tùy chỉnh thông tin liên hệ được hiển thị trên website ngoài trang chủ và footer.</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors text-sm font-bold uppercase tracking-widest"
          >
            <RotateCcw size={16} />
            Khôi phục
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white hover:bg-accent transition-colors shadow-lg text-sm font-bold uppercase tracking-widest"
          >
            <Save size={16} />
            Lưu cài đặt
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Facebook Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                <Facebook size={20} />
              </div>
              <h4 className="text-lg font-bold">Fanpage Facebook</h4>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.facebook.enabled} onChange={(e) => setSettings({...settings, facebook: {...settings.facebook, enabled: e.target.checked}})} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tên hiển thị</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-colors" value={settings.facebook.name} onChange={(e) => setSettings({...settings, facebook: {...settings.facebook, name: e.target.value}})} disabled={!settings.facebook.enabled} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Đường dẫn Fanpage</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 transition-colors" value={settings.facebook.url} onChange={(e) => setSettings({...settings, facebook: {...settings.facebook, url: e.target.value}})} disabled={!settings.facebook.enabled} />
            </div>
          </div>
        </motion.div>

        {/* Zalo Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-400"></div>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center font-bold">
                Z
              </div>
              <h4 className="text-lg font-bold">Zalo</h4>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.zalo.enabled} onChange={(e) => setSettings({...settings, zalo: {...settings.zalo, enabled: e.target.checked}})} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-400"></div>
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Số điện thoại Zalo</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors" value={settings.zalo.phone} onChange={(e) => setSettings({...settings, zalo: {...settings.zalo, phone: e.target.value}})} disabled={!settings.zalo.enabled} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Link Zalo (zalo.me/sdt)</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-400 transition-colors" value={settings.zalo.url} onChange={(e) => setSettings({...settings, zalo: {...settings.zalo, url: e.target.value}})} disabled={!settings.zalo.enabled} />
            </div>
          </div>
        </motion.div>

        {/* Hotline Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <h4 className="text-lg font-bold">Hotline (Gọi ngay)</h4>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.hotline.enabled} onChange={(e) => setSettings({...settings, hotline: {...settings.hotline, enabled: e.target.checked}})} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Số điện thoại</label>
                <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-500 transition-colors" value={settings.hotline.phone} onChange={(e) => setSettings({...settings, hotline: {...settings.hotline, phone: e.target.value}})} disabled={!settings.hotline.enabled} />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Thẻ Link (tel:)</label>
                <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-500 transition-colors" value={settings.hotline.tel} onChange={(e) => setSettings({...settings, hotline: {...settings.hotline, tel: e.target.value}})} disabled={!settings.hotline.enabled} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Nhãn hiển thị</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-green-500 transition-colors" value={settings.hotline.label} onChange={(e) => setSettings({...settings, hotline: {...settings.hotline, label: e.target.value}})} disabled={!settings.hotline.enabled} />
            </div>
          </div>
        </motion.div>

        {/* Email Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <h4 className="text-lg font-bold">Email hỗ trợ</h4>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.email.enabled} onChange={(e) => setSettings({...settings, email: {...settings.email, enabled: e.target.checked}})} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Địa chỉ Email</label>
              <input type="email" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-red-500 transition-colors" value={settings.email.email} onChange={(e) => setSettings({...settings, email: {...settings.email, email: e.target.value}})} disabled={!settings.email.enabled} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Link Email (mailto:)</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-red-500 transition-colors" value={settings.email.mailto} onChange={(e) => setSettings({...settings, email: {...settings.email, mailto: e.target.value}})} disabled={!settings.email.enabled} />
            </div>
          </div>
        </motion.div>

        {/* Address Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center">
                <MapPin size={20} />
              </div>
              <h4 className="text-lg font-bold">Địa chỉ cửa hàng</h4>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" checked={settings.address.enabled} onChange={(e) => setSettings({...settings, address: {...settings.address, enabled: e.target.checked}})} />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Địa chỉ</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-colors" value={settings.address.address} onChange={(e) => setSettings({...settings, address: {...settings.address, address: e.target.value}})} disabled={!settings.address.enabled} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Link Bản Đồ (Google Maps)</label>
              <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-colors" value={settings.address.mapUrl} onChange={(e) => setSettings({...settings, address: {...settings.address, mapUrl: e.target.value}})} disabled={!settings.address.enabled} />
            </div>
          </div>
        </motion.div>

        {/* Misc Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden flex flex-col gap-6">
          <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
          
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center">
                  <Clock size={20} />
                </div>
                <h4 className="text-lg font-bold">Giờ làm việc</h4>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={settings.workingHours.enabled} onChange={(e) => setSettings({...settings, workingHours: {...settings.workingHours, enabled: e.target.checked}})} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
              </label>
            </div>
            <input type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-orange-500 transition-colors" value={settings.workingHours.workingHours} onChange={(e) => setSettings({...settings, workingHours: {...settings.workingHours, workingHours: e.target.value}})} disabled={!settings.workingHours.enabled} placeholder="VD: 8:00 - 21:00, Thứ 2 - Chủ nhật" />
          </div>

          <hr className="border-gray-100" />
          
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-500 flex items-center justify-center">
                  <AlignLeft size={20} />
                </div>
                <h4 className="text-lg font-bold">Nội dung giới thiệu</h4>
              </div>
            </div>
            <textarea 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-teal-500 transition-colors resize-none" 
              rows={3} 
              value={settings.intro.shortDescription} 
              onChange={(e) => setSettings({...settings, intro: { ...settings.intro, shortDescription: e.target.value }})}
              placeholder="VD: Nội thất cao cấp cho không gian sống hiện đại"
            ></textarea>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
