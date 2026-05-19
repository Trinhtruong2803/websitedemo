import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ImageUploaderProps {
  label: string;
  value: string;
  onChange: (base64: string) => void;
  recommendedSize?: string;
}

export default function ImageUploader({ label, value, onChange, recommendedSize }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      window.dispatchEvent(new CustomEvent('app-toast', { detail: { message: 'Vui lòng chọn file hình ảnh', type: 'error' } }));
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onChange(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-gray-500 uppercase">{label} {recommendedSize && <span className="text-gray-400 font-normal normal-case">({recommendedSize})</span>}</label>
      
      {value ? (
        <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-200 group bg-gray-50 aspect-video flex items-center justify-center">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
            <button
              onClick={(e) => {
                e.preventDefault();
                fileInputRef.current?.click();
              }}
              className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-bold shadow-lg hover:scale-105 transition-transform"
            >
              Thay ảnh
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                onChange('');
              }}
              className="p-2 bg-red-500 text-white rounded-lg shadow-lg hover:bg-red-600 hover:scale-105 transition-transform"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      ) : (
        <div 
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed transition-colors flex flex-col items-center justify-center aspect-video cursor-pointer bg-gray-50 hover:bg-gray-100 ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300'}`}
        >
          <div className={`p-4 rounded-full mb-3 transition-colors ${isDragging ? 'bg-primary text-white' : 'bg-white text-gray-400 shadow-sm'}`}>
            <Upload size={24} />
          </div>
          <p className="text-sm font-bold text-gray-700">Kéo thả ảnh vào đây</p>
          <p className="text-xs text-gray-400 mt-1">hoặc click để chọn file</p>
        </div>
      )}
      
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
    </div>
  );
}
