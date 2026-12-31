import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import StoreProvider from './store/StoreProvider';
import DashboardLayout from './layouts/DashboardLayout';
import AuthPage from './pages/auth/AuthPage';
import CustomerHome from './pages/customer/CustomerHome';
import SellerDashboard from './pages/seller/SellerDashboard';
import MyDevices from './pages/seller/MyDevices';
import DeviceForm from './pages/seller/DeviceForm';
import Discounts from './pages/seller/Discounts';
import NewDiscount from './pages/seller/NewDiscount';
import AdminDashboard from './pages/admin/AdminDashboard';
import DeviceList from './pages/admin/DeviceList';
import ProductDetails from './pages/admin/ProductDetails';
import ReviewDevice from './pages/admin/ReviewDevice';
import Sellers from './pages/admin/Sellers';
import Customers from './pages/admin/Customers';
import Analytics from './pages/admin/Analytics';
import Profile from './pages/admin/Profile';
import Money from './pages/shared/Money';
import Orders from './pages/shared/Orders';
import OrderDetails from './pages/shared/OrderDetails';
import Notifications from './pages/shared/Notifications';
import Settings from './pages/shared/Settings';

// Pages both roles have.
const shared = (role) => (
  <>
    <Route path="orders" element={<Orders role={role} />} />
    <Route path="orders/:orderId" element={<OrderDetails role={role} />} />
    <Route path="notifications" element={<Notifications role={role} />} />
    <Route path="settings" element={<Settings role={role} />} />
  </>
);

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CustomerHome />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage key="register" register />} />
          <Route path="/seller/login" element={<Navigate to="/login" replace />} />
          <Route path="/seller/register" element={<Navigate to="/register" replace />} />
          <Route path="/admin/login" element={<Navigate to="/login" replace />} />

          <Route path="/seller" element={<DashboardLayout role="seller" />}>
            <Route index element={<SellerDashboard />} />
            <Route path="devices" element={<MyDevices />} />
            <Route path="devices/new" element={<DeviceForm key="new" />} />
            <Route path="devices/:id" element={<DeviceForm key="edit" />} />
            <Route path="discounts" element={<Discounts />} />
            <Route path="discounts/new" element={<NewDiscount />} />
            <Route path="earnings" element={<Money role="seller" />} />
            {shared('seller')}
          </Route>

          <Route path="/admin" element={<DashboardLayout role="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="approvals" element={<DeviceList key="approvals" mode="approvals" />} />
            <Route path="approvals/:id" element={<ReviewDevice />} />
            <Route path="listings" element={<DeviceList key="listings" mode="listings" />} />
            <Route path="listings/:id" element={<ProductDetails />} />
            <Route path="customers" element={<Customers />} />
            <Route path="sellers" element={<Sellers />} />
            <Route path="commissions" element={<Money role="admin" />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="profile" element={<Profile />} />
            {shared('admin')}
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
