
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./providers/AuthProvider";

import DashboardLayout from "../layouts/DashboardLayout";

// Authentication
import Login from "../features/auth/pages/Login";
import Signup from "../features/auth/pages/Signup";
import ForgotPassword from "../features/auth/pages/ForgotPassword";
import ResetPassword from "../features/auth/pages/ResetPassword";
import ChangePassword from "../features/auth/pages/ChangePassword";
import VerifyEmail from "../features/auth/pages/VerifyEmail";

// Role dashboards
import ArtistDashboard from "../features/dashboard/pages/ArtistDashboard";
import ArtistProDashboard from "../features/dashboard/pages/ArtistProDashboard";
import LabelDashboard from "../features/dashboard/pages/LabelDashboard";
import AdminDashboard from "../features/dashboard/pages/AdminDashboard";

// Existing dashboard pages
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

function getDashboardPath(role) {
  switch (role) {
    case "artist":
      return "/artist";
    case "artist_pro":
      return "/artist-pro";
    case "label":
      return "/label";
    case "admin":
      return "/admin";
    default:
      return "/login";
  }
}

function ProtectedRoute({ allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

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
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getDashboardPath(user.role)} replace />;
  }

  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

function DashboardComingSoon() {
  return (
    <div className="dashboard-content">
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">APD RECORDS WORKSPACE</span>
          <h1>Section coming soon</h1>
          <p>
            This section is being prepared. Its functionality will be connected
            to the backend as it is implemented.
          </p>
        </div>
      </section>
    </div>
  );
}

function ArtistRoutes() {
  return (
    <ProtectedRoute allowedRoles={["artist"]} />
  );
}

function ArtistProRoutes() {
  return (
    <ProtectedRoute allowedRoles={["artist_pro"]} />
  );
}

function LabelRoutes() {
  return (
    <ProtectedRoute allowedRoles={["label"]} />
  );
}

function AdminRoutes() {
  return (
    <ProtectedRoute allowedRoles={["admin"]} />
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

      {/* Artist dashboard */}
      <Route path="/artist" element={<ArtistRoutes />}>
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

      {/* Artist Pro dashboard */}
      <Route path="/artist-pro" element={<ArtistProRoutes />}>
        <Route index element={<ArtistProDashboard />} />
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

      {/* Label dashboard */}
      <Route path="/label" element={<LabelRoutes />}>
        <Route index element={<LabelDashboard />} />
        <Route path="artists" element={<DashboardComingSoon />} />
        <Route path="catalog" element={<DashboardComingSoon />} />
        <Route path="releases" element={<DashboardComingSoon />} />
        <Route path="upload" element={<DashboardComingSoon />} />
        <Route path="reports" element={<DashboardComingSoon />} />
        <Route path="earnings" element={<DashboardComingSoon />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="support" element={<Support />} />
        <Route path="*" element={<DashboardComingSoon />} />
      </Route>

      {/* Admin dashboard */}
      <Route path="/admin" element={<AdminRoutes />}>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<DashboardComingSoon />} />
        <Route path="artists" element={<DashboardComingSoon />} />
        <Route path="labels" element={<DashboardComingSoon />} />
        <Route path="releases" element={<DashboardComingSoon />} />
        <Route path="reviews" element={<DashboardComingSoon />} />
        <Route path="transactions" element={<DashboardComingSoon />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<DashboardComingSoon />} />
      </Route>

      {/* Default routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
