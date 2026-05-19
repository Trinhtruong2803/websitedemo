import React, { useState } from 'react';
import AdminSiteSettings from './AdminSiteSettings';
import AdminMenuSettings from './AdminMenuSettings';
import AdminHomeContent from './AdminHomeContent';
import AdminFooterSettings from './AdminFooterSettings';
import AdminThemeSettings from './AdminThemeSettings';

export default function AdminGeneralSettings() {
  const [activeTab, setActiveTab] = useState<'site' | 'menu' | 'home' | 'footer' | 'theme'>('site');

  return (
    <div className="space-y-6">
      <div className="flex space-x-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto no-scrollbar">
        {[
          { id: 'site', name: 'Thông tin chung' },
          { id: 'menu', name: 'Menu Header' },
          { id: 'home', name: 'Nội dung Trang chủ' },
          { id: 'footer', name: 'Nội dung Footer' },
          { id: 'theme', name: 'Giao diện' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
              activeTab === tab.id ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100'
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {activeTab === 'site' && <AdminSiteSettings />}
        {activeTab === 'menu' && <AdminMenuSettings />}
        {activeTab === 'home' && <AdminHomeContent />}
        {activeTab === 'footer' && <AdminFooterSettings />}
        {activeTab === 'theme' && <AdminThemeSettings />}
      </div>
    </div>
  );
}
