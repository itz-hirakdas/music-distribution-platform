
import { useState } from "react";
import {
  Settings as SettingsIcon,
  UserRound,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  Lock,
  Globe,
  Save,
  Crown,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../../app/providers/AuthProvider";

export default function Settings() {
  const { user } = useAuth();
  const isArtistPro = user?.role === "artist_pro";

  const [notifications, setNotifications] = useState({
    releaseUpdates: true,
    qcUpdates: true,
    earningsUpdates: true,
    announcements: false,
    emailNotifications: true,
  });

  const [language, setLanguage] = useState("English");
  const [twoFactor, setTwoFactor] = useState(false);

  const toggleNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    alert("Settings are ready. Database integration will be added later.");
  };

  const notificationItems = [
    {
      key: "releaseUpdates",
      title: "Release Updates",
      description: "Get updates when your releases change status.",
    },
    {
      key: "qcUpdates",
      title: "QC Review Updates",
      description: "Receive notifications about QC review decisions.",
    },
    {
      key: "earningsUpdates",
      title: isArtistPro ? "Royalty Updates" : "Earnings Updates",
      description: isArtistPro
        ? "Receive updates about royalty reports and earnings."
        : "Receive updates about your earnings reports.",
    },
    {
      key: "announcements",
      title: "Platform Announcements",
      description: "News, maintenance and important announcements.",
    },
    {
      key: "emailNotifications",
      title: "Email Notifications",
      description: "Receive account notifications through email.",
    },
  ];

  return (
    <div className={`settings-page ${isArtistPro ? "settings-page-pro" : ""}`}>
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences and security.</p>
        </div>

        <div className="settings-heading-icon">
          <SettingsIcon size={23} />
        </div>
      </div>

      {isArtistPro && (
        <div className="settings-pro-banner">
          <div className="settings-pro-icon">
            <Crown size={23} />
          </div>

          <div className="settings-pro-content">
            <strong>Artist Pro Workspace</strong>
            <p>
              Customize your professional workspace, royalty notifications
              and account preferences from one place.
            </p>
          </div>

          <span className="settings-pro-badge">
            <Sparkles size={12} />
            PRO
          </span>
        </div>
      )}

      <form onSubmit={handleSave}>
        {/* ACCOUNT SETTINGS */}
        <section className="settings-card">
          <div className="settings-section-heading">
            <div className="settings-icon">
              <UserRound size={19} />
            </div>

            <div>
              <h2>Account Settings</h2>
              <p>Manage your basic account preferences.</p>
            </div>
          </div>

          <div className="settings-info-row">
            <div>
              <strong>Account Email</strong>
              <span>Your registered email address</span>
            </div>

            <span className="settings-value">Manage in My Profile</span>
          </div>

          <div className="settings-info-row">
            <div>
              <strong>Account Type</strong>
              <span>Your current APD Records account type.</span>
            </div>

            <span className="settings-value">
              {isArtistPro ? "Artist Pro" : "Artist"}
            </span>
          </div>

          {isArtistPro && (
            <div className="settings-info-row">
              <div>
                <strong>Workspace</strong>
                <span>Your professional artist workspace.</span>
              </div>

              <span className="settings-value settings-pro-value">
                <Crown size={14} />
                Pro Workspace
              </span>
            </div>
          )}
        </section>

        {/* SECURITY */}
        <section className="settings-card">
          <div className="settings-section-heading">
            <div className="settings-icon">
              <ShieldCheck size={19} />
            </div>

            <div>
              <h2>Security</h2>
              <p>Protect your APD Records account.</p>
            </div>
          </div>

          <div className="settings-info-row">
            <div className="settings-row-icon">
              <Lock size={18} />

              <div>
                <strong>Password</strong>
                <span>Keep your account password secure.</span>
              </div>
            </div>

            <span className="settings-value">
              Password management coming soon
            </span>
          </div>

          <div className="settings-info-row">
            <div className="settings-row-icon">
              <ShieldCheck size={18} />

              <div>
                <strong>Two-Factor Authentication</strong>
                <span>
                  Add another layer of account protection.
                </span>
              </div>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={() => setTwoFactor((previous) => !previous)}
              />

              <span className="settings-switch-slider" />
            </label>
          </div>

          <p className="settings-security-note">
            Two-factor authentication is currently a visual preference.
            It is not connected to an authentication service yet.
          </p>
        </section>

        {/* NOTIFICATIONS */}
        <section className="settings-card">
          <div className="settings-section-heading">
            <div className="settings-icon">
              <Bell size={19} />
            </div>

            <div>
              <h2>Notifications</h2>
              <p>Choose which updates you want to receive.</p>
            </div>
          </div>

          {notificationItems.map((item) => (
            <div className="settings-info-row" key={item.key}>
              <div>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>

              <label className="settings-switch">
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => toggleNotification(item.key)}
                />

                <span className="settings-switch-slider" />
              </label>
            </div>
          ))}
        </section>

        {/* PREFERENCES */}
        <section className="settings-card">
          <div className="settings-section-heading">
            <div className="settings-icon">
              <SlidersHorizontal size={19} />
            </div>

            <div>
              <h2>Preferences</h2>
              <p>Customize your dashboard experience.</p>
            </div>
          </div>

          <div className="settings-field">
            <label>
              <Globe size={16} />
              Dashboard Language
            </label>

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Bengali">Bengali</option>
            </select>
          </div>
        </section>

        {/* SAVE */}
        <div className="settings-save-area">
          <button type="submit" className="settings-save-btn">
            <Save size={17} />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
