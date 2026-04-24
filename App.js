import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import SeniorDashboard from "./pages/senior/SeniorDashboard";
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import SponsorDashboard from "./pages/sponsor/SponsorDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import MyApplications from "./pages/senior/MyApplications";
import MyTasks from "./pages/senior/MyTasks";
import Discounts from "./pages/senior/Discounts";
import Applicants from "./pages/employer/Applicants";
import SeniorProfile from "./pages/profile/SeniorProfile";
import EmployerProfile from "./pages/profile/EmployerProfile";
import SponsorProfile from "./pages/profile/SponsorProfile";
import AdminProfile from "./pages/profile/AdminProfile";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import { ProtectedRoute } from "./components/routing/ProtectedRoute";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/senior-dashboard" element={<ProtectedRoute allowedRoles={["senior"]}><SeniorDashboard /></ProtectedRoute>} />
            <Route path="/senior/applications" element={<ProtectedRoute allowedRoles={["senior"]}><MyApplications /></ProtectedRoute>} />
            <Route path="/senior/tasks" element={<ProtectedRoute allowedRoles={["senior"]}><MyTasks /></ProtectedRoute>} />
            <Route path="/senior/discounts" element={<ProtectedRoute allowedRoles={["senior"]}><Discounts /></ProtectedRoute>} />
            <Route path="/senior/profile" element={<ProtectedRoute allowedRoles={["senior"]}><SeniorProfile /></ProtectedRoute>} />

            <Route path="/employer-dashboard" element={<ProtectedRoute allowedRoles={["employer"]}><EmployerDashboard /></ProtectedRoute>} />
            <Route path="/employer/applicants" element={<ProtectedRoute allowedRoles={["employer"]}><Applicants /></ProtectedRoute>} />
            <Route path="/employer/profile" element={<ProtectedRoute allowedRoles={["employer"]}><EmployerProfile /></ProtectedRoute>} />

            <Route path="/sponsor-dashboard" element={<ProtectedRoute allowedRoles={["sponsor"]}><SponsorDashboard /></ProtectedRoute>} />
            <Route path="/sponsor/profile" element={<ProtectedRoute allowedRoles={["sponsor"]}><SponsorProfile /></ProtectedRoute>} />

            <Route path="/admin-dashboard" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/profile" element={<ProtectedRoute allowedRoles={["admin"]}><AdminProfile /></ProtectedRoute>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
