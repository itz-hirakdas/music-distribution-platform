
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Menu,
  Sun,
  Moon,
  UserRound,
  ShieldCheck,
  Settings,
  ChevronDown,
} from "lucide-react";

import { useAuth } from "../../app/providers/AuthProvider";

function Topbar({ theme, toggleTheme, toggleSidebar }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const userName = user?.name || "Artist Account";
  const userEmail = user?.email || "No email available";

  const initials = userName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const openPage = (path) => {
    setProfileOpen(false);
    navigate(path);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu"
          aria-label="Open navigation menu"
          onClick={toggleSidebar}
        >
          <Menu size={21} />
        </button>

        <div className="breadcrumb">
          <span>APD RECORDS</span>
          <span className="breadcrumb-divider">/</span>
          <strong>Artist Workspace</strong>
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="topbar-profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className={`topbar-profile ${profileOpen ? "profile-active" : ""}`}
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
          >
            <div className="profile-avatar">{initials || "A"}</div>

            <div className="profile-info">
              <strong>{userName}</strong>
              <span>{userEmail}</span>
            </div>

            <ChevronDown
              size={16}
              className={`profile-chevron ${profileOpen ? "rotated" : ""}`}
            />
          </button>

          {profileOpen && (
            <div className="profile-dropdown" role="menu">
              <button
                type="button"
                className="profile-dropdown-item"
                role="menuitem"
                onClick={() => openPage("/artist/profile")}
              >
                <UserRound size={17} />
                <span>Edit Profile</span>
              </button>

              <button
                type="button"
                className="profile-dropdown-item"
                role="menuitem"
                onClick={() => openPage("/artist/profile")}
              >
                <ShieldCheck size={17} />
                <span>Identity Verification</span>
              </button>

              <button
                type="button"
                className="profile-dropdown-item"
                role="menuitem"
                onClick={() => openPage("/artist/settings")}
              >
                <Settings size={17} />
                <span>Account Settings</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
