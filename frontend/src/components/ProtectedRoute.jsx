import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-purple-400 font-bold">Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Enforce choice first!
  // If the user hasn't made a choice and isn't already on the choice page... redirect.
  if (user.cameraEnabled == null && location.pathname !== '/choose-mode') {
    return <Navigate to="/choose-mode" replace />;
  }

  // If the user HAS made a choice but is at /choose-mode, allow it (maybe they want to change)
  // or redirect them away if you want to lock it in.

  return (
    <div className="flex h-screen bg-[#0F172A] overflow-hidden text-gray-100">
      {/* Sidebar shows on most protected routes, only hidden on onboarding choice */}
      {location.pathname !== '/choose-mode' && <Sidebar />}
      
      <div className="flex-1 overflow-y-auto w-full relative">
        <Outlet />
      </div>
    </div>
  );
};

export default ProtectedRoute;
