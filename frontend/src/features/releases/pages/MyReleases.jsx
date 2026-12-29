
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Disc3,
  Music2,
  Clock3,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  CalendarDays,
  Eye,
  Pencil,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { releases } from "../data/releases";

const filters = [
  "All Releases",
  "Draft",
  "In Review",
  "Approved",
  "Live",
  "Rejected",
];

function MyReleases() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("All Releases");
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const filteredReleases = useMemo(() => {
    return releases.filter((release) => {
      const matchesFilter =
        activeFilter === "All Releases" ||
        release.status === activeFilter;

      const matchesSearch =
        release.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        release.artist.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const stats = [
    {
      label: "Total Releases",
      value: releases.length,
      icon: Disc3,
      color: "purple",
    },
    {
      label: "Live Releases",
      value: releases.filter((r) => r.status === "Live").length,
      icon: CheckCircle2,
      color: "green",
    },
    {
      label: "Under Review",
      value: releases.filter((r) => r.status === "In Review").length,
      icon: Clock3,
      color: "orange",
    },
    {
      label: "Drafts",
      value: releases.filter((r) => r.status === "Draft").length,
      icon: Pencil,
      color: "blue",
    },
  ];

  const getStatusClass = (status) => {
    const classes = {
      Live: "release-status-live",
      "In Review": "release-status-review",
      Approved: "release-status-approved",
      Draft: "release-status-draft",
      Rejected: "release-status-rejected",
    };

    return classes[status] || "";
  };

  return (
    <div className="releases-page">
      {/* HEADER */}
      <div className="releases-header">
        <div>
          <span className="page-eyebrow">YOUR MUSIC LIBRARY</span>
          <h1>My Releases</h1>
          <p>Manage your music and track the status of your releases.</p>
        </div>

        <button
          className="release-upload-btn"
          onClick={() => navigate("/artist/upload")}
        >
          <Plus size={18} />
          Upload New Release
        </button>
      </div>

      {/* STATISTICS */}
      <div className="release-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="release-stat-card" key={stat.label}>
              <div className={`release-stat-icon ${stat.color}`}>
                <Icon size={20} />
              </div>

              <div>
                <h2>{stat.value.toString().padStart(2, "0")}</h2>
                <p>{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* RELEASES */}
      <div className="releases-container">
        <div className="releases-section-header">
          <div>
            <h2>Your Music</h2>
            <p>{filteredReleases.length} releases found</p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="release-toolbar">
          <div className="release-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search releases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="release-filter-label">
            <Filter size={16} />
            <span>Filter:</span>
          </div>
        </div>

        {/* FILTERS */}
        <div className="release-filter-tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* RELEASE LIST */}
        <div className="release-list">
          {filteredReleases.length > 0 ? (
            filteredReleases.map((release) => (
              <div className="release-item" key={release.id}>
                <div
                  className="release-artwork"
                  onClick={() =>
                    navigate(`/artist/releases/${release.id}`)
                  }
                >
                  {release.artwork ? (
                    <img src={release.artwork} alt={release.title} />
                  ) : (
                    <div className="release-artwork-placeholder">
                      <Music2 size={30} />
                    </div>
                  )}
                </div>

                <div className="release-main-info">
                  <h3>{release.title}</h3>
                  <p>{release.artist}</p>

                  <div className="release-meta">
                    <span>{release.type}</span>
                    <span className="meta-dot">•</span>
                    <span>{release.tracks.length} Tracks</span>
                    <span className="meta-dot">•</span>
                    <span>{release.genre}</span>
                  </div>
                </div>

                <div className="release-date">
                  <CalendarDays size={15} />
                  <span>
                    {new Date(
                      `${release.releaseDate}T00:00:00`
                    ).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <div className="release-status-wrapper">
                  <span
                    className={`release-status ${getStatusClass(
                      release.status
                    )}`}
                  >
                    {release.status === "Live" && (
                      <CheckCircle2 size={14} />
                    )}
                    {release.status === "In Review" && (
                      <Clock3 size={14} />
                    )}
                    {release.status === "Rejected" && (
                      <AlertCircle size={14} />
                    )}
                    {release.status}
                  </span>
                </div>

                {/* MORE OPTIONS */}
                <div className="release-actions">
                  <button
                    title="View release"
                    onClick={() =>
                      navigate(`/artist/releases/${release.id}`)
                    }
                  >
                    <Eye size={17} />
                  </button>

                  <div className="release-menu-wrapper">
                    <button
                      title="More options"
                      onClick={() =>
                        setOpenMenu(
                          openMenu === release.id ? null : release.id
                        )
                      }
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {openMenu === release.id && (
                      <div className="release-dropdown">
                        <button
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(
                              `/artist/releases/${release.id}`
                            );
                          }}
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        <button
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(
                              `/artist/releases/${release.id}/edit`
                            );
                          }}
                        >
                          <Pencil size={16} />
                          Update Release
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="releases-empty">
              <div className="empty-icon">
                <Disc3 size={30} />
              </div>

              <h3>No releases found</h3>
              <p>Try another search or select a different status.</p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveFilter("All Releases");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* INFORMATION */}
      <div className="releases-info">
        <div className="info-icon">
          <AlertCircle size={19} />
        </div>

        <div>
          <strong>Release status information</strong>
          <p>
            Your releases move through review, approval and distribution.
            Once delivered to music platforms, their status will show as Live.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyReleases;
