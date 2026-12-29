
import { useMemo, useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronDown,
  Disc3,
  Globe2,
  Headphones,
  Music2,
  Play,
  Users,
} from "lucide-react";

import { releases } from "../data/releases";

const demoAnalytics = {
  all: {
    streams: 125800,
    listeners: 48200,
    revenue: 842.65,
    platforms: {
      Spotify: 45200,
      "Apple Music": 21400,
      "YouTube Music": 18700,
      Other: 40500,
    },
  },
};

const releaseAnalytics = {
  "PN-1001": {
    streams: 45200,
    listeners: 18400,
    revenue: 312.45,
    platforms: {
      Spotify: 22400,
      "Apple Music": 11200,
      "YouTube Music": 7600,
      Other: 4000,
    },
    tracks: [
      { title: "Midnight Dreams", streams: 45200 },
    ],
  },
  "PN-1002": {
    streams: 28600,
    listeners: 10900,
    revenue: 194.20,
    platforms: {
      Spotify: 9800,
      "Apple Music": 5200,
      "YouTube Music": 8100,
      Other: 5500,
    },
    tracks: [
      { title: "Lost In Music", streams: 17200 },
      { title: "Lost In Music (Reprise)", streams: 11400 },
    ],
  },
  "PN-1003": {
    streams: 0,
    listeners: 0,
    revenue: 0,
    platforms: {
      Spotify: 0,
      "Apple Music": 0,
      "YouTube Music": 0,
      Other: 0,
    },
    tracks: [],
  },
  "PN-1004": {
    streams: 32100,
    listeners: 12600,
    revenue: 218.50,
    platforms: {
      Spotify: 12600,
      "Apple Music": 5400,
      "YouTube Music": 8100,
      Other: 6000,
    },
    tracks: [
      { title: "Broken Heart", streams: 32100 },
    ],
  },
  "PN-1005": {
    streams: 19900,
    listeners: 6300,
    revenue: 117.50,
    platforms: {
      Spotify: 10400,
      "Apple Music": 3200,
      "YouTube Music": 4900,
      Other: 1400,
    },
    tracks: [
      { title: "Summer Vibes", streams: 19900 },
    ],
  },
};

const platformIcons = {
  Spotify: Headphones,
  "Apple Music": Music2,
  "YouTube Music": Play,
  Other: Globe2,
};

const platformColors = {
  Spotify: "#1ed760",
  "Apple Music": "#f26b8a",
  "YouTube Music": "#ff5252",
  Other: "#a78bfa",
};

const chartValues = {
  "7 days": [24, 38, 31, 55, 43, 69, 82],
  "30 days": [22, 35, 29, 46, 38, 57, 48, 68, 53, 76, 61, 84],
  "90 days": [18, 28, 25, 42, 35, 50, 45, 62, 54, 73, 65, 88],
  "12 months": [20, 32, 27, 44, 38, 53, 47, 66, 57, 75, 68, 90],
};

function formatNumber(number) {
  return new Intl.NumberFormat("en-IN").format(number || 0);
}

function Analytics() {
  const [selectedRelease, setSelectedRelease] = useState("all");
  const [dateRange, setDateRange] = useState("30 days");
  const [selectedPlatform, setSelectedPlatform] = useState("All Platforms");

  const currentAnalytics = useMemo(() => {
    if (selectedRelease === "all") return demoAnalytics.all;

    return (
      releaseAnalytics[selectedRelease] || {
        streams: 0,
        listeners: 0,
        revenue: 0,
        platforms: {
          Spotify: 0,
          "Apple Music": 0,
          "YouTube Music": 0,
          Other: 0,
        },
        tracks: [],
      }
    );
  }, [selectedRelease]);

  const totalPlatformStreams = Object.values(
    currentAnalytics.platforms
  ).reduce((total, value) => total + value, 0);

  const platformData = Object.entries(currentAnalytics.platforms).map(
    ([name, streams]) => ({
      name,
      streams,
      percentage:
        totalPlatformStreams > 0
          ? (streams / totalPlatformStreams) * 100
          : 0,
    })
  );

  const visiblePlatforms =
    selectedPlatform === "All Platforms"
      ? platformData
      : platformData.filter((platform) => platform.name === selectedPlatform);

  const selectedReleaseInfo =
    selectedRelease === "all"
      ? null
      : releases.find(
          (release) => String(release.id) === String(selectedRelease)
        );

  const chartData = chartValues[dateRange] || chartValues["30 days"];

  const chartMax = Math.max(...chartData, 1);

  const tracks =
    selectedRelease === "all"
      ? releases.flatMap((release) => {
          const analytics = releaseAnalytics[release.id];

          return (analytics?.tracks || []).map((track) => ({
            ...track,
            releaseTitle: release.title,
          }));
        })
      : currentAnalytics.tracks.map((track) => ({
          ...track,
          releaseTitle: selectedReleaseInfo?.title || "",
        }));

  const sortedTracks = [...tracks]
    .sort((a, b) => b.streams - a.streams)
    .slice(0, 5);

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <span className="analytics-eyebrow">PULSENOTE INSIGHTS</span>
          <h1>Analytics</h1>
          <p>Understand how your music is performing across platforms.</p>
        </div>

        <div className="analytics-demo-label">
          <Activity size={14} />
          Demo Data
        </div>
      </div>

      {/* FILTERS */}
      <div className="analytics-toolbar">
        <div className="analytics-release-select">
          <Disc3 size={17} />

          <select
            value={selectedRelease}
            onChange={(e) => setSelectedRelease(e.target.value)}
          >
            <option value="all">All Releases</option>

            {releases.map((release) => (
              <option key={release.id} value={release.id}>
                {release.title}
              </option>
            ))}
          </select>

          <ChevronDown size={15} />
        </div>

        <div className="analytics-date-select">
          <CalendarDays size={16} />

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option>7 days</option>
            <option>30 days</option>
            <option>90 days</option>
            <option>12 months</option>
          </select>

          <ChevronDown size={15} />
        </div>
      </div>

      {selectedReleaseInfo && (
        <div className="analytics-selected-release">
          <div className="analytics-release-art">
            {selectedReleaseInfo.artwork ? (
              <img
                src={selectedReleaseInfo.artwork}
                alt={selectedReleaseInfo.title}
              />
            ) : (
              <Disc3 size={30} />
            )}
          </div>

          <div>
            <span>RELEASE ANALYTICS</span>
            <h2>{selectedReleaseInfo.title}</h2>
            <p>
              {selectedReleaseInfo.artist} · {selectedReleaseInfo.type}
            </p>
          </div>

          <div className="analytics-release-status">
            {selectedReleaseInfo.status}
          </div>
        </div>
      )}

      {/* OVERVIEW CARDS */}
      <div className="analytics-stats-grid">
        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Total Streams</span>
            <div className="analytics-stat-icon purple">
              <Play size={18} />
            </div>
          </div>
          <h2>{formatNumber(currentAnalytics.streams)}</h2>
          <div className="analytics-stat-footer">
            <ArrowUpRight size={14} />
            <span>Demo performance data</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Listeners</span>
            <div className="analytics-stat-icon blue">
              <Users size={18} />
            </div>
          </div>
          <h2>{formatNumber(currentAnalytics.listeners)}</h2>
          <div className="analytics-stat-footer neutral">
            <Users size={14} />
            <span>Unique listeners</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Estimated Revenue</span>
            <div className="analytics-stat-icon green">
              <BarChart3 size={18} />
            </div>
          </div>
          <h2>₹{currentAnalytics.revenue.toFixed(2)}</h2>
          <div className="analytics-stat-footer neutral">
            <Activity size={14} />
            <span>Illustrative estimate</span>
          </div>
        </div>

        <div className="analytics-stat-card">
          <div className="analytics-stat-top">
            <span>Active Platforms</span>
            <div className="analytics-stat-icon orange">
              <Globe2 size={18} />
            </div>
          </div>
          <h2>
            {
              platformData.filter((platform) => platform.streams > 0).length
            }
          </h2>
          <div className="analytics-stat-footer neutral">
            <Disc3 size={14} />
            <span>Platforms with streams</span>
          </div>
        </div>
      </div>

      {/* STREAM CHART */}
      <section className="analytics-panel">
        <div className="analytics-panel-header">
          <div>
            <h2>Streaming Performance</h2>
            <p>Illustrative stream activity over time.</p>
          </div>

          <span className="analytics-chart-period">{dateRange}</span>
        </div>

        <div className="analytics-chart">
          <div className="analytics-chart-y-axis">
            <span>100</span>
            <span>75</span>
            <span>50</span>
            <span>25</span>
            <span>0</span>
          </div>

          <div className="analytics-chart-content">
            <div className="analytics-chart-grid">
              {[0, 1, 2, 3, 4].map((item) => (
                <div key={item} />
              ))}
            </div>

            <div className="analytics-chart-bars">
              {chartData.map((value, index) => (
                <div className="analytics-chart-column" key={index}>
                  <div
                    className="analytics-chart-bar"
                    style={{
                      height: `${(value / chartMax) * 88}%`,
                    }}
                    title={`Demo activity: ${value}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="analytics-chart-x-axis">
          {dateRange === "7 days"
            ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (label) => <span key={label}>{label}</span>
              )
            : ["Start", "Period 1", "Period 2", "Period 3", "End"].map(
                (label) => <span key={label}>{label}</span>
              )}
        </div>
      </section>

      {/* PLATFORM ANALYTICS */}
      <section className="analytics-panel">
        <div className="analytics-panel-header">
          <div>
            <h2>Platform Performance</h2>
            <p>See where your music is being streamed.</p>
          </div>
        </div>

        <div className="analytics-platform-filter">
          {["All Platforms", "Spotify", "Apple Music", "YouTube Music", "Other"].map(
            (platform) => (
              <button
                key={platform}
                className={
                  selectedPlatform === platform ? "active" : ""
                }
                onClick={() => setSelectedPlatform(platform)}
              >
                {platform}
              </button>
            )
          )}
        </div>

        <div className="analytics-platform-list">
          {visiblePlatforms.map((platform) => {
            const Icon = platformIcons[platform.name];

            return (
              <div className="analytics-platform-row" key={platform.name}>
                <div className="analytics-platform-info">
                  <div
                    className="analytics-platform-icon"
                    style={{ color: platformColors[platform.name] }}
                  >
                    <Icon size={19} />
                  </div>

                  <div>
                    <strong>{platform.name}</strong>
                    <span>{platform.percentage.toFixed(1)}% of streams</span>
                  </div>
                </div>

                <div className="analytics-platform-progress">
                  <div
                    style={{
                      width: `${platform.percentage}%`,
                      background: platformColors[platform.name],
                    }}
                  />
                </div>

                <strong className="analytics-platform-number">
                  {formatNumber(platform.streams)}
                </strong>
              </div>
            );
          })}
        </div>
      </section>

      {/* TRACK PERFORMANCE */}
      <section className="analytics-panel">
        <div className="analytics-panel-header">
          <div>
            <h2>Top Performing Tracks</h2>
            <p>
              {selectedRelease === "all"
                ? "Your most streamed tracks across releases."
                : "Track performance for this release."}
            </p>
          </div>
        </div>

        {sortedTracks.length > 0 ? (
          <div className="analytics-track-list">
            {sortedTracks.map((track, index) => (
              <div className="analytics-track-row" key={`${track.title}-${index}`}>
                <div className="analytics-track-rank">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="analytics-track-icon">
                  <Music2 size={18} />
                </div>

                <div className="analytics-track-info">
                  <strong>{track.title}</strong>
                  <span>{track.releaseTitle}</span>
                </div>

                <div className="analytics-track-streams">
                  <strong>{formatNumber(track.streams)}</strong>
                  <span>Streams</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="analytics-empty">
            <Music2 size={28} />
            <h3>No track analytics available</h3>
            <p>There are no demo stream records for this release yet.</p>
          </div>
        )}
      </section>

      <div className="analytics-disclaimer">
        <Activity size={15} />
        <p>
          Demo analytics only. Actual streams, listeners, platform reports
          and revenue will be displayed after connecting PulseNote to
          verified distribution partner reports.
        </p>
      </div>
    </div>
  );
}

export default Analytics;
