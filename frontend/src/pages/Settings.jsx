
import { useState } from "react";
import {
  Settings as SettingsIcon,
  UserRound,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  Mail,
  Lock,
  Globe,
  Save,
} from "lucide-react";

export default function Settings() {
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

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account preferences and security.</p>
        </div>
        <div className="settings-heading-icon">
          <SettingsIcon size={23} />
        </div>
      </div>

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
              <span>Artist, Label or Distributor</span>
            </div>
            <span className="settings-value">Manage in My Profile</span>
          </div>
        </section>

        {/* SECURITY */}

        <section className="settings-card">
          <div className="settings-section-heading">
            <div className="settings-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h2>Security</h2>
              <p>Protect your PulseNote account.</p>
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
            <span className="settings-value">Password management coming soon</span>
          </div>

          <div className="settings-info-row">
            <div className="settings-row-icon">
              <ShieldCheck size={18} />
              <div>
                <strong>Two-Factor Authentication</strong>
                <span>Add another layer of account protection.</span>
              </div>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={() => setTwoFactor(!twoFactor)}
              />
              <span className="settings-switch-slider" />
            </label>
          </div>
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

          {[
            {
              key: "releaseUpdates",
              title: "Release Updates",
              description: "Get updates when your releases change status.",
            },
            {
              key: "qcUpdates",
              title: "QC Review Updates",
              description: "Receive notifications about QC approval or rejection.",
            },
            {
              key: "earningsUpdates",
              title: "Earnings Updates",
              description: "Receive updates about your earnings reports.",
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
          ].map((item) => (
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
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Bengali">Bengali</option>
            </select>
          </div>
        </section>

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
