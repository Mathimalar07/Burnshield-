import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import AssessmentPage from './pages/AssessmentPage';
import PreventivePathPage from './pages/PreventivePathPage';
import ChoicePage from './pages/ChoicePage';
import ProtectedRoute from './components/ProtectedRoute';
import GlobalTracker from './components/GlobalTracker';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <AuthProvider>
      <GlobalTracker />
      <Toaster position="top-right" reverseOrder={false} />
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/choose-mode" element={<ChoicePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="/preventive-path" element={<PreventivePathPage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
