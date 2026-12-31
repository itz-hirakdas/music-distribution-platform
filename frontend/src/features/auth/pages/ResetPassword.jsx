
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  Music2,
  ShieldCheck,
  Disc3,
  KeyRound,
} from "lucide-react";

import api from "../../../services/api";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("Your password reset link is invalid or missing.");
      return;
    }

    if (password.length < 8 || password.length > 72) {
      setError("Password must contain between 8 and 72 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/reset-password", {
        token,
        password,
        confirmPassword,
      });

      if (response?.success === true) {
        setSuccess(true);
        setPassword("");
        setConfirmPassword("");
        setError("");
      } else {
        setError(
          response?.message || "Unable to reset your password."
        );
      }
    } catch (err) {
      setError(
        err.message ||
          "This reset link is invalid or expired. Please request a new one."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-reset-page">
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

      <section className="apd-auth-layout apd-auth-reset-layout">
        <div className="apd-auth-intro">
          <div className="apd-auth-eyebrow">
            <span className="apd-auth-eyebrow-dot" />
            ACCOUNT SECURITY
          </div>

          <h1>
            Protect your
            <br />
            creative
            <br />
            <span>identity.</span>
          </h1>

          <p className="apd-auth-description">
            Create a new password and keep your music career,
            releases and artist account protected.
          </p>

          <div className="apd-auth-feature-list">
            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <KeyRound size={19} />
              </span>
              <div>
                <strong>Choose a strong password</strong>
                <span>Use at least 8 characters.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <ShieldCheck size={19} />
              </span>
              <div>
                <strong>Keep your account secure</strong>
                <span>Protect your personal artist workspace.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <Disc3 size={19} />
              </span>
              <div>
                <strong>Return to your music</strong>
                <span>Your next release is waiting.</span>
              </div>
            </div>
          </div>

          <div className="apd-auth-editorial-note">
            <span className="apd-auth-editorial-line" />
            <span>YOUR MUSIC. YOUR IDENTITY. YOUR FUTURE.</span>
          </div>
        </div>

        <div className="apd-auth-card apd-auth-reset-card">
          {success ? (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon apd-auth-success-icon">
                  <CheckCircle2 size={23} />
                </div>

                <div className="apd-auth-card-kicker">
                  PASSWORD RECOVERY COMPLETE
                </div>

                <h2>Password updated!</h2>

                <p>
                  Your password has been changed successfully.
                  You can now sign in using your new password.
                </p>
              </div>

              <div className="apd-auth-message apd-auth-success">
                <CheckCircle2 size={19} />
                <span>
                  Your APD RECORDS account password has been updated.
                </span>
              </div>

              <Link
                to="/login"
                className="apd-auth-submit apd-auth-submit-link"
              >
                Continue to login
                <ArrowRight size={18} />
              </Link>

              <div className="apd-auth-security">
                <ShieldCheck size={15} />
                Your account is ready for secure access.
              </div>
            </>
          ) : (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon">
                  <LockKeyhole size={21} />
                </div>

                <div className="apd-auth-card-kicker">
                  CREATE NEW CREDENTIALS
                </div>

                <h2>Reset password</h2>

                <p>
                  Choose a new password for your APD RECORDS
                  account. Make sure it is secure and memorable.
                </p>
              </div>

              {!token && (
                <div className="apd-auth-message apd-auth-error" role="alert">
                  Your reset link is missing. Please request a new one.
                </div>
              )}

              {error && (
                <div className="apd-auth-message apd-auth-error" role="alert">
                  {error}
                </div>
              )}

              <form
                className="apd-auth-form"
                onSubmit={handleSubmit}
              >
                <div className="apd-auth-field">
                  <label htmlFor="reset-password">
                    New password
                  </label>

                  <div className="apd-auth-input-wrap">
                    <LockKeyhole size={18} />

                    <input
                      id="reset-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError("");
                      }}
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={72}
                      required
                      disabled={!token || loading}
                    />

                    <button
                      type="button"
                      className="apd-auth-eye"
                      onClick={() =>
                        setShowPassword((value) => !value)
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

                  <span className="apd-auth-field-hint">
                    Password must contain 8–72 characters.
                  </span>
                </div>

                <div className="apd-auth-field">
                  <label htmlFor="confirm-reset-password">
                    Confirm new password
                  </label>

                  <div className="apd-auth-input-wrap">
                    <LockKeyhole size={18} />

                    <input
                      id="confirm-reset-password"
                      type={
                        showConfirmPassword ? "text" : "password"
                      }
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(event) => {
                        setConfirmPassword(event.target.value);
                        setError("");
                      }}
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={72}
                      required
                      disabled={!token || loading}
                    />

                    <button
                      type="button"
                      className="apd-auth-eye"
                      onClick={() =>
                        setShowConfirmPassword((value) => !value)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="apd-auth-submit"
                  disabled={!token || loading}
                >
                  {loading ? (
                    "Updating password..."
                  ) : (
                    <>
                      Update password
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="apd-auth-divider">
                <span />
                <span>NEED ANOTHER RESET LINK?</span>
                <span />
              </div>

              <p className="apd-auth-switch">
                <Link to="/forgot-password">
                  <ArrowLeft size={15} />
                  Request a new reset link
                </Link>
              </p>

              <div className="apd-auth-security">
                <ShieldCheck size={15} />
                Secure password recovery by APD RECORDS.
              </div>
            </>
          )}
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
