import React from 'react';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-6 rounded-lg flex items-center justify-center" style={{backgroundColor: '#40BFFF'}}>
            <div className="w-3 h-3 bg-white transform rotate-45 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#40BFFF'}}></div>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-secondary">E-Comm</h1>
        </div>
        <nav className="hidden lg:flex items-center text-sm font-bold text-neutral">
          <a href="#" className="text-secondary mr-16">HOME</a>
          <a href="#" className="hover:text-secondary mr-16">BAGS</a>
          <a href="#" className="hover:text-secondary mr-16">SNEAKERS</a>
          <a href="#" className="hover:text-secondary mr-16">BELT</a>
          <a href="#" className="hover:text-secondary">CONTACT</a>
        </nav>
        <div className="flex items-center gap-2 text-sm">
          <ShoppingCartIcon className="w-5 h-5 text-black" />
          <span style={{color: '#262626'}}>Items</span>
          <span className="text-neutral">$0.00</span>
        </div>
      </div>
    </header>
  );
}