
import { useEffect, useState } from "react";
import Sidebar from "../components/shared/Sidebar";
import Topbar from "../components/shared/Topbar";

function DashboardLayout({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("pulsenote-theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("pulsenote-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <div className="dashboard-layout" data-theme={theme}>
      <Sidebar />

      <main className="dashboard-main">
        <Topbar theme={theme} toggleTheme={toggleTheme} />
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;

