import React from "react";
import { SaleReceivableDetails } from "../models/models";

interface DetailsProps {
  saleReceivableId: string;
  details: SaleReceivableDetails; // Objeto con datos de venta
  onBack: () => void;
}

const DetailsPageSaleReceivable: React.FC<DetailsProps> = ({ details, onBack }) => {
  // 1. Desestructuración de datos específicos de VENTA
  const {
  saleReceivableId,
  transactionId,
  customerName,
  customerPhone,
  customerEmail,
  customerAddress,
  alias,
  itemQuantity,
  productImage,
  productName,
  productDescription,
  saleType,
  saleTypeId,
  status,
  date,
  description,
  additionalNote,
  amount
  } = details;

  // Formateo para moneda y fecha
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
    <div className="p-6 bg-white shadow-xl rounded-xl max-w-4xl mx-auto my-8">
      {/* Encabezado y Botón de Volver */}
      <div className="flex justify-between items-start border-b pb-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-800 transition font-medium text-sm"
        >
          <span className="mr-1 text-lg">⬅️</span> Volver a Transacciones
        </button>
        <div className="text-right">
          <h1 className="text-3xl font-bold text-gray-800">Detalle de Venta</h1>
          <p className="text-sm text-gray-500">
            Referencia: INV-{details.saleReceivableId || "N/A"}
          </p>
        </div>
      </div>

      {/* Resumen Principal de la Venta */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="col-span-1 md:col-span-2">
          <p className="text-sm font-medium text-gray-600">Descripción</p>
          <p className="text-xl font-semibold text-gray-800">{description}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-600">Monto Total</p>
          <p className="text-3xl font-extrabold text-green-600">
            {formattedAmount}
          </p>
        </div>
      </div>

      {/* Información de la Transacción */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b pb-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Tipo de Ingreso</p>
          <p className="font-medium">
            {details.saleType} ({saleType})
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Fecha de Registro</p>
          <p className="font-medium">{formattedDate}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">ID de Transacción</p>
          <p className="font-medium">{details.transactionId}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Estado</p>
          <p className="font-medium">{details.status}</p>
        </div>
      </div>

      {/* 2. Información del Cliente y Producto (Detalles) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Panel del Cliente */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold mb-3 border-b pb-2 text-blue-600">
            Información del Cliente
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Nombre Completo</p>
              <p className="font-medium">{customerName}</p>
              <p className="text-sm text-gray-500">Alias</p>
              <p className="font-medium">{alias || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Teléfono</p>
              <p className="font-medium">{customerPhone || "N/A"}</p>
            </div>
          </div>
        </div>

        {/* Panel del Producto/Servicio */}
        <div className="p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold mb-3 border-b pb-2 text-blue-600">
            Producto / Servicio
          </h3>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Nombre</p>
              <p className="font-medium">{productName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Descripción</p>
              <p className="font-medium">
                {productDescription || "S/N"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Cantidad de items</p>
              <p className="font-medium">{itemQuantity}</p>
            </div>
            {/* Aquí podrías agregar productImage si fuera una imagen */}
          </div>
        </div>
      </div>

      {/* Pie de página (Opcional) */}
      <div className="mt-8 pt-4 border-t text-center">
        <p className="text-xs text-gray-400">
          Datos registrados vía sistema el {formattedDate}.
        </p>
      </div>
    </div>
  );
};

export default DetailsPageSaleReceivable;
