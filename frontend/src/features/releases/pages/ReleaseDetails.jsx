
import { useNavigate, useParams } from "react-router-dom";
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
} from "lucide-react";
import { releases } from "../data/releases";

/* Reusable components — declared outside ReleaseDetails */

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

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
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

  const release = releases.find((item) => item.id === id);

  if (!release) {
    return (
      <div className="release-not-found">
        <Disc3 size={45} />
        <h2>Release Not Found</h2>
        <p>This release may not exist or may have been removed.</p>
        <button onClick={() => navigate("/artist/releases")}>
          <ArrowLeft size={17} />
          Back to My Releases
        </button>
      </div>
    );
  }

  const StatusIcon = statusIcon[release.status] || Clock3;

  return (
    <div className="release-details-page">
      {/* TOP NAVIGATION */}
      <div className="details-topbar">
        <button
          className="details-back-btn"
          onClick={() => navigate("/artist/releases")}
        >
          <ArrowLeft size={18} />
          Back to My Releases
        </button>

        <span className="release-id-label">
          Release ID: {release.id}
        </span>
      </div>

      {/* HERO */}
      <div className="release-detail-hero">
        <div className="detail-hero-artwork">
          {release.artwork ? (
            <img src={release.artwork} alt={release.title} />
          ) : (
            <div className="detail-artwork-placeholder">
              <Music2 size={65} />
              <span>PULSENOTE</span>
            </div>
          )}
        </div>

        <div className="detail-hero-content">
          <span className="detail-eyebrow">RELEASE INFORMATION</span>

          <h1>{release.title}</h1>

          {release.version && (
            <p className="detail-version">{release.version}</p>
          )}

          <div className="detail-artist">
            <UserRound size={16} />
            {release.artist}
          </div>

          <div className="detail-hero-meta">
            <span>{release.type}</span>
            <span>•</span>
            <span>{release.genre}</span>
            <span>•</span>
            <span>{release.tracks.length} Tracks</span>
          </div>

          <div className="detail-hero-bottom">
            <span
              className={`release-status ${statusClass[release.status] || ""}`}
            >
              <StatusIcon size={15} />
              {release.status}
            </span>

            <button
              className="detail-update-btn"
              onClick={() =>
                navigate(`/artist/releases/${release.id}/edit`)
              }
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
          <strong>Release Status: {release.status}</strong>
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
                      : "Your release is currently being reviewed by the PulseNote team.")}
          </p>
        </div>
      </div>

      {/* OVERVIEW */}
      <Section icon={Disc3} title="Album Details">
        <div className="detail-info-grid">
          <InfoItem label="Release Title" value={release.title} />
          <InfoItem label="Release Version" value={release.version} />
          <InfoItem label="Release Type" value={release.type} />
          <InfoItem label="Record Label" value={release.label} />
          <InfoItem label="Primary Genre" value={release.genre} />
          <InfoItem label="Sub Genre" value={release.subGenre} />
          <InfoItem label="Language" value={release.language} />
          <InfoItem label="Release ID" value={release.id} />
        </div>
      </Section>

      {/* ARTISTS AND CREDITS */}
      <Section icon={UserRound} title="Artists & Credits">
        <div className="detail-info-grid">
          <InfoItem
            label="Primary Artists"
            value={release.credits.primaryArtists.join(", ")}
          />
          <InfoItem
            label="Composers"
            value={release.credits.composers.join(", ")}
          />
          <InfoItem
            label="Lyricists"
            value={release.credits.lyricists.join(", ")}
          />
          <InfoItem
            label="Producers"
            value={release.credits.producers.join(", ")}
          />
        </div>
      </Section>

      {/* TRACK LIST */}
      <Section
        icon={AudioLines}
        title={`Track Listing (${release.tracks.length})`}
      >
        {release.tracks.length > 0 ? (
          <div className="detail-track-list">
            {release.tracks.map((track, index) => (
              <div className="detail-track-item" key={track.id}>
                <div className="detail-track-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="detail-track-icon">
                  <Music2 size={19} />
                </div>

                <div className="detail-track-info">
                  <strong>{track.title}</strong>
                  <span>
                    {track.artist}
                    {track.version ? ` · ${track.version}` : ""}
                  </span>
                </div>

                <div className="detail-track-duration">
                  {track.duration || "--:--"}
                </div>

                <span className="detail-track-explicit">
                  {track.explicit ? "Explicit" : "Clean"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="detail-no-data">
            <Music2 size={25} />
            <p>Track information is not available yet.</p>
          </div>
        )}
      </Section>

      {/* RELEASE DATES */}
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
            value={release.copyright.cLineOwner}
          />
          <InfoItem
            label="C Line Year"
            value={release.copyright.cLineYear}
          />
          <InfoItem
            label="P Line Owner"
            value={release.copyright.pLineOwner}
          />
          <InfoItem
            label="P Line Year"
            value={release.copyright.pLineYear}
          />
        </div>
      </Section>

      {/* IDENTIFIERS */}
      <Section icon={Hash} title="Release Identifiers">
        <div className="detail-info-grid">
          <InfoItem
            label="UPC"
            value={release.identifiers.upc}
          />
          <InfoItem
            label="ISRC"
            value={release.identifiers.isrc}
          />
        </div>
      </Section>

      {/* DISTRIBUTION */}
      <Section icon={Globe} title="Distribution Information">
        <div className="detail-distribution-header">
          <div>
            <strong>Delivery Status</strong>
            <p>
              {release.distribution.delivered
                ? "Release delivered"
                : "Not delivered yet"}
            </p>
          </div>

          <span
            className={
              release.distribution.delivered
                ? "delivery-indicator delivered"
                : "delivery-indicator pending"
            }
          >
            {release.distribution.delivered ? "Delivered" : "Pending"}
          </span>
        </div>

        {release.distribution.platforms.length > 0 ? (
          <div className="detail-platform-list">
            {release.distribution.platforms.map((platform) => (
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
          <span>PulseNote Release Management</span>
        </div>
        <span>Release ID: {release.id}</span>
      </div>
    </div>
  );
}

export default ReleaseDetails;
