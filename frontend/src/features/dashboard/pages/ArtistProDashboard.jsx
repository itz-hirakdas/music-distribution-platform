
import {
  Crown,
  Upload,
  Disc3,
  ChartNoAxesCombined,
  Wallet,
  Headphones,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";

const features = [
  {
    title: "Manage Releases",
    description: "Manage your music catalog and track release status.",
    icon: Disc3,
    link: "/artist-pro/releases",
  },
  {
    title: "Priority Upload",
    description: "Submit your next release for distribution.",
    icon: Upload,
    link: "/artist-pro/upload",
  },
  {
    title: "Advanced Analytics",
    description: "Explore your available performance reports.",
    icon: ChartNoAxesCombined,
    link: "/artist-pro/analytics",
  },
  {
    title: "Royalty Insights",
    description: "View your available earnings information.",
    icon: Wallet,
    link: "/artist-pro/earnings",
  },
];

export default function ArtistProDashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard-content">
      <section className="dashboard-welcome">
        <div>
          <div className="sidebar-pro-badge">
            <Crown size={15} />
            <span>ARTIST PRO MEMBER</span>
            <Sparkles size={14} />
          </div>

          <h1>
            Welcome back, {user?.name || "Artist"}!
          </h1>

          <p>
            Your professional music distribution workspace.
            Manage your releases and explore your artist tools.
          </p>
        </div>

        <Link to="/artist-pro/upload" className="primary-btn">
          <Upload size={18} />
          Upload Music
        </Link>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Your Pro Workspace</h2>
            <p>Everything you need to manage your music career.</p>
          </div>
        </div>

        <div className="dashboard-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Link
                to={feature.link}
                className="dashboard-card"
                key={feature.title}
              >
                <div className="dashboard-card-icon">
                  <Icon size={23} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="dashboard-card-link">
                  Open workspace
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <ShieldCheck size={24} />
          </div>

          <h3>Artist Pro Access</h3>

          <p>
            Your account is registered with Artist Pro access.
            Your dashboard will display verified release,
            streaming and earnings information as those
            backend services become available.
          </p>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-card">
          <div className="dashboard-card-icon">
            <Headphones size={24} />
          </div>

          <h3>Need assistance?</h3>

          <p>
            Contact the APD RECORDS support team for help
            with your music distribution.
          </p>

          <Link to="/artist-pro/support" className="dashboard-card-link">
            Contact Support
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
