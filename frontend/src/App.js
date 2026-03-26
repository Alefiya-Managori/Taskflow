import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import './index.css';

function AppRoutes() {
  const { user } = useAuth();
  const path = window.location.pathname;

  if (!user) return <AuthPage />;
  if (path === '/admin' && user.role === 'admin') return <AdminPanel />;
  return <Dashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}