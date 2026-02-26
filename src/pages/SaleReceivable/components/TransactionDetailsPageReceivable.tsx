// TransactionDetailsPage.tsx (CORREGIDO)
import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { SaleReceivableDetails,SaleReceivableModel } from "../models/models";
import HttpHandler from "../../../helpers/httpHandler";
import DetailsPageSaleReceivable from "./DetailsPageSaleReceivable";
// Interfaz para el objeto que obtuvimos del listado
interface LocationState {
transactionData?: SaleReceivableModel;
}

const TransactionDetailsPageReceivable: React.FC = () => {
 const navigate = useNavigate();
 const { saleReceivableId } = useParams<{ saleReceivableId: string }>(); 
 const location = useLocation();

 const transactionData = (location.state as LocationState)?.transactionData;

 console.log("transaction aqui", transactionData);
 

 // Ajusta el estado inicial a null (correcto)Z
 const [details, setDetails] = useState<SaleReceivableDetails | null>(null); 
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState<string | null>(null);

 if (!saleReceivableId) {
 return <div className="p-8">ID de transacción no encontrado.</div>;
 }

 const idAsNumber = Number(saleReceivableId);

 const fetchDetails = useCallback(
 async (initialData: SaleReceivableModel | undefined) => {
 setLoading(true);
 setError(null);
 // La lógica de la petición se mantiene igual...
 if (!initialData) {
 setError("Faltan datos iniciales...");
 setLoading(false);
 return;
 }

       const endponid = "http://localhost:3000/api/sale-receivable/get-sale-receivable";

      const body = {
        userId: localStorage.getItem("user_id"),
        userBusinessId: localStorage.getItem("business_id"),
        saleReceivableId: initialData.saleReceivableId,

      };

      const options = {
        method: "POST" as const,
        headers: { "Content-Type": "application/json" },
        body: body,
        credentials: "include" as const,
      };

try {
const response = await HttpHandler.post(endponid, options);
console.log("response", response);

if (response.error) throw new Error("Error al cargar detalles");

// Asegúrate de manejar el array que devuelve el backend
setDetails(response.data.object[0] as SaleReceivableDetails); // ⬅️ Tipado y extracción del primer elemento
 } catch (error) {
 setError(error instanceof Error ? error.message : "Error desconocido");
} finally {
 setLoading(false);
 }
},
 [idAsNumber]
 );

 useEffect(() => {
 fetchDetails(transactionData);
}, [fetchDetails, transactionData]);


  // 1. Manejo de estados de Carga y Error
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
 <button onClick={() => navigate('/main/home')} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Volver</button>
</div>
 );
 }
  
  // 2. Comprobación Final de Datos (Después de la carga)
  // Si loading es false, y details sigue siendo null, algo falló (ej: no se encontró el registro)
  if (!details) {
    return <div className="p-8 bg-gray-50 min-h-screen"><p>No se encontraron detalles para esta transacción.</p></div>
  }
  
  // 3. Renderizado Condicional Final (¡Ahora details está garantizado!)
  // Si llegamos aquí, 'details' es de tipo FullTransactionDetails.
  
  // Prepara los props comunes (navegación y datos)
  const commonProps = {
    saleReceivableId: saleReceivableId,
    details: details, // Pasamos el objeto de detalles completo
    onBack: () => navigate('/main/home'),
  };


  // A. Egreso: typetransactionId = 2

return <DetailsPageSaleReceivable {...commonProps} />;
 

};

export default TransactionDetailsPageReceivable;