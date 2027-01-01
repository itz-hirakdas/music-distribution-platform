
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Music2,
  ShieldCheck,
  Mail,
  CheckCircle2,
} from "lucide-react";

import api from "../../../services/api";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = (searchParams.get("email") || "").trim().toLowerCase();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleVerify(event) {
    event.preventDefault();
    setError("");

    if (!email) {
      setError("Email address is missing. Please request a new reset code.");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);

      // This endpoint must be implemented in the backend.
      const response = await api.post(
        "/auth/verify-password-reset-otp",
        {
          email,
          otp,
        }
      );

      if (!response?.success || !response?.resetToken) {
        throw new Error(
          response?.message || "Unable to verify your code."
        );
      }

      // Move to Step 2 after successful OTP verification.
      navigate(
        `/change-password?email=${encodeURIComponent(email)}`,
        {
          state: {
            resetToken: response.resetToken,
          },
          replace: true,
        }
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Invalid or expired verification code."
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
          <div className="apd-auth-card-heading">
            <div className="apd-auth-card-icon">
              <ShieldCheck size={22} />
            </div>

            <div className="apd-auth-card-kicker">
              ACCOUNT RECOVERY · STEP 1 OF 2
            </div>

            <h1>Verify your email</h1>

            <p>
              First, verify your identity using the six-digit
              verification code sent to your registered email.
            </p>
          </div>

          <div className="apd-auth-message">
            <Mail size={17} />
            <span>
              Verification code sent to <strong>{email || "your email"}</strong>
            </span>
          </div>

          <div className="apd-auth-message">
            <CheckCircle2 size={17} />
            <span>Step 1: Email verification</span>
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
                background: "rgba(255,255,255,0.15)",
              }}
            />
          </div>

          {error && (
            <div className="apd-auth-message apd-auth-error" role="alert">
              {error}
            </div>
          )}

          <form className="apd-auth-form" onSubmit={handleVerify}>
            <div className="apd-auth-field">
              <label htmlFor="reset-otp">
                6-digit verification code
              </label>

              <div className="apd-auth-input-wrap">
                <KeyRound size={18} />

                <input
                  id="reset-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="Enter 6-digit code"
                  value={otp}
                  onChange={(event) => {
                    setOtp(
                      event.target.value.replace(/\D/g, "").slice(0, 6)
                    );
                    setError("");
                  }}
                  maxLength={6}
                  required
                  disabled={!email || loading}
                  autoFocus
                />
              </div>

              <span className="apd-auth-field-hint">
                Your verification code expires in 5 minutes.
              </span>
            </div>

            <button
              type="submit"
              className="apd-auth-submit"
              disabled={!email || loading || otp.length !== 6}
            >
              {loading ? (
                "Verifying..."
              ) : (
                <>
                  Verify and continue
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="apd-auth-switch">
            Didn't receive a code?{" "}
            <Link to="/forgot-password">Request another code</Link>
          </div>

          <div className="apd-auth-security">
            <ShieldCheck size={15} />
            Secure password recovery
          </div>
        </div>
      </section>

      <footer className="apd-auth-footer">
        © {new Date().getFullYear()} APD RECORDS.
      </footer>
    </main>
  );
}
