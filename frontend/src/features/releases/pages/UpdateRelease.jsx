
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
} from "lucide-react";

import { releases } from "../data/releases";

function UpdateRelease() {
  const { id } = useParams();
  const navigate = useNavigate();

  const release = releases.find((item) => String(item.id) === String(id));

  const [formData, setFormData] = useState(() =>
    release
      ? {
          ...release,
          credits: {
            ...release.credits,
          },
          copyright: {
            ...release.copyright,
          },
          artwork: release.artwork || "",
        }
      : null
  );

  const [artworkPreview, setArtworkPreview] = useState(
    release?.artwork || ""
  );

  if (!release || !formData) {
    return (
      <div className="update-not-found">
        <h2>Release Not Found</h2>
        <p>The release you are trying to update does not exist.</p>
        <button onClick={() => navigate("/artist/releases")}>
          Back to My Releases
        </button>
      </div>
    );
  }

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateCredit = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      credits: {
        ...previous.credits,
        [field]: value,
      },
    }));
  };

  const updateCopyright = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      copyright: {
        ...previous.copyright,
        [field]: value,
      },
    }));
  };

  const handleArtworkChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const previewURL = URL.createObjectURL(file);

    setArtworkPreview(previewURL);
    updateField("artwork", previewURL);
  };

  const handleSave = () => {
    // Demo only: this updates the page's local React state.
    // Persistent saving will be connected to Supabase later.
    alert("Changes are ready. Database saving will be connected later.");
  };

  return (
    <div className="update-release-page">
      <div className="update-page-header">
        <button
          className="update-back-btn"
          onClick={() => navigate(`/artist/releases/${id}`)}
        >
          <ArrowLeft size={17} />
          Back to Release
        </button>

        <div className="update-header-content">
          <div>
            <span className="update-eyebrow">RELEASE MANAGEMENT</span>
            <h1>Update Release</h1>
            <p>Edit the information of your submitted release.</p>
          </div>

          <button className="update-save-btn" onClick={handleSave}>
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </div>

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
                value={formData.title || ""}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="Enter release title"
              />
            </div>

            <div className="update-field">
              <label>Version</label>
              <input
                value={formData.version || ""}
                onChange={(e) => updateField("version", e.target.value)}
                placeholder="e.g. Original Mix"
              />
            </div>

            <div className="update-field">
              <label>Primary Artist</label>
              <input
                value={formData.artist || ""}
                onChange={(e) => updateField("artist", e.target.value)}
                placeholder="Artist name"
              />
            </div>

            <div className="update-field">
              <label>Release Type</label>
              <select
                value={formData.type || "Single"}
                onChange={(e) => updateField("type", e.target.value)}
              >
                <option>Single</option>
                <option>EP</option>
                <option>Album</option>
              </select>
            </div>

            <div className="update-field">
              <label>Genre</label>
              <input
                value={formData.genre || ""}
                onChange={(e) => updateField("genre", e.target.value)}
                placeholder="Enter genre"
              />
            </div>

            <div className="update-field">
              <label>Sub Genre</label>
              <input
                value={formData.subGenre || ""}
                onChange={(e) => updateField("subGenre", e.target.value)}
                placeholder="Enter sub genre"
              />
            </div>

            <div className="update-field">
              <label>Language</label>
              <input
                value={formData.language || ""}
                onChange={(e) => updateField("language", e.target.value)}
                placeholder="Release language"
              />
            </div>

            <div className="update-field">
              <label>Record Label</label>
              <input
                value={formData.label || ""}
                onChange={(e) => updateField("label", e.target.value)}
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
                value={(formData.credits.primaryArtists || []).join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "primaryArtists",
                    e.target.value.split(",").map((item) => item.trim()).filter(Boolean)
                  )
                }
                placeholder="Separate names with commas"
              />
            </div>

            <div className="update-field">
              <label>Composers</label>
              <input
                value={(formData.credits.composers || []).join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "composers",
                    e.target.value.split(",").map((item) => item.trim()).filter(Boolean)
                  )
                }
                placeholder="Composer names"
              />
            </div>

            <div className="update-field">
              <label>Lyricists</label>
              <input
                value={(formData.credits.lyricists || []).join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "lyricists",
                    e.target.value.split(",").map((item) => item.trim()).filter(Boolean)
                  )
                }
                placeholder="Lyricist names"
              />
            </div>

            <div className="update-field">
              <label>Producers</label>
              <input
                value={(formData.credits.producers || []).join(", ")}
                onChange={(e) =>
                  updateCredit(
                    "producers",
                    e.target.value.split(",").map((item) => item.trim()).filter(Boolean)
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
                value={formData.releaseDate || ""}
                onChange={(e) => updateField("releaseDate", e.target.value)}
              />
            </div>

            <div className="update-field">
              <label>Original Release Date</label>
              <input
                type="date"
                value={formData.originalReleaseDate || ""}
                onChange={(e) =>
                  updateField("originalReleaseDate", e.target.value)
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
              <p>Update your sound recording and composition copyright.</p>
            </div>
          </div>

          <div className="update-form-grid">
            <div className="update-field">
              <label>© Copyright Owner</label>
              <input
                value={formData.copyright.cLineOwner || ""}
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
                value={formData.copyright.cLineYear || ""}
                onChange={(e) =>
                  updateCopyright("cLineYear", e.target.value)
                }
              />
            </div>

            <div className="update-field">
              <label>℗ Sound Recording Owner</label>
              <input
                value={formData.copyright.pLineOwner || ""}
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
                value={formData.copyright.pLineYear || ""}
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
                <img src={artworkPreview} alt="Release artwork preview" />
              ) : (
                <div className="update-artwork-placeholder">
                  <FileMusic size={35} />
                  <span>No Artwork</span>
                </div>
              )}
            </div>

            <div className="update-artwork-controls">
              <h3>Upload New Artwork</h3>
              <p>Choose a replacement cover image for this release.</p>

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
            </div>
          </div>
        </section>

        {/* BOTTOM ACTIONS */}
        <div className="update-bottom-actions">
          <button
            className="update-cancel-btn"
            onClick={() => navigate(`/artist/releases/${id}`)}
          >
            Cancel
          </button>

          <button className="update-save-btn" onClick={handleSave}>
            <CheckCircle2 size={17} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateRelease;
