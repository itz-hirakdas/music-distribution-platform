
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  CheckCircle2,
  Music2,
} from "lucide-react";
import api from "../../../services/api";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await api.post("/auth/forgot-password", {
        email: normalizedEmail,
      });

      setMessage(
        response.data?.message ||
          "If an account exists with this email, a verification code has been sent."
      );
      setMessageType("success");

      navigate(
        `/reset-password?email=${encodeURIComponent(normalizedEmail)}`
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to send the verification code. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-recovery-page">
      <header className="apd-auth-topbar">
        <Link to="/" className="apd-auth-brand">
          <span className="apd-auth-brand-icon">
            <Music2 size={20} />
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
        <div className="apd-auth-card apd-auth-recovery-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              <Mail size={22} />
            </div>

            <div className="apd-auth-card-kicker">
              ACCOUNT RECOVERY
            </div>

            <h1>Forgot password?</h1>

            <p>
              Enter your registered email address. We'll send a
              six-digit verification code to help you reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="apd-auth-form">
            <div className="apd-auth-field">
              <label htmlFor="forgot-email">Email address</label>

              <div className="apd-auth-input-wrap">
                <Mail size={18} />

                <input
                  id="forgot-email"
                  type="email"
                  placeholder="Enter your email address"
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
                "Sending verification code..."
              ) : (
                <>
                  Send verification code
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="apd-auth-switch">
            <Link to="/login">
              <ArrowLeft size={15} />
              Back to sign in
            </Link>
          </p>

          <div className="apd-auth-security">
            Your account security is our priority.
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        <span>© {new Date().getFullYear()} APD RECORDS.</span>
      </footer>
    </main>
  );
}
