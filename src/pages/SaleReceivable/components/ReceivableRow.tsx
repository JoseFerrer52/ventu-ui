// ReceivableRow.tsx (Nuevo Archivo)
import React from 'react';
import { SaleReceivableModel } from '../models/models';

interface ReceivableRowProps {
  receivable: SaleReceivableModel;
  onRowClick: (receivable: SaleReceivableModel) => void;
}

const ReceivableRow: React.FC<ReceivableRowProps> = ({ receivable, onRowClick }) => {
    
    const formattedAmount = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(receivable.debtAmount);
    const dateDue = new Date(receivable.saleReceivableDate).toLocaleDateString();

    const handleClick = () => {
        onRowClick(receivable); 
    };

    return (
        <div 
            className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 hover:bg-indigo-50 transition duration-150 ease-in-out cursor-pointer" 
            onClick={handleClick}
        >
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                    {receivable.receivableDescription}
                </p>
                <p className="text-xs text-gray-500">
                    {receivable.debtStatus} | {dateDue}
                </p>
            </div>
            
            <div className="text-right">
                <p className="text-sm font-semibold text-indigo-600">
                    {formattedAmount}
                </p>
            </div>
        </div>
    );
};

export default ReceivableRow;