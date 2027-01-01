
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

    if (normalizedName.length > 80) {
      setMessage("Your name is too long.");
      return;
    }

    if (!normalizedEmail) {
      setMessage("Please enter your email address.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password.length > 72) {
      setMessage("Password is too long.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        name: normalizedName,
        email: normalizedEmail,
        password,
        confirmPassword,
      });

      const registeredEmail =
        response.user?.email || normalizedEmail;

      navigate(
        `/verify-email?email=${encodeURIComponent(registeredEmail)}`,
        { replace: true }
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Account creation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-signup-page">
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

      <section className="apd-auth-layout apd-auth-signup-layout">
        <div className="apd-auth-card apd-auth-signup-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              <UserRound size={22} />
            </div>

            <div className="apd-auth-card-kicker">
              JOIN APD RECORDS
            </div>

            <h1>Create your account</h1>

            <p>
              Create your artist account and start your journey
              with APD RECORDS.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="apd-auth-form">
            <div className="apd-auth-field">
              <label htmlFor="signup-name">Full name</label>

              <div className="apd-auth-input-wrap">
                <UserRound size={18} />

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
                <Mail size={18} />

                <input
                  id="signup-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setMessage("");
                  }}
                  autoComplete="email"
                  maxLength={254}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="apd-auth-field">
              <label htmlFor="signup-password">Password</label>

              <div className="apd-auth-input-wrap">
                <LockKeyhole size={18} />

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
                  maxLength={72}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="apd-auth-eye"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="apd-auth-field">
              <label htmlFor="signup-confirm">
                Confirm password
              </label>

              <div className="apd-auth-input-wrap">
                <LockKeyhole size={18} />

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
                  onClick={() =>
                    setShowConfirm((previous) => !previous)
                  }
                  aria-label={
                    showConfirm ? "Hide password" : "Show password"
                  }
                >
                  {showConfirm ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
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
                  Create account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="apd-auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </div>

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Your account information is protected.
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        © {new Date().getFullYear()} APD RECORDS.
      </footer>
    </main>
  );
}
