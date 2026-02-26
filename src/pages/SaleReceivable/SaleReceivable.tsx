// Home.tsx
import { useNavigate } from "react-router-dom";
import { useSaleReceivable } from "./hooks/useSaleReceivable";
import { SaleReceivableModel } from "./models/models";
import TransactionsReceivable from "./components/TransactionsReceivable";

function SaleReceivable() {
  const navigate = useNavigate(); // Inicializar

  // ... tu lógica useTransactions (loading, error, etc.)

  const { saleReceivable, loading, error, refreshTransactions } =
    useSaleReceivable();

  console.log("transaction here", saleReceivable);

  const handleTransactionClick = (transaction: SaleReceivableModel) => {
    // Navegamos a la ruta de detalles, usando el ID de la transacción
    // Asumimos que `transaction.transactionId` es el ID principal que quieres pasar.
    navigate(`/main/sale-receivable/details/${transaction.saleReceivableId}`, {
      state: { transactionData: transaction }, // Opcional: pasar datos de resumen para una carga más rápida
    });
  };

  if (loading) return <div>Cargando transacciones...</div>;

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* 0. Estadísticas */}

      {/* <TransactionStatistics data={transactions} /> */}

      {/* 1. Barra de Búsqueda y Filtros */}

      {/* <TransactionFilters /> */}

      {/* 2. Lista de Transacciones Recientes */}

      <TransactionsReceivable
        data={saleReceivable}
        onTransactionClick={handleTransactionClick} // ¡Usamos la función de navegación!
      />
    </div>
  );
}

export default SaleReceivable;
