import { Routes, Route } from 'react-router-dom';
import { CartPage } from '@/pages/cart'
import { LoginPage, RegisterPage } from '@/pages/auth'
import { MyOrdersPage, OrderDetailPage } from '@/pages/orders'
import { ProductsPage, ProductDetailPage } from '@/pages/products'
import { Chat, DashboardPage, ManageOrdersPage, ManageUsersPage, ManageProductsPage } from '@/pages/admin'
import PrivateRoute from './PrivateRoute';
import { PageNotFound } from '../components/layout'
import AdminRoute from './AdminRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<ProductsPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:id" element={<ProductDetailPage />} />

      {/* Rutas privadas - Cliente */}
      <Route
        path="/cart"
        element={
          <PrivateRoute>
            <CartPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/my-orders"
        element={
          <PrivateRoute>
            <MyOrdersPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/orders/:id"
        element={
          <PrivateRoute>
            <OrderDetailPage />
          </PrivateRoute>
        }
      />

      {/* Rutas privadas - Admin */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <DashboardPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <ManageProductsPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/orders"
        element={
          <AdminRoute>
            <ManageOrdersPage />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <ManageUsersPage />
          </AdminRoute>
        }
      />
      <Route path='/chat'
        element={
          <Chat />
        } />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default AppRoutes;