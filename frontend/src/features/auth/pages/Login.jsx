
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Music2,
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
    <main className="apd-auth-page apd-login-clean">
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
          Back to website <ArrowRight size={15} />
        </Link>
      </header>

      <section className="apd-auth-layout apd-login-main">
        <div className="apd-auth-card apd-login-card">
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              {step === "password" ? (
                <LockKeyhole size={22} />
              ) : (
                <ShieldCheck size={22} />
              )}
            </div>

            <div className="apd-auth-card-kicker">
              {step === "password" ? "WELCOME BACK" : "ACCOUNT VERIFICATION"}
            </div>

            <h1>
              {step === "password" ? "Sign in" : "Verify your email"}
            </h1>

            <p>
              {step === "password"
                ? "Sign in to continue to your APD RECORDS account."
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
                    placeholder="Enter your email address"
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
                <div className="apd-auth-label-row">
                  <label htmlFor="login-password">Password</label>
                  <Link to="/forgot-password">Forgot password?</Link>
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
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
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
                    Sign in <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="apd-auth-form">
              <div className="apd-auth-field">
                <label htmlFor="login-otp">Verification code</label>

                <div className="apd-auth-input-wrap">
                  <ShieldCheck size={18} />

                  <input
                    id="login-otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="Enter 6-digit code"
                    value={otp}
                    onChange={(event) =>
                      setOtp(
                        event.target.value.replace(/\D/g, "").slice(0, 6)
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
                    Verify and sign in <ArrowRight size={18} />
                  </>
                )}
              </button>

              <button
                type="button"
                className="apd-auth-resend"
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
                className="apd-auth-back-button"
                onClick={backToLogin}
                disabled={loading || resending}
              >
                <ArrowLeft size={15} />
                Back to sign in
              </button>
            </form>
          )}

          {step === "password" && (
            <div className="apd-auth-switch">
              Don't have an account? <Link to="/signup">Create account</Link>
            </div>
          )}

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Secure account access
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        © {new Date().getFullYear()} APD RECORDS.
      </footer>
    </main>
  );
}
