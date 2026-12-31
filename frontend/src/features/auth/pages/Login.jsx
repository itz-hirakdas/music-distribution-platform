
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Music2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import api from "../../../services/api";
import { useAuth } from "../../../app/providers/AuthProvider";

export default function Login() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [step, setStep] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  useEffect(() => {
    if (step !== "otp" || countdown <= 0) return;

    const timer = setTimeout(() => {
      setCountdown((value) => Math.max(0, value - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [step, countdown]);

  async function handleLogin(event) {
    event.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      if (!response?.requiresOtp) {
        throw new Error("OTP verification could not be started.");
      }

      setEmail(response.email || email.trim().toLowerCase());
      setPassword("");
      setOtp("");
      setCountdown(60);
      setStep("otp");
      setMessage(
        response.message || "Verification code sent to your email."
      );
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Unable to sign in."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify(event) {
    event.preventDefault();
    setMessage("");

    const cleanOtp = otp.replace(/\D/g, "");

    if (cleanOtp.length !== 6) {
      setMessage("Enter the complete 6-digit verification code.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/verify-login-otp", {
        email: email.trim().toLowerCase(),
        otp: cleanOtp,
      });

      const user = await refreshUser();

      if (!user) {
        throw new Error(
          "Session could not be confirmed. Please sign in again."
        );
      }

      navigate("/artist", { replace: true });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Verification failed."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (countdown > 0 || resending || loading) return;

    setMessage("");

    try {
      setResending(true);

      const response = await api.post("/auth/resend-login-otp", {
        email: email.trim().toLowerCase(),
      });

      setOtp("");
      setCountdown(60);
      setMessage(response?.message || "New verification code sent.");
      setMessageType("success");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Unable to resend verification code.";

      setMessage(errorMessage);
      setMessageType("error");

      const match = errorMessage.match(/wait (\d+) seconds/i);
      if (match) setCountdown(Number(match[1]));
    } finally {
      setResending(false);
    }
  }

  function backToLogin() {
    setStep("password");
    setOtp("");
    setMessage("");
    setCountdown(0);
  }

  return (
    <main className="apd-auth-page">
      <div className="apd-auth-decoration apd-auth-decoration-one" />
      <div className="apd-auth-decoration apd-auth-decoration-two" />
      <div className="apd-auth-grid-pattern" />

      <header className="apd-auth-topbar">
        <Link to="/" className="apd-auth-brand">
          <span className="apd-auth-brand-icon">
            <Music2 size={22} />
          </span>
          <span>APD <strong>RECORDS</strong></span>
        </Link>

        <Link to="/" className="apd-auth-back-home">
          <ArrowLeft size={15} />
          Back to website
        </Link>
      </header>

      <section className="apd-auth-layout">
        <div className="apd-auth-intro">
          <div className="apd-auth-eyebrow">
            <span className="apd-auth-eyebrow-dot" />
            YOUR MUSIC. YOUR FUTURE.
          </div>

          <h1>
            Welcome
            <br />
            back to
            <br />
            <span>your stage.</span>
          </h1>

          <p className="apd-auth-description">
            Your music journey continues here. Sign in to manage
            your releases, track your performance and grow your
            independent music career.
          </p>

          <div className="apd-auth-feature-list">
            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <Music2 size={19} />
              </span>
              <div>
                <strong>Manage your releases</strong>
                <span>Keep your music distribution organized.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <ShieldCheck size={19} />
              </span>
              <div>
                <strong>Secure artist access</strong>
                <span>Protected login with email verification.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <CheckCircle2 size={19} />
              </span>
              <div>
                <strong>Your career dashboard</strong>
                <span>Access your music and artist account.</span>
              </div>
            </div>
          </div>

          <div className="apd-auth-editorial-note">
            <span className="apd-auth-editorial-line" />
            <span>YOUR JOURNEY. YOUR LEGACY.</span>
          </div>
        </div>

        <div className="apd-auth-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              {step === "password" ? (
                <LockKeyhole size={21} />
              ) : (
                <ShieldCheck size={21} />
              )}
            </div>

            <div className="apd-auth-card-kicker">
              {step === "password"
                ? "ARTIST ACCOUNT ACCESS"
                : "SECURITY VERIFICATION"}
            </div>

            <h2>
              {step === "password"
                ? "Welcome back"
                : "Verify your email"}
            </h2>

            <p>
              {step === "password"
                ? "Sign in to continue your music journey with APD RECORDS."
                : `Enter the 6-digit verification code sent to ${email}.`}
            </p>
          </div>

          {step === "password" ? (
            <form onSubmit={handleLogin} className="apd-auth-form">
              <div className="apd-auth-field">
                <label htmlFor="login-email">Email address</label>

                <div className="apd-auth-input-wrap">
                  <Mail size={18} />

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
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
                <div className="apd-auth-login-label-row">
                  <label htmlFor="login-password">Password</label>
                  <Link
                    className="apd-auth-secondary"
                    to="/forgot-password"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="apd-auth-input-wrap">
                  <LockKeyhole size={18} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setMessage("");
                    }}
                    autoComplete="current-password"
                    required
                    disabled={loading}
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
              </div>

              {message && (
                <div
                  className={`apd-auth-message ${
                    messageType === "success"
                      ? "apd-auth-success"
                      : "apd-auth-error"
                  }`}
                  role="alert"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="apd-auth-submit"
                disabled={loading}
              >
                {loading ? (
                  "Please wait..."
                ) : (
                  <>
                    Sign in to your account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="apd-auth-form">
              <div className="apd-auth-field">
                <label htmlFor="login-otp">
                  6-digit verification code
                </label>

                <div className="apd-auth-input-wrap">
                  <LockKeyhole size={18} />

                  <input
                    id="login-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="Enter 6-digit code"
                    value={otp}
                    onChange={(event) =>
                      setOtp(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6)
                      )
                    }
                    maxLength={6}
                    required
                    disabled={loading}
                    autoFocus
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
                  role="alert"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="apd-auth-submit"
                disabled={loading || otp.length !== 6}
              >
                {loading ? (
                  "Verifying..."
                ) : (
                  <>
                    Verify and sign in
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <button
                type="button"
                className="apd-auth-submit"
                style={{
                  background: "#ffffff",
                  color: "#292929",
                  borderColor: "#e5e5e5",
                }}
                onClick={handleResend}
                disabled={loading || resending || countdown > 0}
              >
                {resending
                  ? "Sending..."
                  : countdown > 0
                    ? `Resend code in ${countdown}s`
                    : "Resend verification code"}
              </button>

              <button
                type="button"
                className="apd-auth-secondary"
                onClick={backToLogin}
                disabled={loading || resending}
                style={{
                  border: 0,
                  background: "transparent",
                  cursor: "pointer",
                  padding: "8px",
                  textAlign: "center",
                }}
              >
                <ArrowLeft
                  size={14}
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                    marginRight: "6px",
                  }}
                />
                Back to sign in
              </button>
            </form>
          )}

          {step === "password" && (
            <>
              <div className="apd-auth-divider">
                <span />
                <span>NEW TO APD RECORDS?</span>
                <span />
              </div>

              <p className="apd-auth-switch">
                Don't have an account?{" "}
                <Link to="/signup">Create an account</Link>
              </p>
            </>
          )}

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Your account and personal information are protected.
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
