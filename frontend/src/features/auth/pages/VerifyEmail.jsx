
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  Music2,
  ShieldCheck,
  Disc3,
  MailCheck,
  LockKeyhole,
  LoaderCircle,
} from "lucide-react";

import api from "../../../services/api";

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();

  const email = (searchParams.get("email") || "").trim().toLowerCase();

  const [otp, setOtp] = useState("");
  const [status, setStatus] = useState("waiting");
  const [message, setMessage] = useState("");

  async function handleVerify(event) {
    event.preventDefault();

    if (!email) {
      setStatus("error");
      setMessage(
        "Your email address is missing. Please return to registration or contact support."
      );
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setStatus("error");
      setMessage("Please enter your complete 6-digit verification code.");
      return;
    }

    setStatus("verifying");
    setMessage("");

    try {
      const response = await api.post("/auth/verify-email", {
        email,
        otp,
      });

      setStatus("success");
      setMessage(
        response.message ||
          "Your email has been verified successfully."
      );

      setOtp("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Verification failed. Please check your code and try again."
      );
    }
  }

  function handleOtpChange(event) {
    const value = event.target.value.replace(/\D/g, "").slice(0, 6);

    setOtp(value);

    if (status === "error") {
      setStatus("waiting");
      setMessage("");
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
          {status === "success" ? (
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
                <span>{message}</span>
              </div>

              <Link
                to="/login"
                className="apd-auth-submit apd-auth-submit-link"
                style={{
                  color: "#ffffff",
                  backgroundColor: "#171717",
                  textDecoration: "none",
                }}
              >
                <span style={{ color: "#ffffff" }}>
                  Continue to sign in
                </span>
                <ArrowRight size={18} color="#ffffff" />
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
                  {status === "verifying" ? (
                    <LoaderCircle
                      size={23}
                      className="apd-auth-spin"
                    />
                  ) : (
                    <Mail size={22} />
                  )}
                </div>

                <div className="apd-auth-card-kicker">
                  {status === "verifying"
                    ? "PLEASE WAIT"
                    : status === "error"
                    ? "VERIFICATION ISSUE"
                    : "ALMOST THERE"}
                </div>

                <h2>
                  {status === "verifying"
                    ? "Verifying your email"
                    : status === "error"
                    ? "Check your verification"
                    : "Check your inbox"}
                </h2>

                <p>
                  {status === "verifying"
                    ? "We're confirming your email address and activating your APD RECORDS account."
                    : "Enter the 6-digit verification code we sent to your registered email address."}
                </p>
              </div>

              {email ? (
                <div className="apd-auth-message apd-auth-notice">
                  <Mail size={17} />
                  <span>{email}</span>
                </div>
              ) : (
                <div className="apd-auth-message apd-auth-error">
                  <Mail size={17} />
                  <span>
                    Email address missing. Please return to registration.
                  </span>
                </div>
              )}

              <form onSubmit={handleVerify}>
                <div className="apd-auth-field">
                  <label htmlFor="verification-otp">
                    EMAIL VERIFICATION CODE
                  </label>

                  <div className="apd-auth-input-wrap">
                    <LockKeyhole size={18} />

                    <input
                      id="verification-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="Enter 6-digit code"
                      value={otp}
                      onChange={handleOtpChange}
                      maxLength={6}
                      pattern="[0-9]{6}"
                      required
                      disabled={status === "verifying" || !email}
                      autoFocus
                    />
                  </div>
                </div>

                {status === "error" && message && (
                  <div className="apd-auth-message apd-auth-error">
                    <Mail size={17} />
                    <span>{message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="apd-auth-submit"
                  disabled={
                    status === "verifying" ||
                    !email ||
                    otp.length !== 6
                  }
                >
                  {status === "verifying" ? (
                    <>
                      Verifying...
                      <LoaderCircle
                        size={18}
                        className="apd-auth-spin"
                      />
                    </>
                  ) : (
                    <>
                      Verify email
                      <ArrowRight size={18} />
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
                <ShieldCheck size={15} />
                Your verification code expires in 5 minutes.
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
