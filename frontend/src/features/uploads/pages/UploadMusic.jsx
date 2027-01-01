
import "../../../styles/upload-review.css";

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import api from "../../../services/api";

import {
  ArrowLeft,
  ArrowRight,
  Upload,
  Music,
  Image,
  CheckCircle,
  FileAudio,
  Trash2,
  Plus,
  X,
  Crown,
  Sparkles,
} from "lucide-react";

const initialAlbum = {
  language: "English",
  title: "",
  version: "Album Version",
  coverSong: "No",
  remixSong: "No",
  compilation: "No",
  lyrics: "Yes",
  primaryGenre: "Alternative",
  secondaryGenre: "None",
  compositionYear: String(new Date().getFullYear()),
  compositionOwner: "",
  recordingYear: String(new Date().getFullYear()),
  recordingOwner: "",
  label: "APD Records",
  originalDate: "",
  preorderDate: "",
  digitalDate: "",
  upc: "",
  isrc: "",
  explicit: "Not Explicit",
};

const roleOptions = {
  composers: ["Primary Composer", "Co-Composer"],
  lyricists: ["Primary Lyricist", "Co-Lyricist"],
  producers: ["Primary Producer", "Co-Producer"],
};

const currentYear = new Date().getFullYear();

const copyrightYearOptions = Array.from(
  { length: currentYear - 1900 + 1 },
  (_, index) => String(currentYear - index)
);

function Field({
  label,
  value,
  onChange,
  type = "text",
  options,
  disabled = false,
}) {
  return (
    <label className="upload-field">
      <span>{label}</span>

      {options ? (
        <select
          value={value ?? ""}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value ?? ""}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

function CreditTable({
  title,
  people,
  roles,
  onAdd,
  onUpdate,
  onRemove,
  disabled = false,
  buttonLabel,
}) {
  return (
    <div className={`credit-section ${disabled ? "credit-disabled" : ""}`}>
      <div className="upload-section-heading">
        <h3>{title}</h3>
      </div>

      <div className="primary-artists-table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Role</th>
              <th>Name *</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {people.map((person, index) => (
              <tr key={person.id}>
                <td>{index + 1}</td>

                <td>
                  <select
                    value={index === 0 ? roles[0] : person.role}
                    disabled={disabled || index === 0}
                    onChange={(e) =>
                      onUpdate(person.id, "role", e.target.value)
                    }
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <input
                    type="text"
                    placeholder={`Enter ${title.toLowerCase()} name`}
                    value={person.name}
                    disabled={disabled}
                    onChange={(e) =>
                      onUpdate(person.id, "name", e.target.value)
                    }
                  />
                </td>

                <td>
                  <button
                    type="button"
                    className="artist-remove-button"
                    disabled={disabled || index === 0}
                    onClick={() => onRemove(person.id)}
                    title="Remove"
                  >
                    <X size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        className="secondary-button"
        disabled={disabled}
        onClick={onAdd}
      >
        <Plus size={17} /> {buttonLabel}
      </button>
    </div>
  );
}

function UploadMusic() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isArtistPro = user?.role === "artist_pro";

  const [step, setStep] = useState(1);
  const [album, setAlbum] = useState(initialAlbum);

  const [primaryArtists, setPrimaryArtists] = useState([
    { id: 1, role: "Primary Artist", name: "" },
  ]);

  const [composers, setComposers] = useState([
    { id: 1, role: "Primary Composer", name: "" },
  ]);

  const [lyricists, setLyricists] = useState([
    { id: 1, role: "Primary Lyricist", name: "" },
  ]);

  const [producers, setProducers] = useState([
    { id: 1, role: "Primary Producer", name: "" },
  ]);

  const [tracks, setTracks] = useState([]);
  const [artwork, setArtwork] = useState(null);
  const [artworkError, setArtworkError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [artworkPreview, setArtworkPreview] = useState("");

  const artworkPreviewUrlRef = useRef("");

  const artistRoles = ["Primary Artist", "Featuring", "Remixer"];

  useEffect(() => {
    return () => {
      if (artworkPreviewUrlRef.current) {
        URL.revokeObjectURL(artworkPreviewUrlRef.current);
        artworkPreviewUrlRef.current = "";
      }
    };
  }, []);

  const updateAlbum = (field, value) => {
    setAlbum((prev) => ({ ...prev, [field]: value }));

    if (field === "lyrics" && value === "No") {
      setLyricists([
        { id: 1, role: "Primary Lyricist", name: "" },
      ]);
    }
  };

  // CREDIT FUNCTIONS

  const addCredit = (setter, primaryRole) => {
    setter((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        role: primaryRole,
        name: "",
      },
    ]);
  };

  const updateCredit = (setter, id, field, value) => {
    setter((prev) =>
      prev.map((person, index) => {
        if (person.id !== id) return person;
        if (index === 0 && field === "role") return person;

        return { ...person, [field]: value };
      })
    );
  };

  const removeCredit = (setter, id) => {
    setter((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((person) => person.id !== id);
    });
  };

  // ARTIST FUNCTIONS

  const addPrimaryArtist = () => {
    addCredit(setPrimaryArtists, "Primary Artist");
  };

  const updatePrimaryArtist = (id, field, value) => {
    updateCredit(setPrimaryArtists, id, field, value);
  };

  const removePrimaryArtist = (id) => {
    removeCredit(setPrimaryArtists, id);
  };

  const getArtistNames = () =>
    primaryArtists.map((person) => person.name.trim()).filter(Boolean);

  const getCreditNames = (people) =>
    people.map((person) => person.name.trim()).filter(Boolean);

  const getCreditSummary = (people) =>
    people
      .filter((person) => person.name.trim())
      .map((person) => `${person.role}: ${person.name.trim()}`)
      .join(", ");

  const updateTrack = (id, field, value) => {
    setTracks((prev) =>
      prev.map((track) =>
        track.id === id ? { ...track, [field]: value } : track
      )
    );
  };

  // AUDIO UPLOAD

  const addAudioFiles = (event) => {
    const files = Array.from(event.target.files || []);
    const newTracks = [];
    let rejected = false;

    files.forEach((file) => {
      if (!file.name.toLowerCase().endsWith(".wav")) {
        rejected = true;
        return;
      }

      newTracks.push({
        id: `${Date.now()}-${Math.random()}`,
        file,
        title: file.name.replace(/\.wav$/i, ""),
        version: album.version,
        cover: album.coverSong,
        remix: album.remixSong,
        compilation: album.compilation,
        number: tracks.length + newTracks.length + 1,
        artist: getCreditSummary(primaryArtists),
        composer: getCreditSummary(composers),
        lyricist:
          album.lyrics === "Yes" ? getCreditSummary(lyricists) : "",
        lyrics: album.lyrics,
        producer: getCreditSummary(producers),
        primaryGenre: album.primaryGenre,
        secondaryGenre: album.secondaryGenre,
        compositionYear: album.compositionYear,
        compositionOwner: album.compositionOwner,
        recordingYear: album.recordingYear,
        recordingOwner: album.recordingOwner,
        label: album.label,
        previewMinute: "00",
        previewSecond: "30",
        supportingMessage: "",
        supportingFile: null,
        explicit: album.explicit,
        language: album.language,
      });
    });

    if (newTracks.length) {
      setTracks((prev) => [...prev, ...newTracks]);
    }

    if (rejected) {
      setMessage("Some files were rejected. Only WAV files are accepted.");
    } else if (newTracks.length) {
      setMessage("");
    }

    event.target.value = "";
  };

  const removeTrack = (id) => {
    setTracks((prev) =>
      prev
        .filter((track) => track.id !== id)
        .map((track, index) => ({ ...track, number: index + 1 }))
    );
  };

  const updateAllTrackDefaults = () => {
    const artists = getCreditSummary(primaryArtists);
    const composerNames = getCreditSummary(composers);

    const lyricistNames =
      album.lyrics === "Yes" ? getCreditSummary(lyricists) : "";

    const producerNames = getCreditSummary(producers);

    setTracks((prev) =>
      prev.map((track) => ({
        ...track,
        artist: artists,
        composer: composerNames,
        lyricist: lyricistNames,
        lyrics: album.lyrics,
        producer: producerNames,
        explicit: album.explicit,
        language: album.language,
        cover: album.coverSong,
        remix: album.remixSong,
        version: album.version,
        compilation: album.compilation,
        primaryGenre: album.primaryGenre,
        secondaryGenre: album.secondaryGenre,
        compositionYear: album.compositionYear,
        compositionOwner: album.compositionOwner,
        recordingYear: album.recordingYear,
        recordingOwner: album.recordingOwner,
        label: album.label,
      }))
    );
  };

  // ARTWORK UPLOAD

  const selectArtwork = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setArtworkError("");
    setArtwork(null);
    setArtworkPreview("");

    if (artworkPreviewUrlRef.current) {
      URL.revokeObjectURL(artworkPreviewUrlRef.current);
      artworkPreviewUrlRef.current = "";
    }

    if (!file.type.startsWith("image/")) {
      setArtworkError("Please select an image file.");
      event.target.value = "";
      return;
    }

    if (file.size >= 25 * 1024 * 1024) {
      setArtworkError("Artwork must be less than 25 MB.");
      event.target.value = "";
      return;
    }

    const image = new window.Image();
    const url = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(url);

      if (image.width !== 3000 || image.height !== 3000) {
        setArtworkError(
          `Artwork must be exactly 3000 × 3000 px. Selected: ${image.width} × ${image.height} px.`
        );
      } else {
        const previewUrl = URL.createObjectURL(file);

        artworkPreviewUrlRef.current = previewUrl;

        setArtwork(file);
        setArtworkPreview(previewUrl);
      }
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      setArtworkError("Unable to read this image.");
    };

    image.src = url;
    event.target.value = "";
  };

  // WIZARD NAVIGATION

  const nextStep = () => {
    setMessage("");

    if (step === 1) {
      if (
        !album.title.trim() ||
        !getArtistNames().length ||
        !album.label.trim()
      ) {
        setMessage(
          "Please complete Album Title, at least one Primary Artist and Record Label."
        );
        return;
      }

      if (!getCreditNames(composers).length) {
        setMessage("Please enter at least one Composer name.");
        return;
      }

      if (
        album.lyrics === "Yes" &&
        !getCreditNames(lyricists).length
      ) {
        setMessage("Please enter at least one Lyricist name.");
        return;
      }

      if (!getCreditNames(producers).length) {
        setMessage("Please enter at least one Producer name.");
        return;
      }

      if (!album.primaryGenre) {
        setMessage("Please select a Primary Genre.");
        return;
      }

      if (!album.compositionOwner.trim()) {
        setMessage("Please enter the C Line (Composition Copyright Owner).");
        return;
      }

      if (!album.recordingOwner.trim()) {
        setMessage(
          "Please enter the P Line (Sound Recording Copyright Owner)."
        );
        return;
      }

      if (!album.digitalDate) {
        setMessage("Please select a Digital Release Date.");
        return;
      }

      if (
        album.originalDate &&
        album.originalDate > album.digitalDate
      ) {
        setMessage(
          "Original Release Date must be on or before the Digital Release Date."
        );
        return;
      }
    }

    if (step === 3) {
      const incompleteTrack = tracks.find(
        (track) =>
          !track.title.trim() ||
          !track.artist.trim() ||
          !track.composer.trim() ||
          !track.producer.trim() ||
          !track.explicit ||
          !track.language ||
          (track.lyrics === "Yes" && !track.lyricist.trim())
      );

      if (incompleteTrack) {
        setMessage(
          `Please complete all required metadata for Track ${incompleteTrack.number}.`
        );
        return;
      }
    }

    if (step === 2 && tracks.length === 0) {
      setMessage("Please upload at least one WAV audio file.");
      return;
    }

    if (step === 4 && !artwork) {
      setMessage("Please upload your release artwork.");
      return;
    }

    if (step < 5) {
      if (step === 2) updateAllTrackDefaults();

      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const previousStep = () => {
    setMessage("");
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitRelease = async () => {
    if (isSubmitting) return;

    if (!artwork || tracks.length === 0) {
      setMessage("Please upload release artwork and at least one WAV audio file.");
      return;
    }

    const incompleteTrack = tracks.find(
      (track) =>
        !track.title?.trim() ||
        !track.artist?.trim() ||
        !track.composer?.trim() ||
        !track.producer?.trim() ||
        !track.explicit ||
        !track.language ||
        (track.lyrics === "Yes" && !track.lyricist?.trim())
    );

    if (incompleteTrack) {
      setMessage(`Please complete all required metadata for Track ${incompleteTrack.number}.`);
      return;
    }

    setIsSubmitting(true);
    setMessage("Uploading your release. Please keep this page open...");

    try {
      const artistNames = getArtistNames();
      const formData = new FormData();

      const metadata = {
        title: album.title.trim(),
        version: album.version || "",
        artist: artistNames.join(", "),
        primaryArtists: artistNames,
        language: album.language,
        primaryGenre: album.primaryGenre,
        secondaryGenre: album.secondaryGenre === "None" ? "" : album.secondaryGenre,
        label: album.label.trim(),
        coverSong: album.coverSong,
        remixSong: album.remixSong,
        compilation: album.compilation,
        lyrics: album.lyrics,
        explicit: album.explicit,
        // Backend Release schema expects arrays of strings, not role/name objects.
        // Keep role selections in the UI, but send only contributor names.
        credits: {
          composers: composers
            .map((person) => person.name?.trim())
            .filter(Boolean),
          lyricists: album.lyrics === "Yes"
            ? lyricists
                .map((person) => person.name?.trim())
                .filter(Boolean)
            : [],
          producers: producers
            .map((person) => person.name?.trim())
            .filter(Boolean),
        },
        copyright: {
          cLineOwner: album.compositionOwner.trim(),
          cLineYear: album.compositionYear,
          pLineOwner: album.recordingOwner.trim(),
          pLineYear: album.recordingYear,
        },
        digitalDate: album.digitalDate || null,
        originalDate: album.originalDate || null,
        preorderDate: album.preorderDate || null,
        upc: album.upc.trim(),
        tracks: tracks.map((track, index) => ({
          title: track.title.trim(),
          version: track.version || "",
          trackNumber: Number(track.number) || index + 1,
          artist: track.artist.trim(),
          composer: track.composer.trim(),
          lyricist: track.lyrics === "Yes" ? (track.lyricist || "").trim() : "",
          producer: track.producer.trim(),
          lyrics: track.lyrics,
          language: track.language,
          genre: track.primaryGenre || album.primaryGenre,
          explicit: track.explicit,
          isrc: index === 0 ? album.isrc.trim() : "",
        })),
      };

      formData.append("metadata", JSON.stringify(metadata));
      tracks.forEach((track) => formData.append("audioFiles", track.file));
      formData.append("artwork", artwork);

      const response = await api.postForm("/releases", formData);
      setMessage(response.message || "Release submitted successfully for QC review.");
      navigate(isArtistPro ? "/artist-pro" : "/artist");
    } catch (error) {
      setMessage(error.message || "Release submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    "Album Details",
    "Upload Audio",
    "Audio Metadata",
    "Artwork",
    "Review & Submit",
  ];

  return (
    <div className={`upload-page ${isArtistPro ? "upload-page-pro" : ""}`}>
      {/* PAGE HEADER */}

      <div className="upload-heading">
        <button
          type="button"
          className="upload-back-button"
          onClick={() => navigate("/artist")}
        >
          <ArrowLeft size={17} />
          Dashboard
        </button>

        <div className="upload-title-row">
          <div>
            <h1>Upload New Release</h1>
            <p>
              Complete each step to submit your music for distribution.
            </p>
          </div>

          {isArtistPro && (
            <span className="upload-pro-badge">
              <Crown size={15} />
              ARTIST PRO
            </span>
          )}
        </div>
      </div>

      {/* ARTIST PRO BANNER */}

      {isArtistPro && (
        <div className="upload-pro-banner">
          <div className="upload-pro-banner-icon">
            <Sparkles size={22} />
          </div>

          <div className="upload-pro-banner-content">
            <span>ARTIST PRO WORKSPACE</span>

            <h2>Priority Release Submission</h2>

            <p>
              Prepare your release using the Artist Pro workspace.
              Your submission will still follow APD Records' release
              review process.
            </p>
          </div>

          <div className="upload-pro-banner-label">
            <Crown size={14} />
            PRO
          </div>
        </div>
      )}

      {/* WIZARD PROGRESS */}

      <div className="wizard-progress">
        {steps.map((name, index) => (
          <div
            key={name}
            className={`wizard-step ${step >= index + 1 ? "active" : ""}`}
          >
            <div className="wizard-step-number">
              {step > index + 1 ? (
                <CheckCircle size={18} />
              ) : (
                index + 1
              )}
            </div>

            <span>{name}</span>
          </div>
        ))}
      </div>

      <div className="upload-section">

        {/* STEP 1: ALBUM DETAILS */}

        {step === 1 && (
          <>
            <div className="upload-section-heading">
              <Music size={21} />
              <h2>Album Details</h2>
            </div>

            <div className="upload-form-grid">
              <Field
                label="Language"
                value={album.language}
                onChange={(v) => updateAlbum("language", v)}
                options={["English", "Hindi", "Bengali", "Other"]}
              />

              <Field
                label="Album / Single / EP Title *"
                value={album.title}
                onChange={(v) => updateAlbum("title", v)}
              />

              <Field
                label="Album Version (Optional)"
                value={album.version}
                onChange={(v) => updateAlbum("version", v)}
              />

              <Field
                label="Is it a cover song? (Optional)"
                value={album.coverSong}
                onChange={(v) => updateAlbum("coverSong", v)}
                options={["No", "Yes"]}
              />

              <Field
                label="Is it a remix song? (Optional)"
                value={album.remixSong}
                onChange={(v) => updateAlbum("remixSong", v)}
                options={["No", "Yes"]}
              />

              <Field
                label="Compilation Album (Optional)"
                value={album.compilation}
                onChange={(v) => updateAlbum("compilation", v)}
                options={["No", "Yes"]}
              />
            </div>

            <p className="upload-hint">
              If all tracks feature the same artist, add the featuring artist
              to the album title in the format (feat. artistname).
            </p>

            {/* PRIMARY ARTISTS */}

            <div className="upload-section-heading">
              <h2>Primary Artists</h2>
            </div>

            <div className="primary-artists-table">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Artist Role</th>
                    <th>Artist Name *</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {primaryArtists.map((artist, index) => (
                    <tr key={artist.id}>
                      <td>{index + 1}</td>

                      <td>
                        <select
                          value={index === 0 ? "Primary Artist" : artist.role}
                          disabled={index === 0}
                          onChange={(e) =>
                            updatePrimaryArtist(
                              artist.id,
                              "role",
                              e.target.value
                            )
                          }
                        >
                          {artistRoles.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <input
                          type="text"
                          placeholder="Enter artist name"
                          value={artist.name}
                          onChange={(e) =>
                            updatePrimaryArtist(
                              artist.id,
                              "name",
                              e.target.value
                            )
                          }
                        />
                      </td>

                      <td>
                        <button
                          type="button"
                          className="artist-remove-button"
                          disabled={index === 0}
                          onClick={() => removePrimaryArtist(artist.id)}
                        >
                          <X size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              className="secondary-button"
              onClick={addPrimaryArtist}
            >
              <Plus size={17} />
              Add Artist
            </button>

            {/* PUBLISHING INFORMATION */}

            <div className="upload-section-heading">
              <h2>Publishing Information</h2>
            </div>

            <CreditTable
              title="Composers *"
              people={composers}
              roles={roleOptions.composers}
              onAdd={() => addCredit(setComposers, "Primary Composer")}
              onUpdate={(id, field, value) =>
                updateCredit(setComposers, id, field, value)
              }
              onRemove={(id) => removeCredit(setComposers, id)}
              buttonLabel="Add Composer"
            />

            <div className="upload-form-grid">
              <Field
                label="Does this release contain lyrics?"
                value={album.lyrics}
                onChange={(v) => updateAlbum("lyrics", v)}
                options={["Yes", "No"]}
              />
            </div>

            <CreditTable
              title="Lyricists *"
              people={lyricists}
              roles={roleOptions.lyricists}
              onAdd={() => addCredit(setLyricists, "Primary Lyricist")}
              onUpdate={(id, field, value) =>
                updateCredit(setLyricists, id, field, value)
              }
              onRemove={(id) => removeCredit(setLyricists, id)}
              buttonLabel="Add Lyricist"
              disabled={album.lyrics === "No"}
            />

            {album.lyrics === "No" && (
              <p className="upload-hint">
                Lyricist details are disabled because this release does not
                contain lyrics.
              </p>
            )}

            <CreditTable
              title="Producers *"
              people={producers}
              roles={roleOptions.producers}
              onAdd={() => addCredit(setProducers, "Primary Producer")}
              onUpdate={(id, field, value) =>
                updateCredit(setProducers, id, field, value)
              }
              onRemove={(id) => removeCredit(setProducers, id)}
              buttonLabel="Add Producer"
            />

            <div className="upload-form-grid">
              <Field
                label="Primary Genre *"
                value={album.primaryGenre}
                onChange={(v) => updateAlbum("primaryGenre", v)}
                options={[
                  "Alternative",
                  "Pop",
                  "Rock",
                  "Electronic",
                  "Hip-Hop",
                  "Classical",
                  "Other",
                ]}
              />

              <Field
                label="Secondary Genre (Optional)"
                value={album.secondaryGenre}
                onChange={(v) => updateAlbum("secondaryGenre", v)}
                options={[
                  "None",
                  "Alternative",
                  "Pop",
                  "Rock",
                  "Electronic",
                  "Hip-Hop",
                  "Classical",
                  "Other",
                ]}
              />
            </div>

            {/* COPYRIGHT INFORMATION */}

            <div className="upload-section-heading">
              <h2>Copyright Information</h2>
            </div>

            <div className="upload-form-grid">
              <Field
                label="Composition Copyright Year"
                value={album.compositionYear}
                onChange={(v) => updateAlbum("compositionYear", v)}
                options={copyrightYearOptions}
              />

              <Field
                label="C Line (Composition Copyright Owner) *"
                value={album.compositionOwner}
                onChange={(v) => updateAlbum("compositionOwner", v)}
              />

              <Field
                label="Sound Recording Copyright Year"
                value={album.recordingYear}
                onChange={(v) => updateAlbum("recordingYear", v)}
                options={copyrightYearOptions}
              />

              <Field
                label="P Line (Sound Recording Copyright Owner) *"
                value={album.recordingOwner}
                onChange={(v) => updateAlbum("recordingOwner", v)}
              />

              <Field
                label="Record Label Name *"
                value={album.label}
                onChange={(v) => updateAlbum("label", v)}
              />
            </div>

            {/* RELEASE IDENTIFIERS */}

            <div className="upload-section-heading">
              <h2>Release Identifiers</h2>
            </div>

            <div className="upload-form-grid">
              <Field
                label="UPC (Optional)"
                value={album.upc}
                onChange={(v) => updateAlbum("upc", v)}
              />

              <Field
                label="ISRC (Optional)"
                value={album.isrc}
                onChange={(v) => updateAlbum("isrc", v)}
              />
            </div>

            <p className="upload-hint">
              Leave UPC and ISRC blank if you don't have them.
            </p>

            {/* RELEASE DATES */}

            <div className="upload-section-heading">
              <h2>Release Dates</h2>
            </div>

            <div className="upload-form-grid">
              <Field
                label="Original Release Date (Optional)"
                type="date"
                value={album.originalDate}
                onChange={(v) => updateAlbum("originalDate", v)}
              />

              <Field
                label="Digital Release Date *"
                type="date"
                value={album.digitalDate}
                onChange={(v) => updateAlbum("digitalDate", v)}
              />

              <Field
                label="Pre-order Date (Optional)"
                type="date"
                value={album.preorderDate}
                onChange={(v) => updateAlbum("preorderDate", v)}
              />

              <Field
                label="Explicit Content *"
                value={album.explicit}
                onChange={(v) => updateAlbum("explicit", v)}
                options={["Not Explicit", "Explicit", "Clean"]}
              />
            </div>
          </>
        )}

        {/* STEP 2: AUDIO UPLOAD */}

        {step === 2 && (
          <>
            <div className="upload-section-heading">
              <Upload size={21} />
              <h2>Upload Your Audio Files</h2>
            </div>

            <p className="upload-hint">
              Got more than 15 tracks? Contact APD Records support for
              assistance.
            </p>

            <div className="upload-dropzone">
              <FileAudio size={42} />

              <h3>Choose your WAV audio files</h3>

              <p>Only high-quality WAV files are accepted.</p>

              <label className="primary-button">
                Browse Computer

                <input
                  type="file"
                  accept=".wav,audio/wav,audio/x-wav"
                  multiple
                  hidden
                  onChange={addAudioFiles}
                />
              </label>
            </div>

            <p className="upload-hint">
              Accepted format: WAV only. MP3 and FLAC files are not accepted.
            </p>

            <h3>Total tracks added to release: {tracks.length}</h3>

            {tracks.map((track) => (
              <div className="selected-upload-file" key={track.id}>
                <FileAudio size={22} />

                <div>
                  <strong>{track.file.name}</strong>

                  <p>
                    {(track.file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeTrack(track.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </>
        )}

        {/* STEP 3: AUDIO METADATA */}

        {step === 3 && (
          <>
            <div className="upload-section-heading">
              <Music size={21} />
              <h2>Audio Metadata</h2>
            </div>

            {tracks.map((track) => (
              <div className="track-metadata-card" key={track.id}>
                <h3>
                  Track {track.number}: {track.file.name}
                </h3>

                <div className="upload-form-grid">
                  <Field
                    label="Track Name *"
                    value={track.title}
                    onChange={(v) => updateTrack(track.id, "title", v)}
                  />

                  <Field
                    label="Title Version"
                    value={track.version}
                    onChange={(v) => updateTrack(track.id, "version", v)}
                  />

                  <Field
                    label="Track Number"
                    value={String(track.number)}
                    onChange={(v) => updateTrack(track.id, "number", v)}
                  />

                  <Field
                    label="Artist Name * (Role and Name)"
                    value={track.artist}
                    onChange={(v) => updateTrack(track.id, "artist", v)}
                  />
                </div>

                <div className="upload-section-heading">
                  <h3>Publishing Information</h3>
                </div>

                <div className="upload-form-grid">
                  <Field
                    label="Writers — Composer *"
                    value={track.composer}
                    onChange={(v) => updateTrack(track.id, "composer", v)}
                  />

                  <Field
                    label="Does this release contain lyrics?"
                    value={track.lyrics}
                    onChange={(v) => {
                      updateTrack(track.id, "lyrics", v);

                      if (v === "No") {
                        updateTrack(track.id, "lyricist", "");
                      }
                    }}
                    options={["Yes", "No"]}
                  />

                  <Field
                    label="Artist Name — Lyricist"
                    value={track.lyricist}
                    disabled={track.lyrics === "No"}
                    onChange={(v) => updateTrack(track.id, "lyricist", v)}
                  />
                </div>

                <div className="upload-section-heading">
                  <h3>Contributors Information</h3>
                </div>

                <div className="upload-form-grid">
                  <Field
                    label="Producer *"
                    value={track.producer}
                    onChange={(v) => updateTrack(track.id, "producer", v)}
                  />
                </div>

                <div className="upload-section-heading">
                  <h3>Set Preview Start Time (Optional)</h3>
                </div>

                <p className="upload-hint">
                  This is the clip that listeners hear first on stores like
                  Spotify and TikTok.
                </p>

                <div className="upload-form-grid">
                  <Field
                    label="Minute"
                    value={track.previewMinute}
                    onChange={(v) =>
                      updateTrack(track.id, "previewMinute", v)
                    }
                    type="number"
                  />

                  <Field
                    label="Second"
                    value={track.previewSecond}
                    onChange={(v) =>
                      updateTrack(track.id, "previewSecond", v)
                    }
                    type="number"
                  />
                </div>

                <div className="upload-form-grid">
                  <Field
                    label="Explicit Content *"
                    value={track.explicit}
                    onChange={(v) => updateTrack(track.id, "explicit", v)}
                    options={["Not Explicit", "Explicit", "Clean"]}
                  />

                  <Field
                    label="Language *"
                    value={track.language}
                    onChange={(v) => updateTrack(track.id, "language", v)}
                    options={["English", "Hindi", "Bengali", "Other"]}
                  />
                </div>
              </div>
            ))}
          </>
        )}

        {/* STEP 4: ARTWORK */}

        {step === 4 && (
          <>
            <div className="upload-section-heading">
              <Image size={21} />
              <h2>Upload Artwork</h2>
            </div>

            <div className="upload-dropzone">
              <Image size={42} />

              <h3>Upload Release Artwork</h3>

              <p>Artwork must be square and retail-ready.</p>

              <label className="primary-button">
                Browse Artwork

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={selectArtwork}
                />
              </label>
            </div>

            {artwork && artworkPreview && (
              <div className="artwork-preview">
                <img
                  src={artworkPreview}
                  alt="Release artwork preview"
                />

                <div>
                  <strong>{artwork.name}</strong>
                  <p>3000 × 3000 px artwork selected</p>
                </div>
              </div>
            )}

            {artworkError && (
              <p className="upload-message">{artworkError}</p>
            )}

            <div className="artwork-guidelines">
              <h3>Artwork Style Guidelines</h3>

              <ul>
                <li>3000 × 3000 pixels.</li>
                <li>Professional-quality, product-relevant images.</li>
                <li>Less than 25 MB.</li>
                <li>RGB colour space.</li>
                <li>No website URLs or contact information.</li>
                <li>No pornographic images.</li>
                <li>No pricing information.</li>
                <li>No copyrighted images without permission.</li>
                <li>No scans of CDs.</li>
                <li>No blurry or pixelated images.</li>
              </ul>
            </div>
          </>
        )}

        {/* STEP 5: REVIEW & SUBMIT */}

        {step === 5 && (
          <>
            <div className="upload-section-heading">
              <CheckCircle size={21} />
              <h2>Review Your Release</h2>
            </div>

            <p className="upload-hint">
              Please check the main details of your release before submitting
              it for QC review.
            </p>

            {(() => {
              const ReviewRow = ({
                label,
                value,
                required = true,
              }) => {
                const present = Boolean(String(value ?? "").trim());

                return (
                  <div className="review-check-row">
                    <span className="review-check-label">{label}</span>

                    <span className="review-check-value">
                      {present
                        ? value
                        : required
                          ? "Not provided"
                          : "Not selected"}
                    </span>

                    <span
                      className={`review-check-status ${
                        present
                          ? "is-complete"
                          : required
                            ? "is-missing"
                            : "is-optional"
                      }`}
                    >
                      {present ? (
                        <CheckCircle size={18} />
                      ) : (
                        <X size={18} />
                      )}
                    </span>
                  </div>
                );
              };

              const formatNames = (people) =>
                people
                  .filter((person) => person.name.trim())
                  .map((person) => person.name.trim())
                  .join(", ");

              const primaryArtistNames = formatNames(primaryArtists);
              const composerNames = formatNames(composers);
              const lyricistNames = formatNames(lyricists);
              const producerNames = formatNames(producers);

              return (
                <>
                  <div className="review-card">
                    <h3>Release Information</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Release Title"
                        value={album.title}
                      />

                      <ReviewRow
                        label="Release Version"
                        value={album.version}
                      />

                      <ReviewRow
                        label="Record Label"
                        value={album.label}
                      />

                      <ReviewRow
                        label="Primary Genre"
                        value={album.primaryGenre}
                      />
                    </div>
                  </div>

                  <div className="review-card">
                    <h3>Artist & Credits</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Primary Artist"
                        value={primaryArtistNames}
                      />

                      <ReviewRow
                        label="Composer"
                        value={composerNames}
                      />

                      <ReviewRow
                        label="Lyricist"
                        value={
                          album.lyrics === "No"
                            ? "No lyrics in this release"
                            : lyricistNames
                        }
                        required={album.lyrics === "Yes"}
                      />

                      <ReviewRow
                        label="Producer"
                        value={producerNames}
                      />
                    </div>
                  </div>

                  <div className="review-card">
                    <h3>Release Schedule</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Digital Release Date"
                        value={album.digitalDate}
                      />

                      <ReviewRow
                        label="Original Release Date"
                        value={
                          album.originalDate || "Not previously released"
                        }
                        required={false}
                      />
                    </div>
                  </div>

                  <div className="review-card">
                    <h3>Track Information ({tracks.length})</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Total Tracks"
                        value={
                          tracks.length
                            ? `${tracks.length} track${tracks.length === 1 ? "" : "s"} uploaded`
                            : ""
                        }
                      />

                      {tracks.map((track) => (
                        <ReviewRow
                          key={track.id}
                          label={`Track ${track.number}`}
                          value={`${track.title || "Untitled"} — ${track.file.name}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="review-card">
                    <h3>Release Artwork</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Artwork"
                        value={artwork ? artwork.name : ""}
                      />
                    </div>

                    {artwork && artworkPreview && (
                      <div className="artwork-preview">
                        <img
                          src={artworkPreview}
                          alt="Release artwork preview"
                        />
                      </div>
                    )}
                  </div>

                  <div className="review-card">
                    <h3>Additional Details</h3>

                    <div className="review-check-list">
                      <ReviewRow
                        label="Cover Song"
                        value={album.coverSong}
                      />

                      <ReviewRow
                        label="Remix Song"
                        value={album.remixSong}
                      />
                    </div>
                  </div>
                </>
              );
            })()}

            {isArtistPro && (
              <div className="upload-pro-review-note">
                <Crown size={18} />

                <div>
                  <strong>Artist Pro submission</strong>

                  <p>
                    This release is being prepared through the Artist Pro
                    workspace. Priority processing must be confirmed by
                    APD Records after backend integration.
                  </p>
                </div>
              </div>
            )}

            <p className="upload-hint">
              Please review all information before submitting your release.
              Your audio files and artwork will be securely uploaded for QC review.
            </p>
          </>
        )}

        {/* MESSAGES */}

        {message && (
          <p className="upload-message">{message}</p>
        )}

        {/* NAVIGATION BUTTONS */}

        <div className="upload-submit-section">
          {step > 1 && (
            <button
              type="button"
              className="secondary-button"
              onClick={previousStep}
            >
              <ArrowLeft size={17} />
              Back
            </button>
          )}

          {step < 4 && (
            <button
              type="button"
              className="primary-button"
              onClick={nextStep}
            >
              Next Step
              <ArrowRight size={17} />
            </button>
          )}

          {step === 4 && (
            <button
              type="button"
              className="primary-button"
              onClick={nextStep}
            >
              Review Release
              <ArrowRight size={17} />
            </button>
          )}

          {step === 5 && (
            <button
              type="button"
              className="primary-button"
              onClick={submitRelease}
              disabled={isSubmitting}
            >
              <CheckCircle size={17} />
              {isSubmitting ? "Uploading Release..." : "Submit for QC Review"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default UploadMusic;
