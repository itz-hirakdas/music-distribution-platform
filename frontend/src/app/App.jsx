
import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

// Authentication
import Login from "../features/auth/pages/Login";
import Signup from "../features/auth/pages/Signup";
import ForgotPassword from "../features/auth/pages/ForgotPassword";

// Dashboard
import ArtistDashboard from "../features/dashboard/pages/ArtistDashboard";

// Uploads
import UploadMusic from "../features/uploads/pages/UploadMusic";

// Releases
import MyReleases from "../features/releases/pages/MyReleases";
import ReleaseDetails from "../features/releases/pages/ReleaseDetails";
import UpdateRelease from "../features/releases/pages/UpdateRelease";

// Analytics and earnings
import Analytics from "../features/analytics/pages/Analytics";
import Earnings from "../features/earnings/pages/Earnings";

// Account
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
import "../styles/auth.css";

function DashboardRoutes() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/artist" replace />} />

        <Route path="/artist" element={<ArtistDashboard />} />
        <Route path="/artist/earnings" element={<Earnings />} />
        <Route path="/artist/upload" element={<UploadMusic />} />
        <Route path="/artist/analytics" element={<Analytics />} />
        <Route path="/artist/profile" element={<Profile />} />
        <Route path="/artist/settings" element={<Settings />} />
        <Route path="/artist/support" element={<Support />} />

        <Route path="/artist/releases" element={<MyReleases />} />
        <Route
          path="/artist/releases/:id"
          element={<ReleaseDetails />}
        />
        <Route
          path="/artist/releases/:id/edit"
          element={<UpdateRelease />}
        />

        <Route path="*" element={<Navigate to="/artist" replace />} />
      </Routes>
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/*" element={<DashboardRoutes />} />
    </Routes>
  );
}
