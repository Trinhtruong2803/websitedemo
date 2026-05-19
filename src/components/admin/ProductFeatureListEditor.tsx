import React from 'react';
import { ProductFeature } from '../../types';
import { Plus, Trash2, GripVertical, Check, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import * as Icons from 'lucide-react';

interface Props {
  features: ProductFeature[];
  onChange: (features: ProductFeature[]) => void;
}

export default function ProductFeatureListEditor({ features, onChange }: Props) {
  const addFeature = () => {
    const newFeature: ProductFeature = {
      id: Math.random().toString(36).substring(2, 9),
      icon: 'CheckCircle',
      title: 'Lợi ích mới',
      description: '',
      enabled: true,
      sortOrder: features.length
    };
    onChange([...features, newFeature]);
  };

  const updateFeature = (id: string, updates: Partial<ProductFeature>) => {
    onChange(features.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const removeFeature = (id: string) => {
    onChange(features.filter(f => f.id !== id));
  };

  const moveFeature = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === features.length - 1) return;
    
    const newFeatures = [...features];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    
    const temp = newFeatures[index];
    newFeatures[index] = newFeatures[targetIdx];
    newFeatures[targetIdx] = temp;
    
    // Update sortOrder
    newFeatures.forEach((f, idx) => f.sortOrder = idx);
    onChange(newFeatures);
  };

  // Common icons for policies
  const commonIcons = ['Truck', 'ShieldCheck', 'RotateCcw', 'ThumbsUp', 'Star', 'Heart', 'Award', 'Clock', 'CreditCard', 'CheckCircle'];

  return (
    <div className="space-y-4 pt-6 border-t border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-serif italic text-lg">Điểm nổi bật / Chính sách</h3>
        <button 
          type="button" 
          onClick={addFeature}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
        >
          <Plus size={16} /> Thêm item
        </button>
      </div>

      <div className="space-y-4">
        {features.sort((a, b) => a.sortOrder - b.sortOrder).map((feature, index) => (
          <div key={feature.id} className={cn("p-4 rounded-2xl border transition-all", feature.enabled ? "border-gray-200 bg-white" : "border-gray-100 bg-gray-50 opacity-60")}>
            <div className="flex gap-4">
              <div className="flex flex-col gap-2 justify-center items-center">
                <button type="button" onClick={() => moveFeature(index, 'up')} disabled={index === 0} className="text-gray-300 hover:text-primary disabled:opacity-30"><GripVertical size={16} /></button>
                <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-accent">
                   {(() => {
                      const IconComponent = (Icons as any)[feature.icon] || Icons.CheckCircle;
                      return <IconComponent size={18} />;
                   })()}
                </div>
                <button type="button" onClick={() => moveFeature(index, 'down')} disabled={index === features.length - 1} className="text-gray-300 hover:text-primary disabled:opacity-30"><GripVertical size={16} /></button>
              </div>

              <div className="flex-grow space-y-3">
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-8">
                     <input
                        type="text"
                        value={feature.title}
                        onChange={(e) => updateFeature(feature.id, { title: e.target.value })}
                        placeholder="Tiêu đề (VD: Giao hàng miễn phí)"
                        className="w-full p-2.5 bg-gray-50 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-accent/10"
                      />
                  </div>
                  <div className="col-span-4">
                     <select 
                        value={feature.icon}
                        onChange={(e) => updateFeature(feature.id, { icon: e.target.value })}
                        className="w-full p-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-accent/10"
                      >
                        {commonIcons.map(iconName => (
                          <option key={iconName} value={iconName}>{iconName}</option>
                        ))}
                      </select>
                  </div>
                </div>
                <input
                  type="text"
                  value={feature.description || ''}
                  onChange={(e) => updateFeature(feature.id, { description: e.target.value })}
                  placeholder="Mô tả ngắn (tùy chọn)"
                  className="w-full p-2.5 bg-gray-50 border-none rounded-xl text-xs text-gray-500 focus:ring-2 focus:ring-accent/10"
                />
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button 
                  type="button" 
                  onClick={() => updateFeature(feature.id, { enabled: !feature.enabled })}
                  className={cn("w-8 h-8 rounded-lg flex items-center justify-center transition-colors", feature.enabled ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500")}
                  title={feature.enabled ? "Đang bật" : "Đã tắt"}
                >
                  {feature.enabled ? <Check size={14} /> : <X size={14} />}
                </button>
                <button 
                  type="button" 
                  onClick={() => removeFeature(feature.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                  title="Xóa"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {features.length === 0 && (
          <div className="text-center p-8 text-gray-400 text-sm italic border-2 border-dashed border-gray-200 rounded-2xl">
            Chưa có điểm nổi bật nào. Nhấn "Thêm item" để tạo mới.
          </div>
        )}
      </div>
    </div>
  );
}
