import { useEffect, useState, useCallback } from "react";
import HttpHandler from "../../../helpers/httpHandler";
import { Transaction } from "../models/models";

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction>({
    income: [],
    expense: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);

    const endponid =
      "http://localhost:3000/api/transaction/get-all-transaction";
    const options = {
      method: "POST" as const,
      headers: {
        "Content-Type": "application/json",
      },
      body: {
        userId: localStorage.getItem("user_id"),
        userBusinessId: localStorage.getItem("business_id"),
      },
      credentials: "include" as const,
    };

    try {
      const response = await HttpHandler.post(endponid, options);

      if (response.error) {
        console.log("Error al obtener transacciones:", response.error);
        throw new Error(
          typeof response.error === "string"
            ? response.error
            : "Error al cargar las transacciones",
        );
      }
      // console.log("Transacciones obtenidas:", response.data.object);
      setTransactions(response.data.object || []);
      console.log("useTransaction:", response.data.object);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    refreshTransactions: fetchTransactions,
  };
};
