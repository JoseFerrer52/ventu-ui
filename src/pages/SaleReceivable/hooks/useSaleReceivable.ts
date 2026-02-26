import React, { useEffect, useState, useCallback } from "react";
import HttpHandler from "../../../helpers/httpHandler";
import { SaleReceivableModel } from "../models/models";

export const useSaleReceivable = () => {
  const [saleReceivable, setSaleReceivable] = useState<SaleReceivableModel>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback( async () => {
    setLoading(true);
    setError(null);

    const endponid =
      "http://localhost:3000/api/sale-receivable/get-all-sale-receivable";
    const options = {
      method: "POST" as const,
      headers: {
        "Content-Type": "application/json",
        
      },
      body: {
        userId: localStorage.getItem("user_id"),
        userBusinessId: localStorage.getItem("business_id"),
      },
      credentials: 'include' as const 
      
    };

    try {
      const response = await HttpHandler.post(endponid, options);
      
      if (response.error) {
        throw new Error(
          typeof response.error === "string"
            ? response.error
            : "Error al cargar las transacciones"
        );
      }
      setSaleReceivable(response.data.object || []);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  },[]);

  

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    saleReceivable,
    loading,
    error,
    fetchTransactions,
    refreshTransactions: fetchTransactions,
  };
};
