import {
  Users,
  Disc3,
  Upload,
  ChartNoAxesCombined,
  Wallet,
  FileMusic,
  ArrowUpRight,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";

const labelActions = [
  {
    title: "Manage Artists",
    description: "View and manage artists associated with your label.",
    icon: Users,
    path: "/label/artists",
  },
  {
    title: "Music Catalog",
    description: "Organise and manage your label's music catalogue.",
    icon: Disc3,
    path: "/label/catalog",
  },
  {
    title: "Release Management",
    description: "Review and manage your label's releases.",
    icon: FileMusic,
    path: "/label/releases",
  },
  {
    title: "Upload Music",
    description: "Start preparing music for distribution.",
    icon: Upload,
    path: "/label/upload",
  },
  {
    title: "Reports & Analytics",
    description: "Access your label's reporting and analytics.",
    icon: ChartNoAxesCombined,
    path: "/label/reports",
  },
  {
    title: "Earnings",
    description: "View label earnings when financial data is available.",
    icon: Wallet,
    path: "/label/earnings",
  },
];

export default function LabelDashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-content">
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <Building2 size={15} />
            LABEL WORKSPACE
          </span>

          <h1>Welcome, {user?.name || "Label"}.</h1>

          <p>
            Manage your artists, music catalogue, releases and label
            operations from one place.
          </p>
        </div>

        <span className="dashboard-role-badge">
          <Building2 size={15} />
          Label Account
        </span>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Label Management</h2>
            <p>Choose an area to manage your label.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          {labelActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                to={action.path}
                className="dashboard-card"
                key={action.title}
              >
                <div className="dashboard-card-icon">
                  <Icon size={22} />
                </div>

                <h3>{action.title}</h3>
                <p>{action.description}</p>

                <span className="dashboard-card-link">
                  Open section
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Account Overview</h2>
            <p>Your label account information.</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>{user?.name || "Label Account"}</h3>
          <p>{user?.email || "No email available"}</p>
          <p>
            Your catalogue, artist information, release activity and financial
            reports will appear here as the corresponding backend services are
            implemented.
          </p>
        </div>
      </section>
    </div>
  );
}