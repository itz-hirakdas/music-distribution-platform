
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Music2,
  CalendarDays,
  Disc3,
  UserRound,
  Copyright,
  Hash,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Globe,
  Pencil,
  AudioLines,
  FileMusic,
  Languages,
  RefreshCw,
  Play,
} from "lucide-react";

import api from "../../../services/api";

function InfoItem({ label, value }) {
  return (
    <div className="detail-info-item">
      <span>{label}</span>
      <strong>{value || "Not provided"}</strong>
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="release-detail-card">
      <div className="detail-card-heading">
        <div className="detail-heading-icon">
          <Icon size={19} />
        </div>
        <h2>{title}</h2>
      </div>

      <div className="detail-card-content">{children}</div>
    </section>
  );
}

function formatDate(date) {
  if (!date) return "Not provided";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not provided";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

const statusClass = {
  Live: "release-status-live",
  "In Review": "release-status-review",
  Approved: "release-status-approved",
  Draft: "release-status-draft",
  Rejected: "release-status-rejected",
};

const statusIcon = {
  Live: CheckCircle2,
  "In Review": Clock3,
  Approved: CheckCircle2,
  Draft: FileMusic,
  Rejected: AlertCircle,
};

function ReleaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath = location.pathname.startsWith("/artist-pro")
    ? "/artist-pro"
    : "/artist";

  const [release, setRelease] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRelease = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/releases/${id}`);

      if (!response.success || !response.release) {
        throw new Error(response.message || "Release not found.");
      }

      setRelease(response.release);
    } catch (err) {
      setError(err.message || "Unable to load release details.");
      setRelease(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRelease();
  }, [fetchRelease]);

  const goBack = () => {
    navigate(`${dashboardPath}/releases`);
  };

  if (loading) {
    return (
      <div className="release-not-found">
        <RefreshCw size={35} />
        <h2>Loading Release</h2>
        <p>Retrieving your release information...</p>
      </div>
    );
  }

  if (error || !release) {
    return (
      <div className="release-not-found">
        <AlertCircle size={45} />
        <h2>Unable to Load Release</h2>
        <p>{error || "This release may not exist or may have been removed."}</p>

        <button onClick={fetchRelease}>
          <RefreshCw size={17} />
          Try Again
        </button>

        <button onClick={goBack}>
          <ArrowLeft size={17} />
          Back to My Releases
        </button>
      </div>
    );
  }

  const tracks = Array.isArray(release.tracks)
    ? release.tracks
    : [];

  const credits = release.credits || {};
  const copyright = release.copyright || {};
  const identifiers = release.identifiers || {};
  const distribution = release.distribution || {};

  const primaryArtists = Array.isArray(release.primaryArtists)
    ? release.primaryArtists
    : [];

  const platforms = Array.isArray(distribution.platforms)
    ? distribution.platforms
    : [];

  const StatusIcon = statusIcon[release.status] || Clock3;

  const artwork =
    release.artwork?.signedUrl ||
    (release.artwork?.url?.startsWith("http")
      ? release.artwork.url
      : "");

  const editRelease = () => {
    navigate(`${dashboardPath}/releases/${release._id}/edit`);
  };

  return (
    <div className="release-details-page">
      {/* TOP NAVIGATION */}
      <div className="details-topbar">
        <button
          className="details-back-btn"
          onClick={goBack}
        >
          <ArrowLeft size={18} />
          Back to My Releases
        </button>

        <span className="release-id-label">
          Release ID: {release.releaseCode || release._id}
        </span>
      </div>

      {/* HERO */}
      <div className="release-detail-hero">
        <div className="detail-hero-artwork">
          {artwork ? (
            <img
              src={artwork}
              alt={release.title}
            />
          ) : (
            <div className="detail-artwork-placeholder">
              <Music2 size={65} />
              <span>APD RECORDS</span>
            </div>
          )}
        </div>

        <div className="detail-hero-content">
          <span className="detail-eyebrow">
            RELEASE INFORMATION
          </span>

          <h1>{release.title}</h1>

          {release.version && (
            <p className="detail-version">{release.version}</p>
          )}

          <div className="detail-artist">
            <UserRound size={16} />
            {release.artist || "Unknown Artist"}
          </div>

          <div className="detail-hero-meta">
            <span>{release.type || "Release"}</span>
            <span>•</span>
            <span>{release.genre || "Genre not set"}</span>
            <span>•</span>
            <span>{tracks.length} Tracks</span>
          </div>

          <div className="detail-hero-bottom">
            <span
              className={`release-status ${statusClass[release.status] || ""}`}
            >
              <StatusIcon size={15} />
              {release.status || "Unknown"}
            </span>

            <button
              className="detail-update-btn"
              onClick={editRelease}
            >
              <Pencil size={16} />
              Update Release
            </button>
          </div>
        </div>
      </div>

      {/* STATUS INFORMATION */}
      <div className="detail-status-banner">
        <div className="detail-status-icon">
          <StatusIcon size={21} />
        </div>

        <div>
          <strong>
            Release Status: {release.status || "Unknown"}
          </strong>

          <p>
            {release.reviewMessage ||
              (release.status === "Live"
                ? "Your release is live and available through the listed distribution platforms."
                : release.status === "Approved"
                  ? "Your release has been approved and is awaiting distribution."
                  : release.status === "Draft"
                    ? "This release is saved as a draft and has not been submitted for review."
                    : release.status === "Rejected"
                      ? "This release requires changes before it can proceed."
                      : "Your release is currently being reviewed by the APD Records team.")}
          </p>
        </div>
      </div>

      {/* ALBUM DETAILS */}
      <Section icon={Disc3} title="Album Details">
        <div className="detail-info-grid">
          <InfoItem label="Release Title" value={release.title} />
          <InfoItem label="Release Version" value={release.version} />
          <InfoItem label="Release Type" value={release.type} />
          <InfoItem label="Record Label" value={release.label} />
          <InfoItem label="Primary Genre" value={release.genre} />
          <InfoItem label="Sub Genre" value={release.subGenre} />
          <InfoItem label="Language" value={release.language} />
          <InfoItem
            label="Release Code"
            value={release.releaseCode}
          />
        </div>
      </Section>

      {/* ARTISTS AND CREDITS */}
      <Section icon={UserRound} title="Artists & Credits">
        <div className="detail-info-grid">
          <InfoItem
            label="Primary Artists"
            value={primaryArtists.join(", ")}
          />

          <InfoItem
            label="Main Artist"
            value={release.artist}
          />

          <InfoItem
            label="Composers"
            value={(credits.composers || []).join(", ")}
          />

          <InfoItem
            label="Lyricists"
            value={(credits.lyricists || []).join(", ")}
          />

          <InfoItem
            label="Producers"
            value={(credits.producers || []).join(", ")}
          />
        </div>
      </Section>

      {/* TRACK LIST */}
      <Section
        icon={AudioLines}
        title={`Track Listing (${tracks.length})`}
      >
        {tracks.length > 0 ? (
          <div className="detail-track-list">
            {tracks.map((track, index) => {
              const audioUrl =
                track.audio?.signedUrl ||
                (track.audio?.url?.startsWith("http")
                  ? track.audio.url
                  : "");

              return (
                <div
                  className="detail-track-item"
                  key={track._id || index}
                >
                  <div className="detail-track-number">
                    {String(track.trackNumber || index + 1).padStart(2, "0")}
                  </div>

                  <div className="detail-track-icon">
                    <Music2 size={19} />
                  </div>

                  <div className="detail-track-info">
                    <strong>{track.title}</strong>

                    <span>
                      {track.artist || release.artist}
                      {track.version ? ` · ${track.version}` : ""}
                    </span>

                    {track.isrc && (
                      <small>ISRC: {track.isrc}</small>
                    )}
                  </div>

                  <div className="detail-track-duration">
                    {track.duration || "--:--"}
                  </div>

                  <span className="detail-track-explicit">
                    {track.explicit || "Not specified"}
                  </span>

                  {audioUrl && (
                    <div className="detail-track-player">
                      <audio
                        controls
                        preload="none"
                        src={audioUrl}
                      >
                        Your browser does not support audio playback.
                      </audio>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="detail-no-data">
            <Music2 size={25} />
            <p>Track information is not available yet.</p>
          </div>
        )}
      </Section>

      {/* RELEASE SCHEDULE */}
      <Section icon={CalendarDays} title="Release Schedule">
        <div className="detail-info-grid">
          <InfoItem
            label="Digital Release Date"
            value={formatDate(release.releaseDate)}
          />

          <InfoItem
            label="Original Release Date"
            value={formatDate(release.originalReleaseDate)}
          />

          <InfoItem
            label="Preorder Date"
            value={formatDate(release.preorderDate)}
          />

          <InfoItem
            label="Submitted Date"
            value={formatDate(release.submittedAt)}
          />
        </div>
      </Section>

      {/* COPYRIGHT */}
      <Section icon={Copyright} title="Copyright Information">
        <div className="detail-info-grid">
          <InfoItem
            label="C Line Owner"
            value={copyright.cLineOwner}
          />

          <InfoItem
            label="C Line Year"
            value={copyright.cLineYear}
          />

          <InfoItem
            label="P Line Owner"
            value={copyright.pLineOwner}
          />

          <InfoItem
            label="P Line Year"
            value={copyright.pLineYear}
          />
        </div>
      </Section>

      {/* IDENTIFIERS */}
      <Section icon={Hash} title="Release Identifiers">
        <div className="detail-info-grid">
          <InfoItem
            label="UPC"
            value={identifiers.upc}
          />
        </div>
      </Section>

      {/* DISTRIBUTION */}
      <Section icon={Globe} title="Distribution Information">
        <div className="detail-distribution-header">
          <div>
            <strong>Delivery Status</strong>

            <p>
              {distribution.delivered
                ? "Release delivered"
                : "Not delivered yet"}
            </p>
          </div>

          <span
            className={
              distribution.delivered
                ? "delivery-indicator delivered"
                : "delivery-indicator pending"
            }
          >
            {distribution.delivered ? "Delivered" : "Pending"}
          </span>
        </div>

        {platforms.length > 0 ? (
          <div className="detail-platform-list">
            {platforms.map((platform) => (
              <span key={platform}>{platform}</span>
            ))}
          </div>
        ) : (
          <div className="detail-no-data">
            <Globe size={23} />
            <p>No distribution platform information available.</p>
          </div>
        )}
      </Section>

      {/* FOOTER */}
      <div className="detail-page-footer">
        <div>
          <Languages size={16} />
          <span>APD Records Release Management</span>
        </div>

        <span>
          Release ID: {release.releaseCode || release._id}
        </span>
      </div>
    </div>
  );
}

export default ReleaseDetails;
