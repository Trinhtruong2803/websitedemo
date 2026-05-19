import React, { useRef } from 'react';
import { Upload, X, GripVertical } from 'lucide-react';
import { motion, Reorder } from 'motion/react';

interface ImageGalleryManagerProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function ImageGalleryManager({ images, onChange }: ImageGalleryManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (!files.length) return;

    const validFiles = files.filter(f => f.type.startsWith('image/'));
    if (validFiles.length !== files.length) {
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Chỉ hỗ trợ file hình ảnh', type: 'error' } }));
    }

    Promise.all(
      validFiles.map(file => new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.readAsDataURL(file);
      }))
    ).then(base64Images => {
      onChange([...images, ...base64Images]);
    });
  };

  const removeImage = (indexToRemove: number) => {
    onChange(images.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="block text-xs font-bold text-gray-500 uppercase">Gallery Ảnh phụ</label>
        <button
          onClick={(e) => {
            e.preventDefault();
            fileInputRef.current?.click();
          }}
          className="text-xs font-bold text-primary hover:text-accent transition-colors flex items-center gap-1"
        >
          <Upload size={14} /> Tải ảnh lên
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, idx) => (
            <div key={`${img}-${idx}`} className="relative aspect-square rounded-xl overflow-hidden group border border-gray-200">
              <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover bg-gray-50" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    removeImage(idx);
                  }}
                  className="p-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 transition-transform hover:scale-105"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
        ))}
        {images.length === 0 && (
          <div className="col-span-full py-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400 text-sm">
            Chưa có ảnh phụ nào
          </div>
        )}
      </div>

      <input 
        type="file" 
        accept="image/*" 
        multiple
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
    </div>
  );
}
