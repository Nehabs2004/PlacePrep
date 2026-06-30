import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import StudentOnboarding from './pages/StudentOnboarding';
import StudentDashboard from './pages/StudentDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Components
import Chatbot from './components/Chatbot';

// Route guards
const StudentRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('placeprep_user'));
  if (!user || user.role !== 'Student') {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const OfficerRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('placeprep_user'));
  if (!user || user.role !== 'Officer') {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('placeprep_user'));
  if (!user || user.role !== 'Admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="relative min-h-screen bg-darkBg text-textPrimary">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/student/onboarding" element={
              <StudentRoute>
                <StudentOnboarding />
              </StudentRoute>
            } />
            <Route path="/student/dashboard" element={
              <StudentRoute>
                <StudentDashboard />
              </StudentRoute>
            } />
            <Route path="/officer/dashboard" element={
              <OfficerRoute>
                <OfficerDashboard />
              </OfficerRoute>
            } />
            <Route path="/admin/dashboard" element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } />
            {/* Fallback redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {/* Floating AI Assistant on all pages */}
          <Chatbot />
        </div>
      </Router>
    </AppProvider>
  );
}
