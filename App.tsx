
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import BillingPage from './pages/BillingPage';
import DashboardPage from './pages/DashboardPage';
import MenuPage from './pages/MenuPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { Role } from './types';
import Sidebar from './components/layout/Sidebar';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Main />
      </HashRouter>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
    const { user } = useAuth();
    const isOwner = user?.role === Role.OWNER;

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800">
            {user && isOwner && <Sidebar />}
            <main className="flex-1 overflow-y-auto">
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    
                    <Route 
                        path="/billing" 
                        element={
                            <ProtectedRoute allowedRoles={[Role.OWNER, Role.STAFF]}>
                                <BillingPage />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute allowedRoles={[Role.OWNER]}>
                                <DashboardPage />
                            </ProtectedRoute>
                        } 
                    />

                    <Route 
                        path="/menu" 
                        element={
                            <ProtectedRoute allowedRoles={[Role.OWNER]}>
                                <MenuPage />
                            </ProtectedRoute>
                        } 
                    />

                    <Route path="/" element={<Navigate to={user ? (user.role === Role.OWNER ? "/dashboard" : "/billing") : "/login"} />} />
                    
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
        </div>
    );
};

export default App;
