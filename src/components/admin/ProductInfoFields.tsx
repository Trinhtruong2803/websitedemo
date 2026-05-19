import React from 'react';
import { Product } from '../../types';

interface Props {
  formData: Omit<Product, 'id' | 'createdAt'>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export default function ProductInfoFields({ formData, onChange }: Props) {
  return (
    <div className="space-y-4 pt-6 border-t border-gray-100">
      <h3 className="font-serif italic text-lg mb-4">Thông tin chi tiết</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Mã sản phẩm (SKU)</label>
          <input
            type="text"
            name="sku"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.sku || ''}
            onChange={onChange}
            placeholder="VD: SOFA-001"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Chất liệu</label>
          <input
            type="text"
            name="material"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.material || ''}
            onChange={onChange}
            placeholder="VD: Da bò Ý nguyên tấm, Gỗ sồi"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Kích thước</label>
          <input
            type="text"
            name="dimensions"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.dimensions || ''}
            onChange={onChange}
            placeholder="VD: 220 x 95 x 85 cm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Kiểu dáng</label>
          <input
            type="text"
            name="style"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.style || ''}
            onChange={onChange}
            placeholder="VD: Hiện đại, Tân cổ điển"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Xuất xứ</label>
          <input
            type="text"
            name="origin"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.origin || ''}
            onChange={onChange}
            placeholder="VD: Nhập khẩu Ý"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Bảo hành</label>
          <input
            type="text"
            name="warranty"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.warranty || ''}
            onChange={onChange}
            placeholder="VD: Bảo hành 2 năm"
          />
        </div>
      </div>
    </div>
  );
}
