
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Disc3,
  Upload,
  ChartNoAxesCombined,
  Wallet,
  UserRound,
  Settings,
  Headphones,
  Music2,
  LogOut,
  X,
  AlertTriangle,
  Crown,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../app/providers/AuthProvider";

const artistMenuItems = [
  { name: "Overview", path: "/artist", icon: LayoutDashboard },
  { name: "My Releases", path: "/artist/releases", icon: Disc3 },
  { name: "Upload Music", path: "/artist/upload", icon: Upload },
  { name: "Analytics", path: "/artist/analytics", icon: ChartNoAxesCombined },
  { name: "Earnings", path: "/artist/earnings", icon: Wallet },
];

const proMenuItems = [
  { name: "Overview", path: "/artist", icon: LayoutDashboard },
  { name: "My Releases", path: "/artist/releases", icon: Disc3 },
  { name: "Priority Release Upload", path: "/artist/upload", icon: Upload },
  { name: "Advanced Analytics", path: "/artist/analytics", icon: ChartNoAxesCombined },
  { name: "Royalty Insights", path: "/artist/earnings", icon: Wallet },
];

const accountItems = [
  { name: "Profile", path: "/artist/profile", icon: UserRound },
  { name: "Settings", path: "/artist/settings", icon: Settings },
  { name: "Support", path: "/artist/support", icon: Headphones },
];

function Sidebar({ isOpen, onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isArtistPro = user?.role === "artist_pro";

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const menuItems = isArtistPro ? proMenuItems : artistMenuItems;

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
      onNavigate?.();
      navigate("/login", { replace: true });
    } finally {
      setLoggingOut(false);
      setShowLogoutConfirm(false);
    }
  };

  const renderLinks = (items) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/artist"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <Icon size={18} strokeWidth={1.8} />
          <span>{item.name}</span>
        </NavLink>
      );
    });

  return (
    <>
      <aside
        className={`dashboard-sidebar ${isOpen ? "sidebar-open" : ""}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-brand-row">
          <Link to="/artist" className="sidebar-logo" onClick={onNavigate}>
            <div className="logo-icon">
              <Music2 size={21} />
            </div>

            <span>
              APD <span>RECORDS</span>
            </span>
          </Link>

          <button
            type="button"
            className="sidebar-close"
            onClick={onNavigate}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {isArtistPro && (
          <div className="sidebar-pro-badge">
            <Crown size={15} />
            <span>ARTIST PRO</span>
            <Sparkles size={14} />
          </div>
        )}

        <div className="sidebar-section">
          <p className="sidebar-label">
            {isArtistPro ? "PRO WORKSPACE" : "WORKSPACE"}
          </p>

          <nav className="sidebar-nav">
            {renderLinks(menuItems)}
          </nav>
        </div>

        <div className="sidebar-section account-section">
          <p className="sidebar-label">ACCOUNT</p>

          <nav className="sidebar-nav">
            {renderLinks(accountItems)}
          </nav>
        </div>

        <div className="sidebar-logout-section">
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={() => setShowLogoutConfirm(true)}
          >
            <LogOut size={18} strokeWidth={1.8} />
            <span>Logout</span>
          </button>
        </div>

        <div className="sidebar-footer">
          <span>APD Records</span>
          <span>© 2026</span>
        </div>
      </aside>

      {showLogoutConfirm && (
        <div
          className="logout-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !loggingOut
            ) {
              setShowLogoutConfirm(false);
            }
          }}
        >
          <div
            className="logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-modal-title"
          >
            <div className="logout-modal-icon">
              <AlertTriangle size={25} />
            </div>

            <h2 id="logout-modal-title">Are you sure?</h2>

            <p>
              Do you really want to log out of your APD Records account?
            </p>

            <div className="logout-modal-actions">
              <button
                type="button"
                className="logout-cancel-btn"
                onClick={() => setShowLogoutConfirm(false)}
                disabled={loggingOut}
              >
                No, Stay
              </button>

              <button
                type="button"
                className="logout-confirm-btn"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                <LogOut size={16} />
                {loggingOut ? "Logging out..." : "Yes, Log Out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
