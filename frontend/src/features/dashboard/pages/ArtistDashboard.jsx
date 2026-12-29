
import {
  Upload,
  Music2,
  Disc3,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal,
  Play,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import StreamsChart from "../components/../components/StreamsChart";

const stats = [
  {
    title: "Total Streams",
    value: "248,590",
    change: "+18.6%",
    icon: Play,
    color: "violet",
  },
  {
    title: "Total Releases",
    value: "24",
    change: "+3 this month",
    icon: Disc3,
    color: "blue",
  },
  {
    title: "Estimated Earnings",
    value: "â‚¹18,450",
    change: "+12.8%",
    icon: Wallet,
    color: "green",
  },
  {
    title: "Pending Releases",
    value: "02",
    change: "Needs attention",
    icon: Clock3,
    color: "orange",
  },
];

const releases = [
  {
    title: "Midnight Dreams",
    type: "Single",
    date: "12 Dec 2026",
    streams: "84,290",
    status: "Live",
    artwork: "artwork-one",
  },
  {
    title: "Lost Without You",
    type: "Single",
    date: "18 Dec 2026",
    streams: "â€”",
    status: "In Review",
    artwork: "artwork-two",
  },
  {
    title: "Summer Nights EP",
    type: "EP",
    date: "20 Dec 2026",
    streams: "â€”",
    status: "Action Needed",
    artwork: "artwork-three",
  },
];

function ArtistDashboard() {
  return (
    <div className="dashboard-content">
      <section className="welcome-section">
        <div>
          <p className="welcome-label">ARTIST WORKSPACE</p>
          <h1>
            Welcome back, Artist <span>âœ¦</span>
          </h1>
          <p className="welcome-description">
            Here's what's happening with your music today.
          </p>
        </div>

        <button
        className="primary-button upload-shimmer-button"
        onClick={() => (window.location.href = "/artist/upload")}
        >
          <Upload size={17} />
          Upload New Release
        </button>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-card-top">
                <span>{stat.title}</span>
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <h2>{stat.value}</h2>

              <p className={`stat-change ${stat.color}`}>
                <TrendingUp size={14} />
                {stat.change}
              </p>
            </div>
          );
        })}
      </section>

      <StreamsChart />

      <section className="dashboard-panel releases-panel">
        <div className="panel-header">
          <div>
            <h2>Recent Releases</h2>
            <p>Keep track of your latest music releases.</p>
          </div>

          <button className="text-button">
            View all <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="release-list">
          {releases.map((release) => (
            <div className="release-row" key={release.title}>
              <div className={`release-artwork ${release.artwork}`}>
                <Music2 size={25} />
              </div>

              <div className="release-details">
                <strong>{release.title}</strong>
                <span>{release.type} Â· {release.date}</span>
              </div>

              <div className="release-streams">
                <strong>{release.streams}</strong>
                <span>Streams</span>
              </div>

              <div
                className={`release-status ${
                  release.status === "Live"
                    ? "status-live"
                    : release.status === "In Review"
                    ? "status-review"
                    : "status-action"
                }`}
              >
                {release.status === "Live" && <CheckCircle2 size={13} />}
                {release.status === "In Review" && <Clock3 size={13} />}
                {release.status === "Action Needed" && (
                  <AlertCircle size={13} />
                )}
                {release.status}
              </div>

              <button className="more-button" aria-label="More options">
                <MoreHorizontal size={19} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="dashboard-panel quick-actions-panel">
        <div className="panel-header">
          <div>
            <h2>Quick Actions</h2>
            <p>Everything you need to manage your music.</p>
          </div>
        </div>

        <div className="quick-actions-grid">
          <button className="quick-action">
            <div className="quick-action-icon violet">
              <Upload size={20} />
            </div>
            <span>Upload a Release</span>
            <ArrowUpRight size={16} />
          </button>

          <button className="quick-action">
            <div className="quick-action-icon blue">
              <Disc3 size={20} />
            </div>
            <span>My Releases</span>
            <ArrowUpRight size={16} />
          </button>

          <button className="quick-action">
            <div className="quick-action-icon green">
              <Wallet size={20} />
            </div>
            <span>View Earnings</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default ArtistDashboard;

