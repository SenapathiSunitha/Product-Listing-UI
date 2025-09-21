import React from 'react';

const FilterSection = ({ title, children }) => (
  <div className="py-4 px-4 mb-4" style={{backgroundColor: '#F6F7F8'}}>
    <h3 className="font-bold text-secondary mb-4">{title}</h3>
    {children}
  </div>
);

export default function Sidebar({ brands, filters, setFilters, maxPrice }) {
  const handleBrandChange = (brandName) => {
    setFilters(prev => ({ ...prev, brand: prev.brand === brandName ? null : brandName }));
  };

  const colors = [
    { name: 'blue', class: 'bg-blue-500' },
    { name: 'red', class: 'bg-red-500' },
    { name: 'black', class: 'bg-black' },
    { name: 'yellow', class: 'bg-yellow-400' },
    { name: 'pink', class: 'bg-pink-400' }
  ];

  return (
    <aside className="bg-white p-6 shadow">
      {/* Hot Deals */}
      <FilterSection title="HOT DEALS">
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Nike</span>
            <span className="text-xs" style={{color: '#22262A'}}>2</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Airmax</span>
            <span className="text-xs" style={{color: '#22262A'}}>48</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Nike</span>
            <span className="text-xs" style={{color: '#22262A'}}>14</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Adidas</span>
            <span className="text-xs" style={{color: '#22262A'}}>15</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Vans</span>
            <span className="text-xs" style={{color: '#22262A'}}>23</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>All Stars</span>
            <span className="text-xs" style={{color: '#22262A'}}>1</span>
          </li>
          <li className="flex justify-between items-center cursor-pointer hover:text-secondary">
            <span style={{color: '#262626'}}>Adidas</span>
            <span className="text-xs" style={{color: '#22262A'}}>95</span>
          </li>
        </ul>
      </FilterSection>

      {/* Price Filter */}
      <FilterSection title="PRICES">
        <div>
          <label className="text-sm flex justify-between">
            <span style={{color: '#262626'}}>Ranger:</span>
            <span className="text-secondary">${filters.price.min} - ${filters.price.max}</span>
          </label>
          <input 
            type="range"
            min="0"
            max={maxPrice}
            value={filters.price.max}
            onChange={(e) => setFilters(prev => ({ ...prev, price: { ...prev.price, max: Number(e.target.value) }}))}
            className="w-full mt-2 accent-primary"
          />
        </div>
      </FilterSection>

      {/* Color */}
      <FilterSection title="COLOR">
        <div className="flex gap-2">
          {colors.map((color) => (
            <button 
              key={color.name}
              className={`w-6 h-6 rounded-full ${color.class} ${filters.color === color.name ? 'ring-2 ring-offset-2 ring-blue-500' : ''} hover:ring-2 hover:ring-offset-2 hover:ring-gray-300`}
              onClick={() => setFilters(prev => ({ ...prev, color: prev.color === color.name ? null : color.name }))}
            ></button>
          ))}
        </div>
      </FilterSection>

      {/* Brand Filters */}
      <FilterSection title="BRAND">
        <ul className="space-y-2 text-sm">
          {brands.map(({ name, count }) => (
            <li key={name} className="flex justify-between items-center">
              <button 
                onClick={() => handleBrandChange(name)} 
                className={`hover:text-secondary ${filters.brand === name ? 'text-secondary font-bold' : ''}`}
                style={{color: filters.brand === name ? '' : '#262626'}}
              >
                {name}
              </button>
              <span className="text-xs" style={{color: '#22262A'}}>{count}</span>
            </li>
          ))}
        </ul>
      </FilterSection>
      
      <button className="w-full font-bold py-2" style={{backgroundColor: '#F6F7F8', color: '#262626'}}>
        MORE
      </button>
    </aside>
  );
}