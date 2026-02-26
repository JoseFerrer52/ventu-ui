import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { CombinedTransaction, FullTransactionDetails } from "../models/models";
import { useTransactionDetails } from "../hooks/useTransationDetails";
import DetailsPageSale from "./DetailsPageSale";
import DetailsPageExpenses from "./DetailsPageExpenses";
import DetailsPageOtherIncome from "./DetailsPageOtherIncome";

interface LocationState {
  transactionData?: CombinedTransaction;
}

const TransactionDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { transactionId } = useParams<{ transactionId: string }>();
  const location = useLocation();
  const dataFromLocation = (location.state as LocationState)?.transactionData;

  if (!transactionId) {
    return <div className="p-8">ID de transacción no encontrado.</div>;
  }

  const apiParams = {
    idAsNumber: Number(transactionId),
    initialData: dataFromLocation,
  };

  const { details, loading, error } = useTransactionDetails(apiParams);

  if (loading) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <p className="text-center py-8">Cargando detalles de la operación...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <p className="text-red-500 text-center py-8">Error: {error}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Volver
        </button>
      </div>
    );
  }
  if (!details) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <p>No se encontraron detalles para esta transacción.</p>
      </div>
    );
  }

  const commonProps = {
    transactionId: transactionId,
    details: details,
    onBack: () => navigate(-1),
  };

  if (details.typetransactionId === 2) {
    return <DetailsPageExpenses {...commonProps} />;
  }

  if (details.typetransactionId === 1 && details.typeIncomeId === 2) {
    return <DetailsPageOtherIncome {...commonProps} />;
  }

  if (details.typetransactionId === 1 && details.typeIncomeId === 1) {
    return <DetailsPageSale {...commonProps} />;
  }
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <p>Tipo de transacción desconocido.</p>
    </div>
  );
};

export default TransactionDetailsPage;