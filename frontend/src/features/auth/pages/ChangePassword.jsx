
import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Music2,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

import api from "../../../services/api";

export default function ChangePassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const email = (searchParams.get("email") || "").trim().toLowerCase();
  const resetToken = location.state?.resetToken || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email || !resetToken) {
      setError(
        "Your password reset session is missing or expired. Please request a new verification code."
      );
      return;
    }

    if (password.length < 8) {
      setError("Your new password must contain at least 8 characters.");
      return;
    }

    if (password.length > 72) {
      setError("Your password cannot exceed 72 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/reset-password", {
        email,
        resetToken,
        password,
        confirmPassword,
      });

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to update your password."
        );
      }

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to reset your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-reset-page">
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

      <section className="apd-auth-layout apd-auth-reset-layout">
        <div className="apd-auth-card apd-auth-reset-card">
          {success ? (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon">
                  <CheckCircle2 size={22} />
                </div>

                <div className="apd-auth-card-kicker">
                  ACCOUNT RECOVERY · COMPLETED
                </div>

                <h1>Password updated!</h1>

                <p>
                  Your APD RECORDS account password has been
                  successfully changed. You can now sign in
                  using your new password.
                </p>
              </div>

              <div className="apd-auth-message">
                <CheckCircle2 size={17} />
                <span>Your new password is active.</span>
              </div>

              <button
                type="button"
                className="apd-auth-submit"
                onClick={() => navigate("/login", { replace: true })}
              >
                Continue to login
                <ArrowRight size={18} />
              </button>

              <div className="apd-auth-security">
                <ShieldCheck size={15} />
                Your account security matters
              </div>
            </>
          ) : (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon">
                  <LockKeyhole size={22} />
                </div>

                <div className="apd-auth-card-kicker">
                  ACCOUNT RECOVERY · STEP 2 OF 2
                </div>

                <h1>Create new password</h1>

                <p>
                  Your email has been verified. Create a new
                  secure password for your APD RECORDS account.
                </p>
              </div>

              <div className="apd-auth-message">
                <CheckCircle2 size={17} />
                <span>
                  Email verified: <strong>{email || "Not available"}</strong>
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  margin: "18px 0 24px",
                }}
              >
                <div
                  style={{
                    height: "5px",
                    flex: 1,
                    borderRadius: "10px",
                    background: "#fff",
                  }}
                />

                <div
                  style={{
                    height: "5px",
                    flex: 1,
                    borderRadius: "10px",
                    background: "#fff",
                  }}
                />
              </div>

              {error && (
                <div
                  className="apd-auth-message apd-auth-error"
                  role="alert"
                >
                  {error}
                </div>
              )}

              <form className="apd-auth-form" onSubmit={handleSubmit}>
                <div className="apd-auth-field">
                  <label htmlFor="new-password">
                    New password
                  </label>

                  <div className="apd-auth-input-wrap">
                    <KeyRound size={18} />

                    <input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError("");
                      }}
                      minLength={8}
                      maxLength={72}
                      required
                      disabled={loading}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "inherit",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        padding: "4px",
                      }}
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>

                  <span className="apd-auth-field-hint">
                    Use at least 8 characters.
                  </span>
                </div>

                <div className="apd-auth-field">
                  <label htmlFor="confirm-password">
                    Confirm new password
                  </label>

                  <div className="apd-auth-input-wrap">
                    <LockKeyhole size={18} />

                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Enter new password again"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(event) => {
                        setConfirmPassword(event.target.value);
                        setError("");
                      }}
                      maxLength={72}
                      required
                      disabled={loading}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((value) => !value)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "inherit",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        padding: "4px",
                      }}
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
                  disabled={
                    loading ||
                    !email ||
                    !resetToken ||
                    !password ||
                    !confirmPassword
                  }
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

              {!resetToken && (
                <div
                  className="apd-auth-message apd-auth-error"
                  role="alert"
                >
                  Your reset session is unavailable. Please{" "}
                  <Link to="/forgot-password">
                    request a new reset code
                  </Link>.
                </div>
              )}

              <div className="apd-auth-switch">
                Need to start again?{" "}
                <Link to="/forgot-password">
                  Request a new reset code
                </Link>
              </div>

              <div className="apd-auth-security">
                <ShieldCheck size={15} />
                Secure password recovery
              </div>
            </>
          )}
        </div>
      </section>

      <footer className="apd-auth-footer">
        © {new Date().getFullYear()} APD RECORDS.
      </footer>
    </main>
  );
}
