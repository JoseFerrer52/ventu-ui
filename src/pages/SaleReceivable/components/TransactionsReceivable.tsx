import React, { useMemo} from "react";
import { useSearchParams } from "react-router-dom";
import { SaleReceivableModel } from "../models/models";
import ReceivableRow from "./ReceivableRow";
import Pagination from "../../../shared/components/Pagination";

interface RecentTransactionsProps {
  data: SaleReceivableModel[];
  onTransactionClick: (receivable: SaleReceivableModel) => void;
}

const TransactionsReceivable: React.FC<RecentTransactionsProps> = ({
  data,
  onTransactionClick,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const itemsPerPage = 5;
  const receivables: SaleReceivableModel[] = useMemo(() => {
    let combined = [...data];

    combined.sort(
      (a, b) =>
        new Date(b.saleReceivableDate).getTime() -
        new Date(a.saleReceivableDate).getTime(),
    );
    return combined;
  }, [data]);

  const onPageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
  };

  const totalTransactions = receivables.length;

  const currentTransactions = receivables.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const totalPages = Math.ceil(totalTransactions / itemsPerPage);

  if (receivables.length === 0) {
    return (
      <div className="p-6 bg-white shadow rounded-lg mx-auto text-center text-gray-500">
        <h2 className="text-xl font-semibold">Ventas por Cobrar</h2>
        <p className="mt-4">
          No hay ventas por cobrar pendientes en este momento.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow rounded-lg p-6 mx-auto">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          Ventas por Cobrar
        </h2>
        <button className="text-sm text-gray-500 hover:text-gray-700">
          Sort by: Date ↓
        </button>
      </div>
      <div className="divide-y divide-gray-100">
        {currentTransactions.map((tx) => (
          <ReceivableRow
            key={tx.saleReceivableId}
            receivable={tx}
            onRowClick={onTransactionClick}
          />
        ))}
      </div>
      {totalTransactions > itemsPerPage && (
        <div className="flex justify-between items-center pt-4 mt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Showing {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, totalTransactions)} of{" "}
            {totalTransactions} receivables
          </p>
          <div className="flex items-center space-x-1">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsReceivable;
