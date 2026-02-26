import React from "react";
import { SortConfig, SortField } from "../models/models";

interface SortControlsProps {
  current: SortConfig;
  onSortChange: (field: SortField) => void;
}

const SortControls: React.FC<SortControlsProps> = ({
  current,
  onSortChange,
}) => {
  const getButtonStyles = (field: SortField) => {
    const isActive = current.field === field;
    return `text-sm transition-colors flex items-center gap-1 ${
      isActive
        ? "text-blue-600 font-bold"
        : "text-gray-500 hover:text-gray-700 font-medium"
    }`;
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={() => onSortChange("type")}
        className={`${getButtonStyles("type")} cursor-pointer`}
      >
        {current.field === "type"
          ? `Type: ${current.order === "desc" ? "Ingresos" : "Egresos"}`
          : "Type: All"}
      </button>

      <button
        onClick={() => onSortChange("date")}
        className={`${getButtonStyles("date")} cursor-pointer`}
      >
        Date{" "}
        {current.field === "date" ? (current.order === "desc" ? "↓" : "↑") : ""}
      </button>

      <button
        onClick={() => onSortChange("amount")}
        className={`${getButtonStyles("amount")} cursor-pointer`}
      >
        Amount{" "}
        {current.field === "amount"
          ? current.order === "desc"
            ? "↓"
            : "↑"
          : ""}
      </button>

      <button
        onClick={() => onSortChange("description")}
        className={`${getButtonStyles("description")} cursor-pointer`}
      >
        A-Z{" "}
        {current.field === "description"
          ? current.order === "desc"
            ? "↓"
            : "↑"
          : ""}
      </button>
    </div>
  );
};

export default SortControls;
