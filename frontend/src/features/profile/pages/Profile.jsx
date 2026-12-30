
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Upload,
  FileText,
  X,
  Save,
  Camera,
  CheckCircle2,
  Crown,
  Sparkles,
  LockKeyhole,
} from "lucide-react";

import { useAuth } from "../../../app/providers/AuthProvider";

const IDENTITY_STORAGE_KEY = "apd_identity_document_submitted";

export default function Profile() {
  const { user } = useAuth();

  const isArtistPro = user?.role === "artist_pro";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState("");

  const [documentType, setDocumentType] = useState("Aadhaar Card");
  const [document, setDocument] = useState(null);

  const [identitySubmitted, setIdentitySubmitted] = useState(() => {
    try {
      return localStorage.getItem(IDENTITY_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setFullName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  useEffect(() => {
    if (!profilePicture) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(profilePicture);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [profilePicture]);

  const getInitials = (name) => {
    if (!name) return "AP";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();
  };

  const handleProfilePicture = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Profile picture must be under 5 MB.");
      event.target.value = "";
      return;
    }

    setProfilePicture(file);
  };

  const handleDocument = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, JPG or PNG file.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Identity document must be under 10 MB.");
      event.target.value = "";
      return;
    }

    setDocument(file);
    setMessage("");
    event.target.value = "";
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();

    if (!fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    setMessage(
      "Your profile changes are ready. Database saving will be connected later."
    );
  };

  const handleIdentitySubmit = () => {
    if (!document) {
      alert("Please upload your government identity document first.");
      return;
    }

    try {
      localStorage.setItem(IDENTITY_STORAGE_KEY, "true");
      setIdentitySubmitted(true);
      setDocument(null);

      setMessage(
        "Identity document marked as submitted. You are eligible to prepare and submit releases."
      );
    } catch {
      setMessage(
        "Unable to save the eligibility flag in this browser. Please check your browser storage settings."
      );
    }
  };

  const renderIdentityStatus = () => {
    if (identitySubmitted) {
      return (
        <span className="verification-status approved">
          <CheckCircle2 size={15} />
          Document Submitted
        </span>
      );
    }

    return (
      <span className="verification-status pending">
        <ShieldCheck size={15} />
        Not Submitted
      </span>
    );
  };

  return (
    <div className={`profile-page ${isArtistPro ? "profile-page-pro" : ""}`}>
      {/* PAGE HEADING */}

      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>
            Manage your APD Records account and personal information.
          </p>
        </div>

        {renderIdentityStatus()}
      </div>

      {/* ARTIST PRO BANNER */}

      {isArtistPro && (
        <div className="profile-pro-banner">
          <div className="profile-pro-icon">
            <Crown size={23} />
          </div>

          <div className="profile-pro-content">
            <span>APD RECORDS · ARTIST PRO</span>
            <h2>Your Artist Pro Workspace</h2>
            <p>
              Manage your artist identity and account information
              from your Pro workspace.
            </p>
          </div>

          <div className="profile-pro-decoration">
            <Sparkles size={22} />
          </div>
        </div>
      )}

      <form onSubmit={handleSaveProfile}>
        {/* PERSONAL INFORMATION */}

        <section className="profile-card">
          <div className="profile-section-heading">
            <div className="profile-heading-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Manage your personal account details.</p>
            </div>
          </div>

          {/* PROFILE PICTURE */}

          <div className="profile-picture-section">
            <div className="profile-picture-preview">
              {preview ? (
                <img src={preview} alt="Profile preview" />
              ) : (
                <span>{getInitials(fullName)}</span>
              )}
            </div>

            <div className="profile-picture-content">
              <strong>Profile Picture</strong>
              <p>Upload a professional picture for your account.</p>

              <label
                htmlFor="profile-picture"
                className="profile-picture-upload"
              >
                <Camera size={16} />
                Change Picture
              </label>

              <input
                id="profile-picture"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleProfilePicture}
                hidden
              />

              <small>JPG, PNG or WEBP · Maximum 5 MB</small>
            </div>
          </div>

          <div className="profile-form-grid">
            <div className="profile-field">
              <label>Full Name</label>

              <div className="profile-input-wrap">
                <UserRound size={17} />

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </div>

            <div className="profile-field">
              <label>WhatsApp Number</label>

              <div className="profile-input-wrap">
                <Phone size={17} />

                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="profile-field full-width">
              <label>Registered Email Address</label>

              <div className="profile-input-wrap">
                <Mail size={17} />

                <input
                  type="email"
                  value={email}
                  readOnly
                  disabled
                />
              </div>

              <small>
                This is your registered login email address.
              </small>
            </div>
          </div>
        </section>

        <div className="profile-actions">
          <button type="submit" className="save-profile-btn">
            <Save size={17} />
            Save Profile
          </button>
        </div>
      </form>

      {/* IDENTITY DOCUMENT */}

      <section className="profile-card identity-card">
        <div className="profile-section-heading">
          <div className="profile-heading-icon">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2>Identity Document</h2>
            <p>
              Submit your identity document to establish your artist
              account information.
            </p>
          </div>
        </div>

        {/* SUBMITTED STATE */}

        {identitySubmitted ? (
          <div className="identity-approved">
            <CheckCircle2 size={25} />

            <div>
              <strong>Identity document submitted.</strong>
              <p>
                Your account is eligible to prepare and submit music
                releases to APD Records. No additional approval step
                is required in this workflow.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="identity-information">
              <ShieldCheck size={20} />

              <div>
                <strong>Simple identity submission</strong>
                <p>
                  Select your identity document and submit it.
                  You can proceed with release submissions immediately
                  after completing this step.
                </p>
              </div>
            </div>

            <div className="profile-field">
              <label>Government Identity Document</label>

              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
              >
                <option value="Aadhaar Card">Aadhaar Card</option>
                <option value="PAN Card">PAN Card</option>
                <option value="Voter ID">Voter ID</option>
                <option value="Passport">Passport</option>
                <option value="Driving Licence">Driving Licence</option>
              </select>
            </div>

            <div className="document-upload-area">
              <input
                id="identity-document"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleDocument}
                hidden
              />

              {document ? (
                <div className="selected-document">
                  <FileText size={25} />

                  <div>
                    <strong>{document.name}</strong>
                    <span>
                      {(document.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                  </div>

                  <button
                    type="button"
                    className="remove-document"
                    onClick={() => setDocument(null)}
                    aria-label="Remove document"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="identity-document"
                  className="upload-label"
                >
                  <div className="upload-icon">
                    <Upload size={23} />
                  </div>

                  <strong>Upload Government ID</strong>
                  <span>Click to browse for your document</span>
                  <small>PDF, JPG or PNG · Maximum 10 MB</small>
                </label>
              )}
            </div>

            <button
              type="button"
              className="save-profile-btn verification-submit-btn"
              onClick={handleIdentitySubmit}
              disabled={!document}
            >
              <CheckCircle2 size={17} />
              Submit Identity Document
            </button>
          </>
        )}

        <div className="profile-privacy-note">
          <LockKeyhole size={18} />

          <p>
            This frontend preview does not upload or securely store
            your identity document. Backend storage and access controls
            must be implemented before collecting real identity documents.
          </p>
        </div>
      </section>

      {/* MESSAGE */}

      {message && (
        <div className="profile-message">
          <CheckCircle2 size={17} />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
