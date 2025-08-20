import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth.jsx';
import { useAuth } from './hooks/useAuth.jsx';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// Auth Module
import Login from './modules/Auth/pages/Login';

// Main Modules
import Dashboard from './modules/Dashboard/pages/Dashboard';
import UsersList from './modules/UsersRoles/pages/UsersList';
import ShipmentsList from './modules/Shipments/pages/ShipmentsList';
import ShipmentDetail from './modules/ShipmentDetail/pages/ShipmentDetail';
import StopsList from './modules/Stops/pages/StopsList';
import CarrierOrdersList from './modules/CarrierOrders/pages/CarrierOrdersList';
import TrackingEventsList from './modules/TrackingEvents/pages/TrackingEventsList';
import DispatchBoard from './modules/DispatchBoard/pages/DispatchBoard';
import CustomerTracking from './modules/CustomerTracking/pages/CustomerTracking';
import Integrations from './modules/Integrations/pages/Integrations';
import Simulator from './modules/Simulator/pages/Simulator';

// Route Guards
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return <div>Loading...</div>;
  }
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/track/:trackingId" element={<CustomerTracking />} />
      
      {/* Auth Routes */}
      <Route path="/login" element={
        <PublicRoute>
          <AuthLayout>
            <Login />
          </AuthLayout>
        </PublicRoute>
      } />
      
      {/* Protected Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <MainLayout>
            <Dashboard />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/users" element={
        <ProtectedRoute allowedRoles={['admin', 'dispatcher']}>
          <MainLayout>
            <UsersList />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/shipments" element={
        <ProtectedRoute>
          <MainLayout>
            <ShipmentsList />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/shipments/:id" element={
        <ProtectedRoute>
          <MainLayout>
            <ShipmentDetail />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/stops" element={
        <ProtectedRoute>
          <MainLayout>
            <StopsList />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/carrier-orders" element={
        <ProtectedRoute allowedRoles={['admin', 'dispatcher']}>
          <MainLayout>
            <CarrierOrdersList />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/tracking-events" element={
        <ProtectedRoute>
          <MainLayout>
            <TrackingEventsList />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/dispatch" element={
        <ProtectedRoute allowedRoles={['admin', 'dispatcher']}>
          <MainLayout>
            <DispatchBoard />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/integrations" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <MainLayout>
            <Integrations />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/simulator" element={
        <ProtectedRoute allowedRoles={['admin', 'dispatcher']}>
          <MainLayout>
            <Simulator />
          </MainLayout>
        </ProtectedRoute>
      } />
      
      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
