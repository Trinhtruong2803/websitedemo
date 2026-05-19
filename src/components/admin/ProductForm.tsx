import React, { useState } from 'react';
import { Product, ProductFeature } from '../../types';
import { productService, categoryService } from '../../services/dataService';
import { Upload, X, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
import ImageUploader from './ImageUploader';
import ImageGalleryManager from './ImageGalleryManager';
import ProductInfoFields from './ProductInfoFields';
import ProductFeatureListEditor from './ProductFeatureListEditor';

interface ProductFormProps {
  product: Product | null;
  onClose: () => void;
  onSubmit: () => void;
}

export default function ProductForm({ product, onClose, onSubmit }: ProductFormProps) {
  const categories = categoryService.getCategories();
  
  const [formData, setFormData] = useState<Omit<Product, 'id' | 'createdAt'>>({
    name: product?.name || '',
    category: product?.category || (categories[0]?.name || 'Khác'),
    price: product?.price || 0,
    oldPrice: product?.oldPrice || 0,
    discount: product?.discount || '',
    image: product?.image || '',
    gallery: product?.gallery || [],
    shortDescription: product?.shortDescription || '',
    description: product?.description || '',
    material: product?.material || '',
    dimensions: product?.dimensions || '',
    colors: product?.colors || [],
    style: product?.style || '',
    origin: product?.origin || '',
    warranty: product?.warranty || '',
    sku: product?.sku || '',
    rating: product?.rating || 5,
    stock: product?.stock || 0,
    isBestSeller: product?.isBestSeller || false,
    isFeatured: product?.isFeatured || false,
    isOnSale: product?.isOnSale || false,
    status: product?.status || 'active',
    features: product?.features || [
      { id: '1', icon: 'Truck', title: 'Giao hàng miễn phí', enabled: true, sortOrder: 0 },
      { id: '2', icon: 'ShieldCheck', title: 'Bảo hành 2 năm', enabled: true, sortOrder: 1 },
      { id: '3', icon: 'RotateCcw', title: '30 ngày đổi trả', enabled: true, sortOrder: 2 },
    ],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      productService.updateProduct(product.id, formData);
    } else {
      productService.addProduct(formData);
    }
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="space-y-8">
        
        <ImageUploader 
          label="Ảnh đại diện chính" 
          value={formData.image} 
          onChange={(base64) => setFormData(p => ({ ...p, image: base64 }))} 
          recommendedSize="1000x1000"
        />

        <ImageGalleryManager 
          images={formData.gallery || []} 
          onChange={(images) => setFormData(p => ({ ...p, gallery: images }))} 
        />

        <div className="grid grid-cols-3 gap-4">
          <label className={cn(
            "p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all",
            formData.isFeatured ? "border-accent bg-accent/5" : "border-gray-100 hover:border-gray-200"
          )}>
            <input type="checkbox" name="isFeatured" className="hidden" checked={formData.isFeatured} onChange={handleCheckboxChange} />
            <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center", formData.isFeatured ? "bg-accent border-accent text-white" : "border-gray-300 text-transparent")}><Check size={14} /></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-center">Nổi bật</span>
          </label>
          
          <label className={cn(
            "p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all",
            formData.isBestSeller ? "border-accent bg-accent/5" : "border-gray-100 hover:border-gray-200"
          )}>
            <input type="checkbox" name="isBestSeller" className="hidden" checked={formData.isBestSeller} onChange={handleCheckboxChange} />
            <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center", formData.isBestSeller ? "bg-accent border-accent text-white" : "border-gray-300 text-transparent")}><Check size={14} /></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-center">Bán chạy</span>
          </label>

          <label className={cn(
            "p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all",
            formData.isOnSale ? "border-accent bg-accent/5" : "border-gray-100 hover:border-gray-200"
          )}>
            <input type="checkbox" name="isOnSale" className="hidden" checked={formData.isOnSale} onChange={handleCheckboxChange} />
            <div className={cn("w-6 h-6 rounded-full border flex items-center justify-center", formData.isOnSale ? "bg-accent border-accent text-white" : "border-gray-300 text-transparent")}><Check size={14} /></div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-center">Giảm giá</span>
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Tên sản phẩm</label>
          <input
            type="text"
            name="name"
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 font-medium"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Danh mục</label>
            <select
              name="category"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10"
              value={formData.category}
              onChange={handleChange}
            >
              {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Trạng thái</label>
            <select
              name="status"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Hiển thị</option>
              <option value="inactive">Ẩn</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Giá bán</label>
            <input
              type="number"
              name="price"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 font-bold"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Giá cũ (nếu có)</label>
            <input
              type="number"
              name="oldPrice"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-primary/40"
              value={formData.oldPrice}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Tồn kho</label>
            <input
              type="number"
              name="stock"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl"
              value={formData.stock}
              onChange={handleChange}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Đánh giá</label>
            <input
              type="number"
              step="0.1"
              max="5"
              name="rating"
              className="w-full p-4 bg-gray-50 border-none rounded-2xl"
              value={formData.rating}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Mô tả ngắn</label>
          <textarea
            name="shortDescription"
            rows={2}
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.shortDescription || ''}
            onChange={handleChange}
            placeholder="Mô tả tóm tắt hiển thị bên dưới giá"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1">Mô tả chi tiết</label>
          <textarea
            name="description"
            rows={4}
            className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/10 text-sm"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <ProductInfoFields formData={formData as any} onChange={handleChange} />
        
        <ProductFeatureListEditor 
          features={formData.features || []} 
          onChange={(features) => setFormData(prev => ({ ...prev, features }))} 
        />

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-grow py-4 bg-gray-100 text-primary underline font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="flex-grow py-4 bg-primary text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-accent transition-all shadow-lg"
          >
            {product ? 'Cập nhật' : 'Lưu sản phẩm'}
          </button>
        </div>
      </div>
    </form>
  );
}
