import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import StoreInfo from './pages/StoreInfo/StoreInfo';
import AccountSettings from './pages/AccountSettings/AccountSettings';
import PaymentMethods from './pages/PaymentMethods/PaymentMethods';
import Support from './pages/Support/Support';
import Login from './pages/Login/Login';
import Blog from './pages/Blog/Blog';
import Coupon from './pages/Coupon/Coupon';
import NotFound from './pages/NotFound/NotFound';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="store-info" element={<StoreInfo />} />
          <Route path="account-settings" element={<AccountSettings />} />
          <Route path="payment-methods" element={<PaymentMethods />} />
          <Route path="blog" element={<Blog />} />
          <Route path="coupon" element={<Coupon />} />
          <Route path="support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
