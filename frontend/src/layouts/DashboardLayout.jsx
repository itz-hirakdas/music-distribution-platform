
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/shared/Sidebar";
import Topbar from "../components/shared/Topbar";

function DashboardLayout() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("apd-records-theme");
    return saved === "dark" ? "dark" : "light";
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("apd-records-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const toggleTheme = () => {
    setTheme((current) => current === "light" ? "dark" : "light");
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="dashboard-layout" data-theme={theme}>
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
        />
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onNavigate={closeSidebar}
      />

      <main className="dashboard-main">
        <Topbar
          theme={theme}
          toggleTheme={toggleTheme}
          toggleSidebar={() => setSidebarOpen((open) => !open)}
        />

        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
