
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  CheckCircle2,
  Music2,
  ShieldCheck,
  LockKeyhole,
  Headphones,
} from "lucide-react";
import api from "../../../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });

      setMessage(
        response.data?.message ||
          "If an account exists with this email, you will receive password recovery instructions."
      );
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-recovery-page">
      <div className="apd-auth-decoration apd-auth-decoration-one" />
      <div className="apd-auth-decoration apd-auth-decoration-two" />
      <div className="apd-auth-grid-pattern" />

      <header className="apd-auth-topbar">
        <Link to="/" className="apd-auth-brand">
          <span className="apd-auth-brand-icon">
            <Music2 size={22} />
          </span>
          <span>
            APD <strong>RECORDS</strong>
          </span>
        </Link>

        <Link to="/" className="apd-auth-back-home">
          <ArrowLeft size={15} />
          Back to website
        </Link>
      </header>

      <section className="apd-auth-layout apd-auth-recovery-layout">
        <div className="apd-auth-intro">
          <div className="apd-auth-eyebrow">
            <span className="apd-auth-eyebrow-dot" />
            ACCOUNT RECOVERY
          </div>

          <h1>
            Your music
            <br />
            journey
            <br />
            <span>continues.</span>
          </h1>

          <p className="apd-auth-description">
            A forgotten password shouldn't interrupt your creative
            journey. Recover your account securely and get back
            to managing your music.
          </p>

          <div className="apd-auth-feature-list">
            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <LockKeyhole size={19} />
              </span>
              <div>
                <strong>Secure recovery</strong>
                <span>Reset access through your registered email.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <ShieldCheck size={19} />
              </span>
              <div>
                <strong>Account protection</strong>
                <span>Your account security remains our priority.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <Headphones size={19} />
              </span>
              <div>
                <strong>Back to creating</strong>
                <span>Return to your artist dashboard.</span>
              </div>
            </div>
          </div>

          <div className="apd-auth-editorial-note">
            <span className="apd-auth-editorial-line" />
            <span>YOUR NEXT CHAPTER STARTS HERE.</span>
          </div>
        </div>

        <div className="apd-auth-card apd-auth-recovery-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              <LockKeyhole size={21} />
            </div>

            <div className="apd-auth-card-kicker">
              PASSWORD ASSISTANCE
            </div>

            <h2>Forgot your password?</h2>

            <p>
              Enter the email address linked to your APD RECORDS
              account. We'll send recovery instructions if an
              account exists.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="apd-auth-form">
            <div className="apd-auth-field">
              <label htmlFor="forgot-email">
                Registered email address
              </label>

              <div className="apd-auth-input-wrap">
                <Mail size={18} />

                <input
                  id="forgot-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setMessage("");
                    setMessageType("");
                  }}
                  autoComplete="email"
                  maxLength={254}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {message && (
              <div
                className={`apd-auth-message ${
                  messageType === "success"
                    ? "apd-auth-success"
                    : "apd-auth-error"
                }`}
                role="status"
              >
                {messageType === "success" && (
                  <CheckCircle2 size={18} />
                )}
                <span>{message}</span>
              </div>
            )}

            <button
              className="apd-auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                "Sending instructions..."
              ) : (
                <>
                  Send recovery instructions
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="apd-auth-divider">
            <span />
            <span>REMEMBERED YOUR PASSWORD?</span>
            <span />
          </div>

          <p className="apd-auth-switch">
            <Link to="/login">
              <ArrowLeft size={15} />
              Back to sign in
            </Link>
          </p>

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Secure password recovery by APD RECORDS.
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        <span>
          © {new Date().getFullYear()} APD RECORDS.
        </span>
        <span>Independent music. Worldwide reach.</span>
      </footer>
    </main>
  );
}
