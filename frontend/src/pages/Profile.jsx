
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  Upload,
  FileText,
  X,
  Save,
  Building2,
} from "lucide-react";

export default function Profile() {
  const [accountType, setAccountType] = useState("");
  const [fullName, setFullName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [documentType, setDocumentType] = useState("Aadhaar Card");
  const [document, setDocument] = useState(null);

  const handleDocument = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, JPG, or PNG file.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be under 10 MB.");
      event.target.value = "";
      return;
    }

    setDocument(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert(
      "Profile form completed. Database and secure document upload will be connected later."
    );
  };

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>
            Manage your personal information and verify your PulseNote account.
          </p>
        </div>

        <span className="verification-status pending">
          <ShieldCheck size={15} />
          Not Verified
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        {/* PERSONAL INFORMATION */}

        <section className="profile-card">
          <div className="profile-section-heading">
            <div className="profile-heading-icon">
              <UserRound size={20} />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Your basic account details.</p>
            </div>
          </div>

          <div className="profile-form-grid">

            <div className="profile-field full-width">
              <label>Who are you?</label>

              <div className="profile-input-wrap">
                <Building2 size={17} />

                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                  required
                >
                  <option value="">Select account type</option>
                  <option value="Artist">Artist</option>
                  <option value="Label">Label</option>
                  <option value="Distributor">Distributor</option>
                </select>
              </div>
            </div>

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
                  required
                />
              </div>
            </div>

            <div className="profile-field full-width">
              <label>Email Address</label>

              <div className="profile-input-wrap">
                <Mail size={17} />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                />
              </div>
            </div>

          </div>
        </section>

        {/* IDENTITY VERIFICATION */}

        <section className="profile-card">
          <div className="profile-section-heading">
            <div className="profile-heading-icon">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h2>Identity Verification</h2>
              <p>
                Submit an identity document to verify your account.
              </p>
            </div>
          </div>

          <div className="profile-field">
            <label>Select Document Type</label>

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

                <strong>Upload Supporting Document</strong>
                <span>Click to browse or select a file</span>
                <small>PDF, JPG or PNG · Maximum 10 MB</small>
              </label>
            )}
          </div>

          <div className="profile-privacy-note">
            <ShieldCheck size={18} />

            <p>
              Identity documents contain sensitive personal information.
              They must be stored securely with restricted access.
            </p>
          </div>
        </section>

        {/* SAVE BUTTON */}

        <div className="profile-actions">
          <button type="submit" className="save-profile-btn">
            <Save size={17} />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
