
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Music2,
  ShieldCheck,
  Disc3,
  CheckCircle2,
} from "lucide-react";
import api from "../../../services/api";
import "../../../styles/auth.css";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      setMessage("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name: normalizedName,
        email: normalizedEmail,
        password,
        confirmPassword,
      });

      navigate(
        `/verify-email?email=${encodeURIComponent(normalizedEmail)}`,
        { replace: true }
      );
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "";

      if (
        errorMessage.includes(
          "account was created, but the verification email could not be sent"
        )
      ) {
        navigate(
          `/verify-email?email=${encodeURIComponent(normalizedEmail)}`,
          { replace: true }
        );
        return;
      }

      setMessage(
        errorMessage || "Account creation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-signup-page">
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

      <section className="apd-auth-layout apd-auth-signup-layout">
        <div className="apd-auth-intro">
          <div className="apd-auth-eyebrow">
            <span className="apd-auth-eyebrow-dot" />
            YOUR JOURNEY STARTS HERE
          </div>

          <h1>
            Make music.
            <br />
            Build your
            <br />
            <span>own legacy.</span>
          </h1>

          <p className="apd-auth-description">
            Your talent deserves a worldwide audience. Join APD
            RECORDS and take the next step in your independent
            music career.
          </p>

          <div className="apd-auth-feature-list">
            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <Disc3 size={19} />
              </span>
              <div className="apd-auth-feature-content">
                <strong>Worldwide distribution</strong>
                <span>Bring your releases to a global audience.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <ShieldCheck size={19} />
              </span>
              <div className="apd-auth-feature-content">
                <strong>Your artist account</strong>
                <span>Manage your music from one place.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <CheckCircle2 size={19} />
              </span>
              <div className="apd-auth-feature-content">
                <strong>Simple and secure</strong>
                <span>Protected account and email verification.</span>
              </div>
            </div>
          </div>

          <div className="apd-auth-editorial-note">
            CREATE WITHOUT LIMITS.
          </div>
        </div>

        <div className="apd-auth-card apd-auth-signup-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              <UserRound size={21} />
            </div>

            <div className="apd-auth-card-kicker">
              JOIN THE APD COMMUNITY
            </div>

            <h2>Create your account</h2>

            <p>
              Start your artist journey with APD RECORDS.
              It only takes a moment.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="apd-auth-form">
            <div className="apd-auth-field">
              <label htmlFor="signup-name">Full name</label>

              <div className="apd-auth-input-wrap">
                <UserRound className="apd-auth-input-icon" size={18} />

                <input
                  id="signup-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setMessage("");
                  }}
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="apd-auth-field">
              <label htmlFor="signup-email">Email address</label>

              <div className="apd-auth-input-wrap">
                <Mail className="apd-auth-input-icon" size={18} />

                <input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setMessage("");
                  }}
                  autoComplete="email"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="apd-auth-field">
              <label htmlFor="signup-password">Password</label>

              <div className="apd-auth-input-wrap">
                <LockKeyhole className="apd-auth-input-icon" size={18} />

                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setMessage("");
                  }}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="apd-auth-eye"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="apd-auth-field">
              <label htmlFor="signup-confirm">Confirm password</label>

              <div className="apd-auth-input-wrap">
                <LockKeyhole className="apd-auth-input-icon" size={18} />

                <input
                  id="signup-confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setMessage("");
                  }}
                  autoComplete="new-password"
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="apd-auth-eye"
                  onClick={() => setShowConfirm((previous) => !previous)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {message && (
              <div
                className="apd-auth-message apd-auth-error"
                role="alert"
              >
                {message}
              </div>
            )}

            <button
              className="apd-auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create artist account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="apd-auth-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="apd-auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Your personal information is kept secure.
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        <span>© {new Date().getFullYear()} APD RECORDS.</span>
        <span>Independent music. Worldwide reach.</span>
      </footer>
    </main>
  );
}
