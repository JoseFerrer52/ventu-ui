import { CombinedTransaction } from "../models/models";

const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return new Date(dateString).toLocaleDateString("en-US", options);
};

interface TransactionRowProps {
  transaction: CombinedTransaction;
  onTransactionClick: (transaction: CombinedTransaction) => void;
}

const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  onTransactionClick,
}) => {
  // console.log("desde row", transaction);

  const isIncome = transaction.type === "Income";

  const amountType = isIncome ? "ingreso" : "egreso";

  const amountSign = isIncome ? "+" : "-";

  const amountClass = isIncome ? "text-green-600" : "text-red-600";

  const arrowIcon = isIncome ? "↑" : "↓";

  const arrowBg = isIncome ? "bg-green-100" : "bg-red-100";

  const handleClick = () => {
    onTransactionClick(transaction);
  };

  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",

    currency: "USD",
  }).format(transaction.amount);

  return (
    <>
      <div
        className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition duration-150 ease-in-out cursor-pointer"
        onClick={handleClick}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex justify-center items-center rounded-full w-8 h-8 text-center ${arrowBg}`}
          >
            <span className={`font-bold text-xl ${amountClass}`}>
              {arrowIcon}
            </span>
          </div>

          <div className="flex flex-col">
            <p className="text-gray-800 font-medium text-[13px] lg:text-[16px] text-ellipsis whitespace-nowrap overflow-hidden w-30 md:w-60">
              {transaction.description}
            </p>

            <div className="flex gap-3">
              <p className=" text-gray-500 text-xs lg:text-sm">
                {transaction.subtype}
              </p>

              <p className={` text-gray-500 text-xs lg:text-sm ${amountClass}`}>
                {amountType}
              </p>
            </div>
          </div>
        </div>

        <div className="text-right flex flex-col items-end">
          <p className="text-[12px] lg:text-sm text-gray-500">
            {formatDate(transaction.date)}
          </p>

          <p className={`text-[12px] lg:text-xs font-semibold ${amountClass}`}>
            {amountSign}
            {formattedAmount.replace(amountSign, "").trim()}
          </p>

          <p className="text-xs text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis w-15 md:w-40">
            {isIncome
              ? `INV-${transaction.incomeId}`
              : `EXP-${transaction.expensesId}`}
          </p>
        </div>
      </div>
    </>
  );
};

export default TransactionRow;