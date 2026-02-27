import React from "react";
import { SaleReceivableModel } from "../models/models";
import { getProjectStatusStyles } from "../models/colorProgress";
import "../styles/receivableStyles.css";

interface ReceivableRowProps {
  receivable: SaleReceivableModel;
  onRowClick: (receivable: SaleReceivableModel) => void;
}

const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  return new Date(dateString).toLocaleDateString("en-US", options);
};

const ReceivableRow: React.FC<ReceivableRowProps> = ({
  receivable,
  onRowClick,
}) => {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(receivable.debtAmount);

  const statusStyles = getProjectStatusStyles(receivable.debtStatus);

  const handleClick = () => {
    onRowClick(receivable);
  };

  return (
    <div
      className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0  hover:bg-gray-50 transition duration-150 ease-in-out cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-8 rounded-lg ${statusStyles.background} flex items-center justify-center p-2`}
        >
          <statusStyles.icon />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-gray-800 font-medium text-[13px] lg:text-[16px] text-ellipsis whitespace-nowrap overflow-hidden w-30 md:w-60">
            {receivable.receivableDescription}
          </p>
          <p className={`text-xs ${statusStyles.textColor}`}>
            {receivable.debtStatus} |
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-[12px] lg:text-sm text-gray-500">
          {formatDate(receivable.saleReceivableDate)}
        </p>
        <p
          className={`text-[12px] lg:text-xs font-semibold ${statusStyles.amountClass}`}
        >
          {formattedAmount}
        </p>

        <p
          className={`text-xs text-gray-400 whitespace-nowrap overflow-hidden text-ellipsis w-15 md:w-40`}
        >
          INV-${receivable.saleReceivableId}
        </p>
      </div>
    </div>
  );
};

export default ReceivableRow;
