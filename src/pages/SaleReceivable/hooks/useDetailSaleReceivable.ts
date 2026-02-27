import { useEffect, useState, useCallback } from "react";
import { SaleReceivableDetails, SaleReceivableModel } from "../models/models";
import HttpHandler from "../../../helpers/httpHandler";

type ErrorType = string | null;
type seleDetailsReceivableReturn = SaleReceivableDetails | null;

interface useDetailsReceivableProps {
  initialData?: SaleReceivableModel;
  idAsNumber: number;
}

export const useDetailSaleReceivable = ({
  initialData,
  idAsNumber,
}: useDetailsReceivableProps) => {
  const [details, setDetails] = useState<seleDetailsReceivableReturn>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      if (!initialData) {
        setError("Faltan datos iniciales...");
        setLoading(false);
        return;
      }

      const endponid =
        "http://localhost:3000/api/sale-receivable/get-sale-receivable";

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
        setDetails(response.data.object[0] as SaleReceivableDetails);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { details, loading, error };
};
