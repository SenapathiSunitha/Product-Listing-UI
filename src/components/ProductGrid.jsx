import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, view, selectedColor, onClearFilters }) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mb-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600 mb-6">We couldn't find any products matching your current filters. Try adjusting your search criteria.</p>
          <button 
            onClick={onClearFilters}
            className="px-6 py-2 text-white font-medium" 
            style={{backgroundColor: '#40BFFF'}}
          >
            Clear All Filters
          </button>
        </div>
      </div>
    );
  }

  if (view === 'list') {
    // Basic list view implementation
    return <div className="space-y-4">...List view not implemented...</div>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} selectedColor={selectedColor} />
      ))}
    </div>
  );
}