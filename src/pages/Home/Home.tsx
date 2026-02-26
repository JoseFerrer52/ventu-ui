// Home.tsx
import { useNavigate } from "react-router-dom";
import { useTransactions } from "./hooks/useTransactions";
import RecentTransactions from "./components/RecentTransactions";
import TransactionStatistics from "./components/TransactionStatistics";
import { CombinedTransaction, Transaction } from "./models/models";

function Home() {
  const navigate = useNavigate(); // Inicializar

  // ... tu lógica useTransactions (loading, error, etc.)

  const { transactions, loading, error, refreshTransactions } =
    useTransactions();

  // console.log("transaction here", transactions);

  const handleTransactionClick = (transaction: CombinedTransaction) => {
    // Navegamos a la ruta de detalles, usando el ID de la transacción
    // Asumimos que `transaction.transactionId` es el ID principal que quieres pasar.
    navigate(`/main/home/details/${transaction.transactionId}`, {
      state: { transactionData: transaction }, // Opcional: pasar datos de resumen para una carga más rápida
    });
  };

  if (loading) return <div>Cargando transacciones...</div>;

  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* 0. Estadísticas */}

      <TransactionStatistics data={transactions} />

      {/* 2. Lista de Transacciones Recientes */}

      <RecentTransactions
        data={transactions}
        onTransactionClick={handleTransactionClick} // ¡Usamos la función de navegación!
      />
    </div>
  );
}

export default Home;
