import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CombinedTransaction, Transaction, SortConfig } from "../models/models";
import TransactionRow from "./TransactionRow";
import { useTransactionsLogic } from "../hooks/useTransactionsLogic";
import Pagination from "../../../shared/components/Pagination";
import SortControls from "./SortControls";

interface RecentTransactionsProps {
  data: Transaction;
  onTransactionClick: (transaction: CombinedTransaction) => void;
}

const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  data,
  onTransactionClick,
}) => {
  const itemsPerPage = 5;
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  // console.log("recenTransaction",data);

  const onPageChange = (page: number) => {
    // Actualizamos la URL
    setSearchParams({ page: page.toString() });
  };

  const { sortedTransactions, sortConfig, setSortConfig } =
    useTransactionsLogic(data);

  const totalTransactions = sortedTransactions.length;
  const totalPages = Math.ceil(totalTransactions / itemsPerPage);
  const currentTransactions = sortedTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="bg-white shadow rounded-lg p-6 mx-auto">
      <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800">
          Recent Transactions
        </h2>
        <div className="flex gap-4">
          <SortControls
            current={sortConfig}
            onSortChange={(field) => {
              const order =
                sortConfig.field === field && sortConfig.order === "desc"
                  ? "asc"
                  : "desc";
              setSortConfig({ field, order });
            }}
          />
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {currentTransactions.map((tx) => (
          <TransactionRow
            key={tx.type + tx.id}
            transaction={tx}
            onTransactionClick={onTransactionClick}
          />
        ))}
      </div>
      <div className="flex justify-center items-center pt-4 mt-4 border-t border-gray-200">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
      <div className="w-full flex justify-center items-center lg:justify-end lg:items-end">
        <p className="text-xs text-gray-500">
          Showing 1-{Math.min(itemsPerPage, totalTransactions)} of{" "}
          {totalTransactions} transactions
        </p>
      </div>
    </div>
  );
};

export default RecentTransactions;
