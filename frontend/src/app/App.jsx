
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./providers/AuthProvider";

import DashboardLayout from "../layouts/DashboardLayout";

// Authentication
import Login from "../features/auth/pages/Login";
import Signup from "../features/auth/pages/Signup";
import ForgotPassword from "../features/auth/pages/ForgotPassword";
import ResetPassword from "../features/auth/pages/ResetPassword";
import ChangePassword from "../features/auth/pages/ChangePassword";
import VerifyEmail from "../features/auth/pages/VerifyEmail";

// Dashboard pages
import ArtistDashboard from "../features/dashboard/pages/ArtistDashboard";
import UploadMusic from "../features/uploads/pages/UploadMusic";
import MyReleases from "../features/releases/pages/MyReleases";
import ReleaseDetails from "../features/releases/pages/ReleaseDetails";
import UpdateRelease from "../features/releases/pages/UpdateRelease";
import Analytics from "../features/analytics/pages/Analytics";
import Earnings from "../features/earnings/pages/Earnings";
import Profile from "../features/profile/pages/Profile";
import Settings from "../features/settings/pages/Settings";
import Support from "../features/support/pages/Support";

// Global styles
import "../styles/dashboard.css";
import "../styles/sidebar.css";
import "../styles/topbar.css";
import "../styles/responsive.css";
import "../styles/upload.css";
import "../styles/theme.css";
import "../styles/releases.css";
import "../styles/release-details.css";
import "../styles/update-release.css";
import "../styles/analytics.css";
import "../styles/earnings.css";
import "../styles/profile.css";
import "../styles/settings.css";
import "../styles/support.css";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <p>Checking your account...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />

      {/* Protected dashboard */}
      <Route path="/artist" element={<ProtectedRoute />}>
        <Route index element={<ArtistDashboard />} />
        <Route path="releases" element={<MyReleases />} />
        <Route path="releases/:id" element={<ReleaseDetails />} />
        <Route path="releases/:id/edit" element={<UpdateRelease />} />
        <Route path="upload" element={<UploadMusic />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="earnings" element={<Earnings />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="support" element={<Support />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
