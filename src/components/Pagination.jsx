import React from 'react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex justify-center my-8 p-4" style={{background: '#F7F7F9'}}>
      <ul className="flex items-center gap-2">
        {pages.map(page => (
          <li key={page}>
            <button
              onClick={() => onPageChange(page)}
              className={`px-4 py-2 rounded font-bold text-sm ${currentPage === page ? 'bg-primary text-white' : 'text-neutral hover:bg-gray-100'}`}
            >
              {page}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}