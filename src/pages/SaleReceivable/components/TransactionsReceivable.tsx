// TransactionsReceivable.tsx (CORREGIDO)
import React, { useMemo, useState } from "react";
// 🛑 Importar solo el modelo de la venta
import { SaleReceivableModel } from "../models/models"; 
import ReceivableRow from "./ReceivableRow";

// 1. 🔑 Interfaz de Props Corregida: 'data' es ahora el array directamente
interface RecentTransactionsProps {
  // data es el array de ventas por cobrar (SaleReceivableModel[])
  data: SaleReceivableModel[]; 
  onTransactionClick: (receivable: SaleReceivableModel) => void;
}


const TransactionsReceivable: React.FC<RecentTransactionsProps> = ({ data, onTransactionClick }) => {
  console.log("TransactionsReceivable - Data (Array):", data);
  

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; 

  // 2. 🔑 Lógica de useMemo Corregida: Usar 'data' directamente
  const receivables: SaleReceivableModel[] = useMemo(() => {
    
    // 🛑 Usamos 'data' (el array) directamente. No usamos '.sales'.
    let combined = [...data]; 
    
    console.log("log aqui", combined);
    
    // 3. 🔑 Manejo del Tipo de Dato: Convertir debtAmount a number antes de ordenar
    combined.sort(
      (a, b) => new Date(b.saleReceivableDate).getTime() - new Date(a.saleReceivableDate).getTime()
    );
    return combined;
  }, [data]); // Dependencia: el array 'data'

  // 4. 🔑 Lógica de Paginación Corregida: totalTransactions es la longitud del array
  // Si no tienes el total real del servidor, usa la longitud del array cargado.
  const totalTransactions = receivables.length; 
  
  const currentTransactions = receivables.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(totalTransactions / itemsPerPage);
  // Ajuste de la simulación de paginación para reflejar el total real
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  
  const handlePageChange = (page: number) => {
      if (page >= 1 && page <= totalPages) {
          setCurrentPage(page);
      }
  };


  // Manejo de lista vacía
  if (receivables.length === 0) {
      return (
          <div className="p-6 bg-white shadow rounded-lg mx-auto text-center text-gray-500">
              <h2 className="text-xl font-semibold">Ventas por Cobrar</h2>
              <p className="mt-4">No hay ventas por cobrar pendientes en este momento.</p>
          </div>
      );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6 mx-auto">
      {/* Encabezado */}
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          Ventas por Cobrar
        </h2>
        <button className="text-sm text-gray-500 hover:text-gray-700">
          Sort by: Date ↓
        </button>
      </div>

      {/* Lista de Transacciones */}
      <div className="divide-y divide-gray-100">
        {currentTransactions.map((tx) => (
          <ReceivableRow 
            key={tx.saleReceivableId} 
            receivable={tx} 
            onRowClick={onTransactionClick} 
          />
        ))}
      </div>

      {/* Pie de página y Paginación */}
      {totalTransactions > itemsPerPage && (
          <div className="flex justify-between items-center pt-4 mt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                  Showing {(currentPage - 1) * itemsPerPage + 1}-
                  {Math.min(currentPage * itemsPerPage, totalTransactions)} of{" "}
                  {totalTransactions} receivables
              </p>

              {/* Controles de Paginación */}
              <div className="flex items-center space-x-1">
                  <button 
                      className="p-2 text-gray-400 hover:text-gray-600"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                  >
                      &lt;
                  </button>
                  {pageNumbers.map((page) => (
                      <button
                          key={page}
                          className={`px-3 py-1 text-sm rounded-md transition duration-150 ${
                              page === currentPage
                                  ? "bg-blue-600 text-white font-bold"
                                  : "text-gray-600 hover:bg-gray-100"
                          }`}
                          onClick={() => handlePageChange(page)}
                      >
                          {page}
                      </button>
                  ))}
                  <button 
                      className="p-2 text-gray-400 hover:text-gray-600"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                  >
                      &gt;
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default TransactionsReceivable;