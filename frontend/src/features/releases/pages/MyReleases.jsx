
import { useCallback, useEffect, useMemo, useState } from "react";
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
  RefreshCw,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../services/api";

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
  const location = useLocation();

  const dashboardPath = location.pathname.startsWith("/artist-pro")
    ? "/artist-pro"
    : "/artist";

  const [releases, setReleases] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All Releases");
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReleases = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/releases/my-releases");

      if (!response.success) {
        throw new Error(response.message || "Unable to load releases.");
      }

      setReleases(
        Array.isArray(response.releases) ? response.releases : []
      );
    } catch (err) {
      setError(err.message || "Unable to load your releases.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReleases();
  }, [fetchReleases]);

  const filteredReleases = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return releases.filter((release) => {
      const matchesFilter =
        activeFilter === "All Releases" ||
        release.status === activeFilter;

      const matchesSearch =
        (release.title || "").toLowerCase().includes(query) ||
        (release.artist || "").toLowerCase().includes(query) ||
        (release.releaseCode || "").toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [releases, activeFilter, searchTerm]);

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

  const formatDate = (date) => {
    if (!date) return "Not scheduled";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not scheduled";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Supabase bucket is private, so use the signed URL returned by backend.
  const getArtwork = (release) => {
    if (typeof release.artwork === "string") {
      return release.artwork.startsWith("http")
        ? release.artwork
        : "";
    }

    return (
      release.artwork?.signedUrl ||
      (release.artwork?.url?.startsWith("http")
        ? release.artwork.url
        : "")
    );
  };

  const openRelease = (release) => {
    if (!release._id) return;

    navigate(`${dashboardPath}/releases/${release._id}`);
  };

  const openEdit = (release) => {
    if (!release._id) return;

    navigate(`${dashboardPath}/releases/${release._id}/edit`);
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
          onClick={() => navigate(`${dashboardPath}/upload`)}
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
            <p>
              {loading
                ? "Loading releases..."
                : `${filteredReleases.length} releases found`}
            </p>
          </div>

          <button
            type="button"
            title="Refresh releases"
            onClick={fetchReleases}
            disabled={loading}
          >
            <RefreshCw size={17} />
          </button>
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

        {/* LOADING */}
        {loading && (
          <div className="releases-empty">
            <RefreshCw size={28} />
            <h3>Loading your releases</h3>
            <p>Connecting to your music library...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="releases-empty">
            <div className="empty-icon">
              <AlertCircle size={30} />
            </div>

            <h3>Unable to load releases</h3>
            <p>{error}</p>

            <button onClick={fetchReleases}>Try Again</button>
          </div>
        )}

        {/* RELEASE LIST */}
        {!loading && !error && (
          <div className="release-list">
            {filteredReleases.length > 0 ? (
              filteredReleases.map((release) => {
                const artwork = getArtwork(release);

                const trackCount = Array.isArray(release.tracks)
                  ? release.tracks.length
                  : 0;

                return (
                  <div className="release-item" key={release._id}>
                    <div
                      className="release-artwork"
                      onClick={() => openRelease(release)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openRelease(release);
                        }
                      }}
                    >
                      {artwork ? (
                        <img
                          src={artwork}
                          alt={release.title || "Release artwork"}
                          loading="lazy"
                        />
                      ) : (
                        <div className="release-artwork-placeholder">
                          <Music2 size={30} />
                        </div>
                      )}
                    </div>

                    <div className="release-main-info">
                      <h3>{release.title || "Untitled Release"}</h3>
                      <p>{release.artist || "Unknown Artist"}</p>

                      <div className="release-meta">
                        <span>{release.type || "Release"}</span>
                        <span className="meta-dot">•</span>
                        <span>{trackCount} Tracks</span>
                        <span className="meta-dot">•</span>
                        <span>{release.genre || "Genre not set"}</span>
                      </div>

                      {release.releaseCode && (
                        <small>{release.releaseCode}</small>
                      )}
                    </div>

                    <div className="release-date">
                      <CalendarDays size={15} />
                      <span>{formatDate(release.releaseDate)}</span>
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

                        {release.status || "Unknown"}
                      </span>
                    </div>

                    {/* MORE OPTIONS */}
                    <div className="release-actions">
                      <button
                        title="View release"
                        onClick={() => openRelease(release)}
                      >
                        <Eye size={17} />
                      </button>

                      <div className="release-menu-wrapper">
                        <button
                          title="More options"
                          onClick={() =>
                            setOpenMenu(
                              openMenu === release._id
                                ? null
                                : release._id
                            )
                          }
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === release._id && (
                          <div className="release-dropdown">
                            <button
                              onClick={() => {
                                setOpenMenu(null);
                                openRelease(release);
                              }}
                            >
                              <Eye size={16} />
                              View Details
                            </button>

                            <button
                              onClick={() => {
                                setOpenMenu(null);
                                openEdit(release);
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
                );
              })
            ) : (
              <div className="releases-empty">
                <div className="empty-icon">
                  <Disc3 size={30} />
                </div>

                <h3>
                  {releases.length === 0
                    ? "No releases yet"
                    : "No releases found"}
                </h3>

                <p>
                  {releases.length === 0
                    ? "Your submitted releases will appear here."
                    : "Try another search or select a different status."}
                </p>

                {releases.length === 0 ? (
                  <button
                    onClick={() => navigate(`${dashboardPath}/upload`)}
                  >
                    Upload Your First Release
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setActiveFilter("All Releases");
                    }}
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>
        )}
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
