import React from "react";
import { FaArrowTrendUp, FaArrowTrendDown } from "react-icons/fa6";
import { MdAccountBalanceWallet, MdOutlineHistoryEdu } from "react-icons/md";
import { Transaction } from "../models/models";
import { calculateRevenue } from "../../../utilities/utils/calculateRevenue";
import { calculateExpenses } from "../../../utilities/utils/calculateExpenses";
import { calculateNetProfit } from "../../../utilities/utils/calculateNetProfit";
import { calculateTotalTransactions } from "../../../utilities/utils/calculateTotalTransactions";
import "../styles/styles.css";

interface TransactionStatisticsProps {
  data: Transaction;
}

const TransactionStatistics: React.FC<TransactionStatisticsProps> = ({
  data,
}) => {
  const revenue = calculateRevenue(data.income);
  const expenses = calculateExpenses(data.expense);
  const netProfit = calculateNetProfit(data);
  const totalTransactions = calculateTotalTransactions(data);

  return (
    <div className="w-full h-full mb-10">
      <h2 className=" text-3xl mb-8 font-bold">Estadisticas</h2>
      <div className="trasactionStatistics">
        <div className="statisticsBoard">
          <div className="boardBoxTitle">
            <h3 className="boxTitle">Ganacias Totales</h3>
            <FaArrowTrendUp className="text-[#22C55E]" />
          </div>
          <p className="boxAmount ">${revenue.totalOverall}</p>
          <p className="boxLiquidity text-[#22C55E]">
            +{revenue.percentageChange}% desde el mes pasado
          </p>
        </div>
        <div className="statisticsBoard">
          <div className="boardBoxTitle">
            <h3 className="boxTitle">Egresos Totales</h3>
            <FaArrowTrendDown className="text-[#EF4444]" />
          </div>
          <p className="boxAmount ">${expenses.totalOverall}</p>
          <p className="boxLiquidity text-[#EF4444]">
            +{expenses.percentageChange}% desde el mes pasado
          </p>
        </div>
        <div className="statisticsBoard">
          <div className="boardBoxTitle">
            <h3 className="boxTitle">Beneficio Neto</h3>
            <MdAccountBalanceWallet className="text-[#3B82F6]" />
          </div>
          <p className="boxAmount ">${netProfit.totalNetProfit}</p>
          <p className="boxLiquidity text-[#22C55E]">
            +{netProfit.percentageChange}% desde el mes pasado
          </p>
        </div>
        <div className="statisticsBoard">
          <div className="boardBoxTitle">
            <h3 className="boxTitle">Transacciones Totales</h3>
            <MdOutlineHistoryEdu className="text-[#9CA3AF]" />
          </div>
          <p className="boxAmount ">{totalTransactions.totalTransactions}</p>
          <p className="boxLiquidity text-[#9CA3AF]">
            +{totalTransactions.percentageChange}% desde el mes pasado
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransactionStatistics;
