
import { NavLink } from "react-router-dom";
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
} from "lucide-react";

const menuItems = [
  { name: "Overview", path: "/artist", icon: LayoutDashboard },
  { name: "My Releases", path: "/artist/releases", icon: Disc3 },
  { name: "Upload Music", path: "/artist/upload", icon: Upload },
  { name: "Analytics", path: "/artist/analytics", icon: ChartNoAxesCombined },
  { name: "Earnings", path: "/artist/earnings", icon: Wallet },
];

const accountItems = [
  { name: "Profile", path: "/artist/profile", icon: UserRound },
  { name: "Settings", path: "/artist/settings", icon: Settings },
  { name: "Support", path: "/artist/support", icon: Headphones },
];

function Sidebar() {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Music2 size={22} />
        </div>
        <span>Pulse<span>Note</span></span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/artist"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-section account-section">
        <p className="sidebar-label">ACCOUNT</p>

        <nav className="sidebar-nav">
          {accountItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-help">
        <div className="help-icon">
          <Headphones size={18} />
        </div>
        <strong>Need help?</strong>
        <p>Our support team is here for you.</p>
        <button>Contact Support</button>
      </div>

      <div className="sidebar-footer">
        <span>PulseNote v1.0</span>
        <span>© 2026 PulseNote</span>
      </div>
    </aside>
  );
}

export default Sidebar;
