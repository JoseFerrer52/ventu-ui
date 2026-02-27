import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { SaleReceivableDetails, SaleReceivableModel } from "../models/models";
import HttpHandler from "../../../helpers/httpHandler";
import { useDetailSaleReceivable } from "../hooks/useDetailSaleReceivable";
import DetailsPageSaleReceivable from "./DetailsPageSaleReceivable";

interface LocationState {
  transactionData?: SaleReceivableModel;
}

const TransactionDetailsPageReceivable: React.FC = () => {
  const navigate = useNavigate();
  const { saleReceivableId } = useParams<{ saleReceivableId: string }>();
  const location = useLocation();

  const dataFromLocation = (location.state as LocationState)?.transactionData;

  if (!saleReceivableId) {
    return <div className="p-8">ID de transacción no encontrado.</div>;
  }

  const apiParams = {
    initialData: dataFromLocation,
    idAsNumber: Number(saleReceivableId),
  };

  const { details, loading, error } = useDetailSaleReceivable(apiParams);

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
          onClick={() => navigate("/main/home")}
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
    saleReceivableId: saleReceivableId,
    details: details,
    onBack: () => navigate(-1),
  };

  return <DetailsPageSaleReceivable {...commonProps} />;
};

export default TransactionDetailsPageReceivable;
