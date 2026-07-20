import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-dark flex items-center justify-center relative overflow-hidden">
        {/* Glow Effects */}
        <div className="glow-blur-purple top-1/3 left-1/4 animate-pulse-slow"></div>
        <div className="glow-blur-blue bottom-1/3 right-1/4"></div>
        
        {/* Spinner */}
        <div className="glass-card p-8 rounded-2xl flex flex-col items-center gap-4 max-w-xs text-center border border-brand-purple/20">
          <div className="w-12 h-12 border-4 border-brand-purple border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-medium tracking-wide">Syncing session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page but capture original location for redirect-back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};
export default ProtectedRoute;
