import React from "react";
import { FullTransactionDetails } from "../models/models";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

interface DetailsProps {
  transactionId: string;
  details: FullTransactionDetails;
  onBack: () => void;
}

const DetailsPageExpenses: React.FC<DetailsProps> = ({ details, onBack }) => {
  const {
    date,
    description,
    amount,
    additionalNote,
    typeExpenses,
    expenseId,
    typetransactionId,
    transactionId,
  } = details;
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

  const formattedDate = new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-6 bg-white shadow-xl rounded-xl max-w-3xl mx-auto my-8">
      <div className="flex justify-between items-start border-b pb-4 mb-6 ">
        <button
          onClick={onBack}
          className="flex items-center justify-center text-gray-800 font-semibold hover:text-gray-600 transition text-sm w-30 border-gray-500 rounded-lg border-2 py-2 px-2 sm:text-lg cursor-pointer"
        >
          <MdOutlineKeyboardArrowLeft className="text-lg sm:text-2xl" />
          Volver
        </button>
        <div className="text-right">
          <h1 className="text:lg sm:text-3xl font-bold text-gray-800">
            Detalle de Egreso
          </h1>
          <p className="text-sm text-gray-500">
            Referencia: EXP-{expenseId || "N/A"}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-4 bg-red-50 rounded-lg border border-red-200">
        <div className="col-span-1 md:col-span-2">
          <p className="text-sm font-medium text-gray-600">
            Concepto del Gasto
          </p>
          <p className="text-xl font-semibold text-gray-800">{description}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-600">Monto Pagado</p>
          <p className="text-3xl font-extrabold text-red-600">
            -{formattedAmount}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 border-b pb-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Clasificación de Gasto</p>
          <p className="font-medium">{typeExpenses || "Sin Categoría"}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Fecha de Pago</p>
          <p className="font-medium">{formattedDate}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">ID de Transacción</p>
          <p className="font-medium">{expenseId}</p>
        </div>
      </div>
      <div className="p-4 border rounded-lg bg-gray-50">
        <h3 className="text-lg font-semibold mb-3 border-b pb-2 text-gray-700">
          Notas y Observaciones
        </h3>
        {additionalNote ? (
          <p className="text-gray-700 whitespace-pre-wrap">{additionalNote}</p>
        ) : (
          <p className="text-gray-500 italic">
            No se registraron notas adicionales para este egreso.
          </p>
        )}
      </div>
      <div className="mt-8 pt-4 border-t text-center">
        <p className="text-xs text-gray-400">
          Este registro pertenece al Tipo de Transacción: **{typetransactionId}
          ** (Egresos).
        </p>
      </div>
    </div>
  );
};

export default DetailsPageExpenses;
