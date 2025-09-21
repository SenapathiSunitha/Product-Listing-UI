import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';

export default function ProductCard({ product, selectedColor }) {
  const getColorValue = (colorName) => {
    const colorMap = {
      blue: '#3B82F6',
      red: '#EF4444', 
      black: '#000000',
      yellow: '#EAB308',
      pink: '#EC4899'
    };
    return colorMap[colorName] || '#F3F4F6';
  };

  return (
    <div className="bg-white p-4 shadow group text-center">
      <div className="relative mb-4" style={{backgroundColor: selectedColor ? getColorValue(selectedColor) : '#F3F4F6', padding: '8px', borderRadius: '4px'}}>
        <img src={product.imageUrl} alt={product.name} className="w-full aspect-square object-cover" />
        {product.isHot && (
          <div className="absolute top-2 left-2 bg-hot text-white text-xs font-bold px-2 py-1">HOT</div>
        )}
      </div>
      <h3 className="font-bold text-secondary truncate">{product.name}</h3>
      <div className="flex justify-center my-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} className={`w-4 h-4 ${i < Math.round(product.ratingValue) ? 'text-yellow-400' : 'text-gray-300'}`} />
        ))}
      </div>
      <div className="flex justify-center items-center gap-2">
        <p className="font-bold text-primary">${product.discountPrice.toFixed(2)}</p>
        <p className="text-sm text-neutral line-through">${product.price.toFixed(2)}</p>
        {product.discountPercent > 0 && (
          <p className="text-sm font-bold text-hot">{product.discountPercent}% Off</p>
        )}
      </div>
    </div>
  );
}