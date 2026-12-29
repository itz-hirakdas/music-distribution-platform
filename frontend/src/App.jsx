import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

import ArtistDashboard from "./pages/ArtistDashboard";
import UploadMusic from "./pages/UploadMusic";
import MyReleases from "./pages/MyReleases";
import ReleaseDetails from "./pages/ReleaseDetails";
import UpdateRelease from "./pages/UpdateRelease";
import Analytics from "./pages/Analytics";
import Earnings from "./pages/Earnings";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Support from "./pages/Support";

import "./styles/dashboard.css";
import "./styles/sidebar.css";
import "./styles/topbar.css";
import "./styles/responsive.css";
import "./styles/upload.css";
import "./styles/theme.css";
import "./styles/releases.css";
import "./styles/release-details.css";
import "./styles/update-release.css";
import "./styles/analytics.css";
import "./styles/earnings.css";
import "./styles/profile.css";
import "./styles/settings.css";
import "./styles/support.css";
import "./styles/auth.css";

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