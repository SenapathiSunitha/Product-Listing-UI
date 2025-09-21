import React from 'react';
import { Squares2X2Icon, Bars3Icon } from '@heroicons/react/24/solid';

export default function Toolbar({ itemCount, sort, setSort, itemsPerPage, setItemsPerPage, view, setView }) {
  return (
    <div className="p-4 shadow mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{backgroundColor: '#F6F7F8'}}>
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm">
        <p className="text-sm text-secondary">{itemCount} Items</p>
        <span className="text-black hidden sm:inline">Sort By</span>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border rounded px-2 py-1 text-xs sm:text-sm">
          <option value="name_asc">Name</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <select value={itemsPerPage} onChange={(e) => setItemsPerPage(Number(e.target.value))} className="border rounded px-2 py-1 text-xs sm:text-sm">
          <option value={6}>Show 6</option>
          <option value={12}>Show 12</option>
          <option value={24}>Show 24</option>
        </select>
      </div>
      <div className="flex">
        <button onClick={() => setView('grid')} className={`p-1.5`} style={{backgroundColor: '#F1F3F4'}}>
          <div className="grid grid-cols-3 gap-0.5 w-5 h-5">
            {Array.from({length: 9}).map((_, i) => (
              <div key={i} className="w-1 h-1" style={{backgroundColor: '#40BFFF'}}></div>
            ))}
          </div>
        </button>
        <button onClick={() => setView('list')} className={`p-1.5`} style={{backgroundColor: '#F1F3F4'}}>
          <div className="flex flex-col gap-0.5 w-5 h-5 justify-center">
            <div className="w-full h-0.5" style={{backgroundColor: '#C1C8CE'}}></div>
            <div className="w-full h-0.5" style={{backgroundColor: '#C1C8CE'}}></div>
            <div className="w-full h-0.5" style={{backgroundColor: '#C1C8CE'}}></div>
          </div>
        </button>
      </div>
    </div>
  );
}