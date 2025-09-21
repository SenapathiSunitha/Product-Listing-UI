import React, { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import productsData from "./data/products";
import Toolbar from "./components/Toolbar";
import Pagination from "./components/Pagination";

const MAX_PRICE = 600;

export default function App() {
  const [filters, setFilters] = useState({
    brand: null,
    price: { min: 0, max: MAX_PRICE },
    color: null,
  });
  const [sort, setSort] = useState("name_asc");
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("grid");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const brands = useMemo(() => {
    const brandCounts = productsData.reduce((acc, p) => {
      acc[p.brand] = (acc[p.brand] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(brandCounts).map(([name, count]) => ({ name, count }));
  }, []);
  
  const handleClearFilters = () => {
    setFilters({ brand: null, price: { min: 0, max: MAX_PRICE }, color: null });
  };

  const filteredProducts = useMemo(() => {
    let products = productsData.filter(p => {
      const brandMatch = !filters.brand || p.brand === filters.brand;
      const priceMatch = p.discountPrice >= filters.price.min && p.discountPrice <= filters.price.max;
      return brandMatch && priceMatch;
    });

    const [key, dir] = sort.split('_');
    products.sort((a, b) => {
      if (key === 'price') return dir === 'asc' ? a.discountPrice - b.discountPrice : b.discountPrice - a.discountPrice;
      if (key === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      return 0;
    });

    return products;
  }, [filters, sort]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4">
        {/* Mobile Filter Button */}
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden mb-4 px-4 py-2 text-white font-medium" 
          style={{backgroundColor: '#40BFFF'}}
        >
          Filters
        </button>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setIsSidebarOpen(false)}>
            <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-lg transform transition-transform" onClick={(e) => e.stopPropagation()}>
              <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-lg font-bold">Filters</h2>
                <button onClick={() => setIsSidebarOpen(false)} className="text-gray-500 hover:text-gray-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-4 overflow-y-auto h-full">
                <Sidebar
                  brands={brands}
                  filters={filters}
                  setFilters={setFilters}
                  onClearFilters={handleClearFilters}
                  maxPrice={MAX_PRICE}
                  onClose={() => setIsSidebarOpen(false)}
                />
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-24 h-fit">
            <Sidebar
              brands={brands}
              filters={filters}
              setFilters={setFilters}
              onClearFilters={handleClearFilters}
              maxPrice={MAX_PRICE}
            />
          </aside>

          <main className="col-span-1 lg:col-span-3">
            {/* Banner */}
            <div className="my-4 sm:my-8">
                <div className="h-48 sm:h-64 lg:h-80 flex items-center p-4 sm:p-8 lg:p-12 relative overflow-hidden" style={{background: '#40BFFF'}}>
                    <div className="max-w-xs sm:max-w-sm z-10">
                        <h1 className="text-xl sm:text-2xl lg:text-4xl font-bold text-white">Adidas Men Running Sneakers</h1>
                        <p className="mt-2 text-sm sm:text-base text-white/80">Performance and design. Taken right to the edge.</p>
                        <button className="mt-4 font-bold text-white border-b-2 border-white text-sm sm:text-base">SHOP NOW</button>
                    </div>
                    <img 
                        src="./shoe.png.png" 
                        alt="Adidas Running Shoe" 
                        className="absolute right-2 sm:right-8 top-1/2 transform -translate-y-1/2 w-32 h-16 sm:w-64 sm:h-32 lg:w-96 lg:h-48"
                        style={{
                            transform: 'translateY(-50%) rotate(-15deg) scaleX(-1)'
                        }}
                    />
                </div>
            </div>
            <Toolbar
              itemCount={filteredProducts.length}
              sort={sort}
              setSort={setSort}
              itemsPerPage={itemsPerPage}
              setItemsPerPage={setItemsPerPage}
              view={view}
              setView={setView}
            />
            <ProductGrid products={paginatedProducts} view={view} selectedColor={filters.color} onClearFilters={handleClearFilters} />
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}