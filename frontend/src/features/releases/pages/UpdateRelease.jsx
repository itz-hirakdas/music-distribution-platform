
import { useCallback, useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Music2,
  CalendarDays,
  Users,
  Copyright,
  ImagePlus,
  FileMusic,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import api from "../../../services/api";

function toDateInput(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toISOString().slice(0, 10);
}

function toList(value) {
  return Array.isArray(value) ? value : [];
}

function splitNames(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function UpdateRelease() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath = location.pathname.startsWith("/artist-pro")
    ? "/artist-pro"
    : "/artist";

  const [formData, setFormData] = useState(null);
  const [artworkFile, setArtworkFile] = useState(null);
  const [artworkPreview, setArtworkPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRelease = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/releases/${id}`);

      if (!response.success || !response.release) {
        throw new Error(response.message || "Release not found.");
      }

      const release = response.release;

      setFormData({
        title: release.title || "",
        version: release.version || "",
        artist: release.artist || "",
        type: release.type || "Single",
        genre: release.genre || "",
        subGenre: release.subGenre || "",
        language: release.language || "",
        label: release.label || "",

        primaryArtists: toList(release.primaryArtists),

        credits: {
          composers: toList(release.credits?.composers),
          lyricists: toList(release.credits?.lyricists),
          producers: toList(release.credits?.producers),
        },

        copyright: {
          cLineOwner: release.copyright?.cLineOwner || "",
          cLineYear: release.copyright?.cLineYear || "",
          pLineOwner: release.copyright?.pLineOwner || "",
          pLineYear: release.copyright?.pLineYear || "",
        },

        releaseDate: toDateInput(release.releaseDate),
        originalReleaseDate: toDateInput(
          release.originalReleaseDate
        ),
      });

      setArtworkPreview(
        release.artwork?.signedUrl ||
        (release.artwork?.url?.startsWith("http")
          ? release.artwork.url
          : "")
      );

      setArtworkFile(null);
    } catch (err) {
      setError(err.message || "Unable to load release.");
      setFormData(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRelease();
  }, [fetchRelease]);

  useEffect(() => {
    return () => {
      if (artworkPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(artworkPreview);
      }
    };
  }, [artworkPreview]);

  const goBack = () => {
    navigate(`${dashboardPath}/releases/${id}`);
  };

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setSuccess("");
  };

  const updateCredit = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      credits: {
        ...previous.credits,
        [field]: value,
      },
    }));

    setSuccess("");
  };

  const updateCopyright = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      copyright: {
        ...previous.copyright,
        [field]: value,
      },
    }));

    setSuccess("");
  };

  const handleArtworkChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      setError("Artwork must be smaller than 25 MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setSuccess("");

    setArtworkFile(file);
    setArtworkPreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    if (!formData) return;

    if (!formData.title.trim() || !formData.artist.trim()) {
      setError("Release title and primary artist are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const metadata = {
        title: formData.title.trim(),
        version: formData.version,
        artist: formData.artist.trim(),
        type: formData.type,
        genre: formData.genre,
        subGenre: formData.subGenre,
        language: formData.language,
        label: formData.label,

        primaryArtists: formData.primaryArtists,

        credits: {
          composers: formData.credits.composers,
          lyricists: formData.credits.lyricists,
          producers: formData.credits.producers,
        },

        copyright: {
          cLineOwner: formData.copyright.cLineOwner,
          cLineYear: formData.copyright.cLineYear,
          pLineOwner: formData.copyright.pLineOwner,
          pLineYear: formData.copyright.pLineYear,
        },

        releaseDate: formData.releaseDate || null,
        originalReleaseDate:
          formData.originalReleaseDate || null,
      };

      const payload = new FormData();

      payload.append("metadata", JSON.stringify(metadata));

      if (artworkFile) {
        payload.append("artwork", artworkFile);
      }

      const response = await api.patchForm(
        `/releases/${id}`,
        payload
      );

      if (!response.success) {
        throw new Error(response.message || "Update failed.");
      }

      setSuccess(
        response.message || "Release updated successfully."
      );

      setArtworkFile(null);

      if (response.release?.artwork?.signedUrl) {
        setArtworkPreview(response.release.artwork.signedUrl);
      }
    } catch (err) {
      setError(err.message || "Unable to save release changes.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="update-not-found">
        <RefreshCw size={30} />
        <h2>Loading Release</h2>
        <p>Retrieving your release information...</p>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="update-not-found">
        <AlertCircle size={35} />
        <h2>Unable to Load Release</h2>
        <p>{error || "The release could not be found."}</p>

        <button onClick={fetchRelease}>
          Try Again
        </button>

        <button onClick={() => navigate(`${dashboardPath}/releases`)}>
          Back to My Releases
        </button>
      </div>
    );
  }

  return (
    <div className="update-release-page">
      <div className="update-page-header">
        <button
          className="update-back-btn"
          onClick={goBack}
        >
          <ArrowLeft size={17} />
          Back to Release
        </button>

        <div className="update-header-content">
          <div>
            <span className="update-eyebrow">
              RELEASE MANAGEMENT
            </span>

            <h1>Update Release</h1>

            <p>
              Edit the information of your submitted release.
            </p>
          </div>

          <button
            className="update-save-btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              <RefreshCw size={17} />
            ) : (
              <Save size={17} />
            )}

            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {error && (
        <div className="update-card">
          <div className="update-section-heading">
            <AlertCircle size={20} />
            <div>
              <h2>Update Error</h2>
              <p>{error}</p>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="update-card">
          <div className="update-section-heading">
            <CheckCircle2 size={20} />
            <div>
              <h2>Changes Saved</h2>
              <p>{success}</p>
            </div>
          </div>
        </div>
      )}

      <div className="update-release-form">
        {/* ALBUM DETAILS */}
        <section className="update-card">
          <div className="update-section-heading">
            <div className="update-section-icon">
              <Music2 size={19} />
            </div>

            <div>
              <h2>Album Details</h2>
              <p>Basic information about your release.</p>
            </div>
          </div>

          <div className="update-form-grid">
            <div className="update-field">
              <label>Release Title</label>
              <input
                value={formData.title}
                onChange={(e) =>
                  updateField("title", e.target.value)
                }
                placeholder="Enter release title"
              />
            </div>

            <div className="update-field">
              <label>Version</label>
              <input
                value={formData.version}
                onChange={(e) =>
                  updateField("version", e.target.value)
                }
                placeholder="e.g. Original Mix"
              />
            </div>

            <div className="update-field">
              <label>Primary Artist</label>
              <input
                value={formData.artist}
                onChange={(e) =>
                  updateField("artist", e.target.value)
                }
                placeholder="Artist name"
              />
            </div>

            <div className="update-field">
              <label>Release Type</label>
              <select
                value={formData.type}
                onChange={(e) =>
                  updateField("type", e.target.value)
                }
              >
                <option value="Single">Single</option>
                <option value="EP">EP</option>
                <option value="Album">Album</option>
              </select>
            </div>

            <div className="update-field">
              <label>Genre</label>
              <input
                value={formData.genre}
                onChange={(e) =>
                  updateField("genre", e.target.value)
                }
                placeholder="Enter genre"
              />
            </div>

            <div className="update-field">
              <label>Sub Genre</label>
              <input
                value={formData.subGenre}
                onChange={(e) =>
                  updateField("subGenre", e.target.value)
                }
                placeholder="Enter sub genre"
              />
            </div>

            <div className="update-field">
              <label>Language</label>
              <input
                value={formData.language}
                onChange={(e) =>
                  updateField("language", e.target.value)
                }
                placeholder="Release language"
              />
            </div>

            <div className="update-field">
              <label>Record Label</label>
              <input
                value={formData.label}
                onChange={(e) =>
                  updateField("label", e.target.value)
                }
                placeholder="Record label"
              />
            </div>
          </div>
        </section>

        {/* ARTISTS AND CREDITS */}
        <section className="update-card">
          <div className="update-section-heading">
            <div className="update-section-icon">
              <Users size={19} />
            </div>

            <div>
              <h2>Artists & Credits</h2>
              <p>Update the artist and publishing information.</p>
            </div>
          </div>

          <div className="update-form-grid">
            <div className="update-field">
              <label>Primary Artists</label>
              <input
                value={formData.primaryArtists.join(", ")}
                onChange={(e) =>
                  updateField(
                    "primaryArtists",
                    splitNames(e.target.value)
                  )
                }
                placeholder="Separate names with commas"
              />
            </div>

            <div className="update-field">
              <label>Composers</label>
              <input
                value={formData.credits.composers.join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "composers",
                    splitNames(e.target.value)
                  )
                }
                placeholder="Composer names"
              />
            </div>

            <div className="update-field">
              <label>Lyricists</label>
              <input
                value={formData.credits.lyricists.join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "lyricists",
                    splitNames(e.target.value)
                  )
                }
                placeholder="Lyricist names"
              />
            </div>

            <div className="update-field">
              <label>Producers</label>
              <input
                value={formData.credits.producers.join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "producers",
                    splitNames(e.target.value)
                  )
                }
                placeholder="Producer names"
              />
            </div>
          </div>
        </section>

        {/* RELEASE SCHEDULE */}
        <section className="update-card">
          <div className="update-section-heading">
            <div className="update-section-icon">
              <CalendarDays size={19} />
            </div>

            <div>
              <h2>Release Schedule</h2>
              <p>Manage the release dates.</p>
            </div>
          </div>

          <div className="update-form-grid">
            <div className="update-field">
              <label>Digital Release Date</label>
              <input
                type="date"
                value={formData.releaseDate}
                onChange={(e) =>
                  updateField("releaseDate", e.target.value)
                }
              />
            </div>

            <div className="update-field">
              <label>Original Release Date</label>
              <input
                type="date"
                value={formData.originalReleaseDate}
                onChange={(e) =>
                  updateField(
                    "originalReleaseDate",
                    e.target.value
                  )
                }
              />
            </div>
          </div>
        </section>

        {/* COPYRIGHT */}
        <section className="update-card">
          <div className="update-section-heading">
            <div className="update-section-icon">
              <Copyright size={19} />
            </div>

            <div>
              <h2>Copyright Information</h2>
              <p>
                Update your sound recording and composition copyright.
              </p>
            </div>
          </div>

          <div className="update-form-grid">
            <div className="update-field">
              <label>© Copyright Owner</label>
              <input
                value={formData.copyright.cLineOwner}
                onChange={(e) =>
                  updateCopyright("cLineOwner", e.target.value)
                }
                placeholder="Copyright owner"
              />
            </div>

            <div className="update-field">
              <label>© Copyright Year</label>
              <input
                type="number"
                min="1900"
                max="2100"
                value={formData.copyright.cLineYear}
                onChange={(e) =>
                  updateCopyright("cLineYear", e.target.value)
                }
              />
            </div>

            <div className="update-field">
              <label>℗ Sound Recording Owner</label>
              <input
                value={formData.copyright.pLineOwner}
                onChange={(e) =>
                  updateCopyright("pLineOwner", e.target.value)
                }
                placeholder="Sound recording owner"
              />
            </div>

            <div className="update-field">
              <label>℗ Copyright Year</label>
              <input
                type="number"
                min="1900"
                max="2100"
                value={formData.copyright.pLineYear}
                onChange={(e) =>
                  updateCopyright("pLineYear", e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* ARTWORK */}
        <section className="update-card">
          <div className="update-section-heading">
            <div className="update-section-icon">
              <ImagePlus size={19} />
            </div>

            <div>
              <h2>Release Artwork</h2>
              <p>Replace your existing cover artwork.</p>
            </div>
          </div>

          <div className="update-artwork-area">
            <div className="update-artwork-preview">
              {artworkPreview ? (
                <img
                  src={artworkPreview}
                  alt="Release artwork preview"
                />
              ) : (
                <div className="update-artwork-placeholder">
                  <FileMusic size={35} />
                  <span>No Artwork</span>
                </div>
              )}
            </div>

            <div className="update-artwork-controls">
              <h3>Upload New Artwork</h3>

              <p>
                Choose a replacement cover image for this release.
              </p>

              <label className="update-artwork-upload">
                <ImagePlus size={17} />
                Choose Image

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleArtworkChange}
                  hidden
                />
              </label>

              <span className="update-artwork-note">
                Recommended: 3000 × 3000 px, RGB, under 25 MB.
              </span>

              {artworkFile && (
                <p>{artworkFile.name}</p>
              )}
            </div>
          </div>
        </section>

        {/* BOTTOM ACTIONS */}
        <div className="update-bottom-actions">
          <button
            className="update-cancel-btn"
            onClick={goBack}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            className="update-save-btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              <RefreshCw size={17} />
            ) : (
              <CheckCircle2 size={17} />
            )}

            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateRelease;
