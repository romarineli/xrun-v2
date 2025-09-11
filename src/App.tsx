import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import ToastProvider from "./components/ToastProvider";

// Import pages
import Anamnese from './pages/Anamnese';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import Store from './pages/Store';
import Checkout from './pages/Checkout';
import Test from './pages/Test';
import Profile from './pages/Profile';
import Subscription from './pages/Subscription';
import Fidelity from './pages/Fidelity';
import Ranking from './pages/Ranking';
import Prizes from './pages/Prizes';
import Education from './pages/Education';
import EducationContent from './pages/EducationContent';
import Layout from './components/Layout';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

// Public Route Component  
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? <Navigate to="/dashboard" /> : <>{children}</>;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/anamnese" element={
        <PublicRoute>
          <Anamnese />
        </PublicRoute>
      } />
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/forgot-password" element={
        <PublicRoute>
          <ForgotPassword />
        </PublicRoute>
      } />
      <Route path="/test" element={
        <ProtectedRoute>
          <Test />
        </ProtectedRoute>
      } />
      
      {/* Protected routes */}
      <Route path="/" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="store" element={<Store />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="profile" element={<Profile />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="fidelity" element={<Fidelity />} />
        <Route path="ranking" element={<Ranking />} />
        <Route path="prizes" element={<Prizes />} />
        <Route path="education" element={<Education />} />
        <Route path="education/:slug" element={<EducationContent />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </Router>
      <ToastProvider />
    </AppProvider>
  );
}

export default App;