
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  RefreshCw,
  Music2,
  ShieldCheck,
  Disc3,
  MailCheck,
} from "lucide-react";

import api from "../../../services/api";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const email = searchParams.get("email") || "";

  const [status, setStatus] = useState(
    token ? "verifying" : "waiting"
  );

  const [message, setMessage] = useState("");

  const [resendEmail, setResendEmail] = useState(email);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState(false);

  const verificationRequest = useRef(null);

  useEffect(() => {
    if (!token) return;

    let active = true;

    async function verify() {
      try {
        if (!verificationRequest.current) {
          verificationRequest.current = api.get(
            `/auth/verify-email?token=${encodeURIComponent(token)}`
          );
        }

        const response = await verificationRequest.current;

        if (active) {
          setStatus("success");
          setMessage(
            response.message ||
              "Your email has been verified successfully."
          );
        }
      } catch (error) {
        if (active) {
          setStatus("error");
          setMessage(
            error.response?.data?.message ||
              error.message ||
              "This verification link is invalid or has expired."
          );
        }
      }
    }

    verify();

    return () => {
      active = false;
    };
  }, [token]);

  async function handleResend(event) {
    event.preventDefault();

    setResendMessage("");
    setResendError(false);

    const normalizedEmail = resendEmail.trim().toLowerCase();

    if (!normalizedEmail) {
      setResendMessage("Please enter your email address.");
      setResendError(true);
      return;
    }

    try {
      setResending(true);

      const response = await api.post("/auth/resend-verification", {
        email: normalizedEmail,
      });

      setResendMessage(
        response.message ||
          "If an unverified account exists, a verification email will be sent."
      );
    } catch (error) {
      setResendError(true);

      setResendMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to resend the verification email. Please try again."
      );
    } finally {
      setResending(false);
    }
  }

  return (
    <main className="apd-auth-page apd-auth-verify-page">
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

      <section className="apd-auth-layout apd-auth-verify-layout">
        <div className="apd-auth-intro">
          <div className="apd-auth-eyebrow">
            <span className="apd-auth-eyebrow-dot" />
            EMAIL AUTHENTICATION
          </div>

          <h1>
            One step
            <br />
            closer to
            <br />
            <span>your stage.</span>
          </h1>

          <p className="apd-auth-description">
            Verify your email address to activate your APD RECORDS
            account and unlock your artist workspace.
          </p>

          <div className="apd-auth-feature-list">
            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <MailCheck size={19} />
              </span>

              <div>
                <strong>Verify your identity</strong>
                <span>Confirm ownership of your email address.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <ShieldCheck size={19} />
              </span>

              <div>
                <strong>Secure your account</strong>
                <span>Help protect your artist profile.</span>
              </div>
            </div>

            <div className="apd-auth-feature">
              <span className="apd-auth-feature-icon">
                <Disc3 size={19} />
              </span>

              <div>
                <strong>Start your music journey</strong>
                <span>Get ready to manage your releases.</span>
              </div>
            </div>
          </div>

          <div className="apd-auth-editorial-note">
            <span className="apd-auth-editorial-line" />
            <span>YOUR SOUND DESERVES TO BE HEARD.</span>
          </div>
        </div>

        <div className="apd-auth-card apd-auth-verify-card">
          {status === "verifying" && (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon apd-auth-loading-icon">
                  <RefreshCw size={22} className="apd-auth-spin" />
                </div>

                <div className="apd-auth-card-kicker">
                  PLEASE WAIT
                </div>

                <h2>Verifying your email</h2>

                <p>
                  We're confirming your email address and activating
                  your APD RECORDS account.
                </p>
              </div>

              <div className="apd-auth-message apd-auth-notice">
                <RefreshCw size={17} className="apd-auth-spin" />
                <span>
                  Please keep this page open while verification is in progress.
                </span>
              </div>
            </>
          )}

          {status === "success" && (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon apd-auth-success-icon">
                  <CheckCircle2 size={25} />
                </div>

                <div className="apd-auth-card-kicker">
                  VERIFICATION COMPLETE
                </div>

                <h2>Email verified!</h2>

                <p>
                  Your APD RECORDS account has been successfully
                  verified. You're now ready to sign in.
                </p>
              </div>

              <div className="apd-auth-message apd-auth-success">
                <CheckCircle2 size={19} />
                <span>
                  {message ||
                    "Your email has been verified successfully."}
                </span>
              </div>

              <Link
                to="/login"
                className="apd-auth-submit apd-auth-submit-link"
              >
                Continue to sign in
                <ArrowRight size={18} />
              </Link>

              <div className="apd-auth-security">
                <ShieldCheck size={15} />
                Your account is ready for secure access.
              </div>
            </>
          )}

          {(status === "waiting" || status === "error") && (
            <>
              <div className="apd-auth-card-heading">
                <div className="apd-auth-card-icon">
                  <Mail size={22} />
                </div>

                <div className="apd-auth-card-kicker">
                  {status === "error"
                    ? "VERIFICATION ISSUE"
                    : "ALMOST THERE"}
                </div>

                <h2>
                  {status === "error"
                    ? "Verification unsuccessful"
                    : "Check your inbox"}
                </h2>

                <p>
                  {status === "error"
                    ? message
                    : "We've created your account. Open the verification link sent to your email address to activate your account."}
                </p>
              </div>

              <form
                onSubmit={handleResend}
                className="apd-auth-form"
              >
                <div className="apd-auth-field">
                  <label htmlFor="verification-email">
                    Email address
                  </label>

                  <div className="apd-auth-input-wrap">
                    <Mail size={18} />

                    <input
                      id="verification-email"
                      type="email"
                      placeholder="you@example.com"
                      value={resendEmail}
                      onChange={(event) => {
                        setResendEmail(event.target.value);
                        setResendMessage("");
                        setResendError(false);
                      }}
                      autoComplete="email"
                      maxLength={254}
                      required
                      disabled={resending}
                    />
                  </div>
                </div>

                {resendMessage && (
                  <div
                    className={`apd-auth-message ${
                      resendError
                        ? "apd-auth-error"
                        : "apd-auth-notice"
                    }`}
                    role={resendError ? "alert" : "status"}
                  >
                    {!resendError && <CheckCircle2 size={18} />}
                    <span>{resendMessage}</span>
                  </div>
                )}

                <button
                  className="apd-auth-submit"
                  type="submit"
                  disabled={resending}
                >
                  {resending ? (
                    "Sending verification email..."
                  ) : (
                    <>
                      Resend verification email
                      <RefreshCw size={17} />
                    </>
                  )}
                </button>
              </form>

              <div className="apd-auth-divider">
                <span />
                <span>ALREADY VERIFIED?</span>
                <span />
              </div>

              <p className="apd-auth-switch">
                <Link to="/login">
                  Sign in to your account
                  <ArrowRight size={15} />
                </Link>
              </p>

              <div className="apd-auth-security">
                <Mail size={15} />
                Check your spam folder if you don't see the email.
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
