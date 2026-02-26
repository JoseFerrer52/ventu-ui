import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <nav className="flex flex-col items-center mt-8" aria-label="Paginación" data-testid="pagination">
      <div className="flex items-center gap-4">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-full hover:bg-gray-100 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Página anterior"
          data-testid="pagination-prev"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="flex items-center gap-2" data-testid="pagination-pages">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => onPageChange(i + 1)}
              className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                currentPage === i + 1 ? 'bg-blue-500 w-3' : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Ir a página ${i + 1}`}
              aria-current={currentPage === i + 1 ? "page" : undefined}
              data-testid={`pagination-page-${i + 1}`}
            />
          ))}
        </div>
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Página siguiente"
          data-testid="pagination-next"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      
      <span className="text-sm text-gray-500 mt-2" data-testid="pagination-info">
        Página {currentPage} de {totalPages}
      </span>
    </nav>
  );
};

export default Pagination;