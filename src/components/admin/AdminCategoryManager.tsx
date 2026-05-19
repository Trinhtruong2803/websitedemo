import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Category } from '../../types';
import { categoryService } from '../../services/dataService';
import ImageUploader from './ImageUploader';
import { Save, X, Edit3, Image as ImageIcon } from 'lucide-react';

export default function AdminCategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Category>>({});

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    setCategories(categoryService.getCategories());
  };

  const handleEdit = (cat: Category) => {
    setEditingCatId(cat.id);
    setEditForm(cat);
  };

  const handleSave = () => {
    if (editingCatId) {
      categoryService.updateCategory(editingCatId, editForm);
      setEditingCatId(null);
      loadCategories();
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Đã cập nhật danh mục', type: 'success' } }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold font-serif mb-2">Quản lý Hình ảnh Danh mục</h3>
          <p className="text-sm text-gray-500">Tùy chỉnh ảnh hiển thị ngoài trang chủ cho từng danh mục.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <motion.div 
            key={cat.id} 
            layout 
            className={`bg-white rounded-3xl p-6 border shadow-sm transition-all ${!cat.enabled ? 'opacity-60 boder-gray-100' : 'border-gray-200'}`}
          >
            {editingCatId === cat.id ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold">Sửa Danh Mục</h4>
                  <button onClick={() => setEditingCatId(null)} className="text-gray-400 hover:text-gray-900"><X size={20} /></button>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Tên danh mục</label>
                  <input 
                    type="text" 
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-primary"
                    value={editForm.name || ''} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})} 
                  />
                </div>

                <ImageUploader 
                  label="Ảnh hiển thị" 
                  value={editForm.image || ''} 
                  onChange={(val) => setEditForm({...editForm, image: val})} 
                  recommendedSize="1200x800"
                />

                <label className="flex items-center gap-3 cursor-pointer mt-4">
                  <input type="checkbox" className="w-4 h-4 text-primary" checked={editForm.enabled} onChange={e => setEditForm({...editForm, enabled: e.target.checked})} />
                  <span className="text-sm font-bold">Hiển thị danh mục này</span>
                </label>

                <button 
                  onClick={handleSave}
                  className="w-full py-3 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-accent transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  <Save size={16} /> Lưu thay đổi
                </button>
              </div>
            ) : (
              <div className="group cursor-pointer" onClick={() => handleEdit(cat)}>
                <div className="aspect-video rounded-2xl overflow-hidden mb-4 relative bg-gray-100">
                  {cat.image ? (
                    <img src={cat.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={cat.name} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <ImageIcon size={32} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 bg-white rounded-lg text-xs font-bold shadow-lg flex items-center gap-2">
                      <Edit3 size={14} /> Sửa ảnh
                    </span>
                  </div>
                  {!cat.enabled && (
                    <div className="absolute top-3 left-3 bg-gray-900/80 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">Đang ẩn</div>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-lg">{cat.name}</h4>
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600 font-medium">{cat.count} SP</span>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
