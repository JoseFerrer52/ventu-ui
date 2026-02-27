import { useEffect, useState } from "react";
import { CombinedTransaction, FullTransactionDetails } from "../models/models";
import HttpHandler from "../../../helpers/httpHandler";

type ErrorType = string | null;
type FullTransactionDetailsReturn = FullTransactionDetails | null;

interface useTransactionDetailsProps {
  idAsNumber: number | null;
  initialData?: CombinedTransaction;
}

export const useTransactionDetails = ({
  idAsNumber,
  initialData,
}: useTransactionDetailsProps) => {
  const [details, setDetails] = useState<FullTransactionDetailsReturn>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ErrorType>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      if (!initialData) {
        setError("Faltan datos iniciales...");
        setLoading(false);
        return;
      }

      const endponid = "http://localhost:3000/api/transaction/get-transaction";
      const body = {
        userId: localStorage.getItem("user_id"),
        userBusinessId: localStorage.getItem("business_id"),
        transactionId: idAsNumber,
        typetransactionId: initialData.typetransactionId,
        ...(initialData.type === "Income" && {
          typeIncomeId: initialData.typeIncomeId,
        }),
      };

      const options = {
        method: "POST" as const,
        headers: { "Content-Type": "application/json" },
        body: body,
        credentials: "include" as const,
      };

      try {
        const response = await HttpHandler.post(endponid, options);
        // console.log("response", response);

        if (response.error) throw new Error("Error al cargar detalles");

        setDetails(response.data.object[0] as FullTransactionDetails);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, []);

  return { details, loading, error };
};
