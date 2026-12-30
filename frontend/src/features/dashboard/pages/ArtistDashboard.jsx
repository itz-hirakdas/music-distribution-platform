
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
  Crown,
  Sparkles,
  Headphones,
  ChartNoAxesCombined,
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import StreamsChart from "../components/StreamsChart";

const stats = [
  {
    title: "Total Streams",
    value: "248,590",
    change: "+18.6%",
    icon: Play,
    color: "violet",
    description: "Compared to last month",
  },
  {
    title: "Total Releases",
    value: "24",
    change: "+3 this month",
    icon: Disc3,
    color: "blue",
    description: "Across all platforms",
  },
  {
    title: "Estimated Earnings",
    value: "₹18,450",
    change: "+12.8%",
    icon: Wallet,
    color: "green",
    description: "Current estimated balance",
  },
  {
    title: "Pending Releases",
    value: "02",
    change: "Needs attention",
    icon: Clock3,
    color: "orange",
    description: "Awaiting review or action",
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
    streams: "—",
    status: "In Review",
    artwork: "artwork-two",
  },
  {
    title: "Summer Nights EP",
    type: "EP",
    date: "20 Dec 2026",
    streams: "—",
    status: "Action Needed",
    artwork: "artwork-three",
  },
];

function ArtistDashboard() {
  const { user } = useAuth();
  const isArtistPro = user?.role === "artist_pro";

  return (
    <div className="dashboard-content editorial-dashboard">

      {/* Welcome section */}
      <section className="welcome-section editorial-welcome">
        <div className="welcome-copy">
          <p className="welcome-label">
            {isArtistPro ? (
              <>
                <Crown size={14} style={{ display: "inline", marginRight: 7 }} />
                APD RECORDS · ARTIST PRO
              </>
            ) : (
              "YOUR CREATIVE SPACE"
            )}
          </p>

          <h1>
            {isArtistPro ? (
              <>
                Take your music.
                <br />
                <span>Further.</span>
              </>
            ) : (
              <>
                Your music.
                <br />
                Your <span>journey.</span>
              </>
            )}
          </h1>

          <p className="welcome-description">
            {isArtistPro
              ? "Welcome to your enhanced artist workspace. Manage your catalogue, explore performance insights and track your music business."
              : "An overview of your releases, streaming performance and earnings with APD Records."}
          </p>
        </div>

        <Link
          to="/artist/upload"
          className="primary-button upload-shimmer-button editorial-upload-button"
        >
          <Upload size={17} />
          Upload New Release
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* Artist Pro feature panel */}
      {isArtistPro && (
        <section className="dashboard-panel pro-overview-panel">
          <div className="panel-header">
            <div>
              <p className="editorial-section-label">
                <Sparkles size={13} style={{ display: "inline", marginRight: 6 }} />
                YOUR PRO WORKSPACE
              </p>
              <h2>More control over your music career.</h2>
              <p>
                Your enhanced tools and dedicated workspace.
              </p>
            </div>
          </div>

          <div className="quick-actions-grid">
            <Link to="/artist/analytics" className="quick-action">
              <div className="quick-action-icon violet">
                <ChartNoAxesCombined size={20} />
              </div>
              <span>Advanced Analytics</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link to="/artist/earnings" className="quick-action">
              <div className="quick-action-icon green">
                <Wallet size={20} />
              </div>
              <span>Royalty Insights</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link to="/artist/support" className="quick-action">
              <div className="quick-action-icon blue">
                <Headphones size={20} />
              </div>
              <span>Artist Support</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link to="/artist/profile" className="quick-action">
              <div className="quick-action-icon violet">
                <ShieldCheck size={20} />
              </div>
              <span>Artist Identity</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      )}

      {/* Statistics */}
      <section className="stats-grid editorial-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <article
              className={`stat-card editorial-stat-card editorial-stat-${index + 1}`}
              key={stat.title}
            >
              <div className="stat-card-top">
                <span>{stat.title}</span>

                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={19} strokeWidth={1.7} />
                </div>
              </div>

              <h2>{stat.value}</h2>

              <p className={`stat-change ${stat.color}`}>
                <TrendingUp size={14} />
                {stat.change}
              </p>

              <span className="stat-description">
                {stat.description}
              </span>
            </article>
          );
        })}
      </section>

      {/* Streaming analytics */}
      <section className="editorial-chart-section">
        <StreamsChart />
      </section>

      {/* Recent releases */}
      <section className="dashboard-panel releases-panel editorial-releases-panel">
        <div className="panel-header">
          <div>
            <p className="editorial-section-label">
              YOUR CATALOGUE
            </p>

            <h2>Recent Releases</h2>

            <p>
              The latest music from your artist catalogue.
            </p>
          </div>

          <Link
            to="/artist/releases"
            className="text-button"
          >
            View all releases
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="release-list">
          {releases.map((release) => (
            <article
              className="release-row editorial-release-row"
              key={release.title}
            >
              <div className={`release-artwork ${release.artwork}`}>
                <Music2 size={25} strokeWidth={1.5} />
              </div>

              <div className="release-details">
                <strong>{release.title}</strong>

                <span>
                  {release.type} · {release.date}
                </span>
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
                {release.status === "Action Needed" && <AlertCircle size={13} />}

                {release.status}
              </div>

              <button
                className="more-button"
                type="button"
                aria-label={`More options for ${release.title}`}
              >
                <MoreHorizontal size={19} />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Quick actions */}
      {!isArtistPro && (
        <section className="dashboard-panel quick-actions-panel editorial-quick-actions">
          <div className="panel-header">
            <div>
              <p className="editorial-section-label">
                WORKSPACE SHORTCUTS
              </p>

              <h2>Quick Actions</h2>

              <p>
                Everything you need to manage your music.
              </p>
            </div>
          </div>

          <div className="quick-actions-grid">
            <Link to="/artist/upload" className="quick-action">
              <div className="quick-action-icon violet">
                <Upload size={20} />
              </div>
              <span>Upload a Release</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link to="/artist/releases" className="quick-action">
              <div className="quick-action-icon blue">
                <Disc3 size={20} />
              </div>
              <span>My Releases</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link to="/artist/earnings" className="quick-action">
              <div className="quick-action-icon green">
                <Wallet size={20} />
              </div>
              <span>View Earnings</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      )}

      <div className="editorial-dashboard-footer">
        <span>APD RECORDS</span>
        <span>
          {isArtistPro
            ? "ARTIST PRO · INDEPENDENT MUSIC. GLOBAL REACH."
            : "INDEPENDENT MUSIC. GLOBAL REACH."}
        </span>
      </div>

    </div>
  );
}

export default ArtistDashboard;
