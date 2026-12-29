
import {
  Search,
  Bell,
  ChevronDown,
  Menu,
  Sun,
  Moon,
} from "lucide-react";

function Topbar({ theme, toggleTheme }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={21} />
        </button>

        <div className="breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-divider">/</span>
          <strong>Overview</strong>
        </div>
      </div>

      <div className="topbar-right">
        <button className="search-button">
          <Search size={18} />
          <span>Search anything...</span>
          <kbd>⌘ K</kbd>
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          type="button"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button className="notification-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">HD</div>

          <div className="profile-info">
            <strong>Artist Name</strong>
            <span>Artist Account</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Topbar;
