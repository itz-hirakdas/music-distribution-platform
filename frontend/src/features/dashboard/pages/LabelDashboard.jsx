
import {
  Users,
  Disc3,
  Upload,
  ChartNoAxesCombined,
  Wallet,
  FileMusic,
  ArrowUpRight,
  Building2,
  Music2,
  Radio,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Plus,
  Activity,
  Library,
  FileBarChart,
  Settings,
  Headphones,
  ShieldCheck,
  TrendingUp,
  CircleDollarSign,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";

const overviewItems = [
  {
    title: "Total Artists",
    value: "—",
    description: "Artists connected to your label",
    icon: Users,
    path: "/label/artists",
  },
  {
    title: "Total Releases",
    value: "—",
    description: "Music releases in your catalogue",
    icon: Disc3,
    path: "/label/releases",
  },
  {
    title: "Pending Reviews",
    value: "—",
    description: "Releases awaiting review",
    icon: Clock3,
    path: "/label/releases",
  },
  {
    title: "Distributed Releases",
    value: "—",
    description: "Successfully distributed releases",
    icon: Radio,
    path: "/label/catalog",
  },
];

const managementItems = [
  {
    title: "Artist Management",
    description:
      "Manage your roster, review artist information and organise your label's talent.",
    icon: Users,
    path: "/label/artists",
    action: "Manage artists",
  },
  {
    title: "Music Catalogue",
    description:
      "Keep track of albums, singles, EPs and music associated with your label.",
    icon: Library,
    path: "/label/catalog",
    action: "Open catalogue",
  },
  {
    title: "Release Management",
    description:
      "Monitor release submissions, review progress and distribution status.",
    icon: FileMusic,
    path: "/label/releases",
    action: "Manage releases",
  },
  {
    title: "Upload Music",
    description:
      "Start a new release submission with music and required release information.",
    icon: Upload,
    path: "/label/upload",
    action: "Upload release",
  },
  {
    title: "Analytics & Reports",
    description:
      "Review streaming performance and reporting information when available.",
    icon: ChartNoAxesCombined,
    path: "/label/reports",
    action: "View reports",
  },
  {
    title: "Earnings & Royalties",
    description:
      "Access financial statements, royalty information and payment records.",
    icon: Wallet,
    path: "/label/earnings",
    action: "View earnings",
  },
];

const quickActions = [
  {
    title: "Upload New Release",
    description: "Start submitting new music.",
    icon: Upload,
    path: "/label/upload",
  },
  {
    title: "Add or Manage Artists",
    description: "Open your artist management area.",
    icon: Users,
    path: "/label/artists",
  },
  {
    title: "View Catalogue",
    description: "Explore your label's music.",
    icon: Disc3,
    path: "/label/catalog",
  },
  {
    title: "Open Reports",
    description: "View label performance reports.",
    icon: FileBarChart,
    path: "/label/reports",
  },
];

function SectionHeading({ title, description, link, linkText }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      {link && (
        <Link to={link} className="dashboard-card-link">
          {linkText || "View all"}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, description, action, to }) {
  return (
    <div
      style={{
        padding: "30px 20px",
        textAlign: "center",
        border: "1px dashed var(--border, #333)",
        borderRadius: "14px",
        background: "var(--card-bg, rgba(255,255,255,0.02))",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          margin: "0 auto 14px",
          display: "grid",
          placeItems: "center",
          borderRadius: "13px",
          background: "var(--surface, rgba(255,255,255,0.06))",
        }}
      >
        <Icon size={22} />
      </div>

      <h3 style={{ margin: "0 0 7px", fontSize: "15px" }}>{title}</h3>

      <p
        style={{
          margin: "0 auto 16px",
          maxWidth: "430px",
          color: "var(--muted, #999)",
          fontSize: "13px",
        }}
      >
        {description}
      </p>

      {action && to && (
        <Link to={to} className="dashboard-card-link">
          {action}
          <ArrowUpRight size={15} />
        </Link>
      )}
    </div>
  );
}

export default function LabelDashboard() {
  const { user } = useAuth();

  const labelName = user?.name || "Label Account";

  return (
    <div className="dashboard-content">
      {/* Welcome */}
      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <Building2 size={15} />
            APD RECORDS · LABEL WORKSPACE
          </span>

          <h1>Welcome, {labelName}.</h1>

          <p>
            Your central workspace for managing artists, music releases,
            distribution, performance and label operations.
          </p>

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}
          >
            <Link to="/label/upload" className="primary-btn">
              <Plus size={17} />
              Create New Release
            </Link>

            <Link to="/label/artists" className="dashboard-card-link">
              <Users size={16} />
              Manage Artists
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <span className="dashboard-role-badge">
          <Building2 size={15} />
          Label Account
        </span>
      </section>

      {/* Overview */}
      <section className="dashboard-section">
        <SectionHeading
          title="Label Overview"
          description="A summary of your label's catalogue and operations."
        />

        <div className="dashboard-grid">
          {overviewItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="dashboard-card"
                key={item.title}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div className="dashboard-card-icon">
                    <Icon size={21} />
                  </div>
                  <ArrowUpRight size={17} opacity={0.55} />
                </div>

                <h3 style={{ fontSize: "28px", margin: "18px 0 5px" }}>
                  {item.value}
                </h3>

                <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>

                <p style={{ marginTop: "5px" }}>{item.description}</p>
              </Link>
            );
          })}
        </div>

        <p
          style={{
            color: "var(--muted, #999)",
            fontSize: "12px",
            marginTop: "12px",
          }}
        >
          Dashboard metrics will appear when the corresponding backend data
          becomes available.
        </p>
      </section>

      {/* Management */}
      <section className="dashboard-section">
        <SectionHeading
          title="Label Management"
          description="Everything you need to operate your music label."
        />

        <div className="dashboard-grid">
          {managementItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="dashboard-card"
                key={item.title}
                style={{ textDecoration: "none" }}
              >
                <div className="dashboard-card-icon">
                  <Icon size={22} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="dashboard-card-link">
                  {item.action}
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Release activity */}
      <section className="dashboard-section">
        <SectionHeading
          title="Release Activity"
          description="Keep track of your label's latest release submissions."
          link="/label/releases"
          linkText="All releases"
        />

        <EmptyState
          icon={Music2}
          title="No release activity available"
          description="Your submitted releases and their review, approval and distribution statuses will appear here."
          action="Submit a release"
          to="/label/upload"
        />
      </section>

      {/* Artist activity */}
      <section className="dashboard-section">
        <SectionHeading
          title="Artist Roster"
          description="Your label's associated artists and roster activity."
          link="/label/artists"
          linkText="Manage roster"
        />

        <EmptyState
          icon={Users}
          title="Your artist roster is waiting"
          description="Artist profiles and roster information will be displayed here when artists are connected to your label."
          action="Open artist management"
          to="/label/artists"
        />
      </section>

      {/* Distribution */}
      <section className="dashboard-section">
        <SectionHeading
          title="Distribution Overview"
          description="Monitor the distribution progress of your catalogue."
        />

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <Radio size={21} />
            </div>
            <h3>Platform Distribution</h3>
            <p>
              Distribution destinations and delivery status will be displayed
              here when release delivery data is available.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <CheckCircle2 size={21} />
            </div>
            <h3>Delivery Status</h3>
            <p>
              Track successful deliveries, processing releases and delivery
              issues from your catalogue.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <AlertCircle size={21} />
            </div>
            <h3>Release Issues</h3>
            <p>
              Review metadata problems, artwork issues and other release
              requirements when reported.
            </p>
          </div>
        </div>
      </section>

      {/* Analytics and earnings */}
      <section className="dashboard-section">
        <SectionHeading
          title="Performance & Finance"
          description="Your label's streaming and financial overview."
        />

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <TrendingUp size={21} />
            </div>
            <h3>Streaming Analytics</h3>
            <p>
              Streaming totals, platform performance, track insights and
              audience trends will appear when analytics data is connected.
            </p>
            <Link to="/label/reports" className="dashboard-card-link">
              Explore analytics
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">
              <CircleDollarSign size={21} />
            </div>
            <h3>Royalty Overview</h3>
            <p>
              Royalty statements, revenue breakdowns and payment information
              will be available when financial records are connected.
            </p>
            <Link to="/label/earnings" className="dashboard-card-link">
              Explore earnings
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="dashboard-section">
        <SectionHeading
          title="Quick Actions"
          description="Get to your most frequently used label tools."
        />

        <div className="dashboard-grid">
          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="dashboard-card"
                key={item.title}
                style={{ textDecoration: "none" }}
              >
                <div className="dashboard-card-icon">
                  <Icon size={21} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="dashboard-card-link">
                  Open
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Account information */}
      <section className="dashboard-section">
        <SectionHeading
          title="Label Account"
          description="Your APD RECORDS account information."
        />

        <div className="dashboard-card">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div className="dashboard-card-icon">
              <ShieldCheck size={24} />
            </div>

            <div style={{ flex: 1, minWidth: "180px" }}>
              <h3 style={{ margin: "0 0 5px" }}>{labelName}</h3>
              <p style={{ margin: 0 }}>{user?.email || "Email unavailable"}</p>
              <p style={{ margin: "5px 0 0" }}>
                Account role: Label
              </p>
            </div>

            <Link to="/label/settings" className="dashboard-card-link">
              Account settings
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
