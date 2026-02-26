import React from 'react';
import { Routes, Route,Navigate } from 'react-router-dom';
import Home from '../../Home/Home';
import TransactionDetailsPage from '../../Home/components/TransactionDetailsPage';
import SaleReceivable from '../../SaleReceivable/SaleReceivable';
import TransactionDetailsPageReceivable from '../../SaleReceivable/components/TransactionDetailsPageReceivable';


const MainRoutes: React.FC = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="/main/home" replace />} />
      <Route path="home" element={<Home />} />
      <Route path="home/details/:transactionId" element={<TransactionDetailsPage />} />
      <Route path="/sale-receivable" element={<SaleReceivable />} />
      <Route path="/sale-receivable/details/:saleReceivableId" element={<TransactionDetailsPageReceivable />} />
    </Routes>
  );
};

export default MainRoutes;