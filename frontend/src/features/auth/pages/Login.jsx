
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

import api from "../../../services/api";
import { useAuth } from "../../../app/providers/AuthProvider";
import Snowfall from "../../../components/Snowfall";

export default function Login() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [step, setStep] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    if (step !== "otp" || resendCountdown <= 0) return;

    const timer = setTimeout(() => {
      setResendCountdown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [step, resendCountdown]);

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      if (!response?.requiresOtp) {
        throw new Error(
          "The server did not start OTP verification. Please try again."
        );
      }

      setEmail(response.email || email.trim().toLowerCase());
      setPassword("");
      setOtp("");
      setResendCountdown(60);
      setStep("otp");

      setMessage(
        response.message || "A verification code has been sent to your email."
      );
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to sign in. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit(event) {
    event.preventDefault();
    setMessage("");

    const cleanOtp = otp.replace(/\D/g, "");

    if (cleanOtp.length !== 6) {
      setMessage("Please enter the complete 6-digit verification code.");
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
          "OTP verified, but your session could not be confirmed. Please sign in again."
        );
      }

      navigate("/artist", { replace: true });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "OTP verification failed. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    if (resendCountdown > 0 || resending || loading) return;

    setMessage("");

    try {
      setResending(true);

      const response = await api.post("/auth/resend-login-otp", {
        email: email.trim().toLowerCase(),
      });

      setOtp("");
      setResendCountdown(60);

      setMessage(
        response?.message || "A new verification code has been sent."
      );
      setMessageType("success");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Unable to resend the verification code.";

      setMessage(errorMessage);
      setMessageType("error");

      // Synchronize the countdown if the server reports remaining cooldown.
      const secondsMatch = errorMessage.match(/wait (\d+) seconds/i);

      if (secondsMatch) {
        setResendCountdown(Number(secondsMatch[1]));
      }
    } finally {
      setResending(false);
    }
  }

  function returnToPasswordStep() {
    setStep("password");
    setOtp("");
    setMessage("");
    setResendCountdown(0);
  }

  return (
    <main className="simple-auth-page">
      <Snowfall />

      <div className="simple-auth-card">
        <Link to="/login" className="simple-auth-brand">
          APD <span>RECORDS</span>
        </Link>

        {step === "password" ? (
          <>
            <div className="simple-auth-heading">
              <h1>Welcome back</h1>
              <p>Sign in to your artist account.</p>
            </div>

            <form
              onSubmit={handlePasswordSubmit}
              className="simple-auth-form"
            >
              <div className="simple-auth-field">
                <label htmlFor="login-email">Email address</label>

                <div className="simple-auth-input">
                  <Mail size={18} />

                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="simple-auth-field">
                <div className="simple-auth-label-row">
                  <label htmlFor="login-password">Password</label>
                  <Link to="/forgot-password">Forgot password?</Link>
                </div>

                <div className="simple-auth-input">
                  <LockKeyhole size={18} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="simple-auth-toggle"
                    onClick={() => setShowPassword((current) => !current)}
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
                  className={
                    messageType === "success"
                      ? "simple-auth-success"
                      : "simple-auth-error"
                  }
                  role="alert"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="simple-auth-submit"
                disabled={loading}
              >
                {loading ? "Sending verification code..." : "Continue"}
              </button>
            </form>

            <p className="simple-auth-switch">
              Don't have an account?{" "}
              <Link to="/signup">Create account</Link>
            </p>
          </>
        ) : (
          <>
            <div className="simple-auth-heading">
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                <ShieldCheck size={42} />
              </div>

              <h1>Verify your identity</h1>

              <p>
                We've sent a 6-digit security code to
                <br />
                <strong>{email}</strong>
              </p>
            </div>

            <form onSubmit={handleOtpSubmit} className="simple-auth-form">
              <div className="simple-auth-field">
                <label htmlFor="login-otp">Email verification code</label>

                <div className="simple-auth-input">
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
                        event.target.value.replace(/\D/g, "").slice(0, 6)
                      )
                    }
                    maxLength={6}
                    pattern="[0-9]{6}"
                    required
                    disabled={loading}
                    autoFocus
                  />
                </div>
              </div>

              {message && (
                <div
                  className={
                    messageType === "success"
                      ? "simple-auth-success"
                      : "simple-auth-error"
                  }
                  role="alert"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="simple-auth-submit"
                disabled={loading || otp.length !== 6}
              >
                {loading ? "Verifying..." : "Verify and sign in"}
              </button>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "12px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  className="simple-auth-toggle"
                  onClick={handleResendOtp}
                  disabled={
                    loading || resending || resendCountdown > 0
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    opacity:
                      loading || resending || resendCountdown > 0
                        ? 0.6
                        : 1,
                  }}
                >
                  <RefreshCw size={16} />
                  {resending
                    ? "Sending new code..."
                    : resendCountdown > 0
                      ? `Resend code in ${resendCountdown}s`
                      : "Resend verification code"}
                </button>

                <button
                  type="button"
                  className="simple-auth-toggle"
                  onClick={returnToPasswordStep}
                  disabled={loading || resending}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <ArrowLeft size={16} />
                  Back to sign in
                </button>
              </div>
            </form>

            <p className="simple-auth-switch">
              Your verification code expires in 5 minutes. Check your spam
              folder if you cannot find the email.
            </p>
          </>
        )}
      </div>

      <footer className="simple-auth-footer">
        © {new Date().getFullYear()} APD Records. All rights reserved.
      </footer>
    </main>
  );
}
