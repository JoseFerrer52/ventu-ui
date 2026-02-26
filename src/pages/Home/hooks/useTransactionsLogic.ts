import { useMemo, useState } from "react";
import {
  CombinedTransaction,
  Transaction,
  SortConfig,
  Expense,
  Income,
} from "../models/models";

interface PropsTransactionRow {
  sortedTransactions: CombinedTransaction[];
  sortConfig: SortConfig;
  setSortConfig: React.Dispatch<React.SetStateAction<SortConfig>>;
}

export const useTransactionsLogic = (
  data: Transaction,
): PropsTransactionRow => {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "date",
    order: "desc",
  });
  //const [currentPage, setCurrentPage] = useState(1);

  const sortedTransactions = useMemo(() => {
    const incomes = data.income.map((item: Income) => ({
      id: item.incomeId,
      incomeId: item.incomeId,
      date: item.date,
      description: item.description,
      amount: item.amount,
      type: "Income",
      subtype: item.typeIncome,
      referenceId: item.invoiceId,
      transactionId: item.transactionId,
      typetransactionId: item.typetransactionId,
      typeIncomeId: item.typeIncomeId,
    }));
    const expenses = data.expense.map((item: Expense) => ({
      id: item.expensesId,
      expensesId: item.expensesId,
      date: item.date,
      description: item.description,
      amount: item.amount,
      type: "Expense",
      subtype: item.typeExpenses,
      referenceId: item.expenseId,
      transactionId: item.typeTransactionId,
      typetransactionId: item.typeTransactionId,
    }));
    let combined = [...incomes, ...expenses];

    return combined.sort((a, b) => {
      const { field, order } = sortConfig;
      let valA = a[field];
      let valB = b[field];

      if (field === "date") {
        valA = new Date(a.date).getTime();
        valB = new Date(b.date).getTime();
      }

      if (valA < valB) return order === "asc" ? -1 : 1;
      if (valA > valB) return order === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  return {
    sortedTransactions: sortedTransactions as CombinedTransaction[],
    sortConfig,
    setSortConfig,
    // currentPage,
    // setCurrentPage
  };
};
