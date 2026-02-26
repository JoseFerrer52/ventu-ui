export type TransactionType = "Income" | "Expense";
export type SortField = "date" | "amount" | "description" | "type";
export type SortOrder = "asc" | "desc";

export interface Income {
  typetransactionId: number;
  typeTransaction: string;
  typeIncomeId: number;
  typeIncome: string;
  incomeId: number;
  transactionId: number;
  date: string;
  description: string;
  amount: number;
  incomeType: string;
  invoiceId: string; // Añadido para simular 'INV-2024-001'
}

export interface Expense {
  expensesId: number;
  typeTransactionId: number;
  typeTransaction: string;
  typeExpenses: string;
  date: string;
  description: string;
  amount: number;
  expenseId: string; // Añadido para simular 'EXP-2024-056'
}

export interface Transaction {
  income: Income[];
  expense: Expense[];
}

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

export interface CombinedTransaction {
  id: number | string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  subtype: string;
  referenceId: string;
  incomeId?: number;
  expensesId?: number;
  transactionId: number;
  typetransactionId: number;
  typeIncomeId?: number;
}

export interface FullTransactionDetails {
  typetransactionId: number;
  incomeId?: number;
  incomeType?: string;
  typeIncomeId?: number;
  typeIncome?: string;
  customerName?: string;
  customerPhone?: string;
  alias?: string;
  itemQuantity?: number;
  productImage?: string;
  productName?: string;
  productDescription?: string;
  saleType?: string;
  transactionId?: number;
  saleTypeId?: number;
  date: string;
  description: string;
  additionalNote?: string;
  amount: number;
  expenseId?: number;
  typeExpenses?: string;
}
