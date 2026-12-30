
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  RefreshCw,
} from "lucide-react";

import api from "../../../services/api";
import Snowfall from "../../../components/Snowfall";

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

  // Prevent duplicate verification requests in React Strict Mode.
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
    <main className="simple-auth-page">
      <Snowfall />

      <div className="simple-auth-card">
        <Link to="/login" className="simple-auth-brand">
          APD <span>RECORDS</span>
        </Link>

        {/* Verifying */}
        {status === "verifying" && (
          <>
            <div className="simple-auth-heading">
              <RefreshCw
                size={38}
                style={{ marginBottom: "18px" }}
              />

              <h1>Verifying your email</h1>

              <p>
                Please wait while we confirm your email address.
              </p>
            </div>

            <div className="auth-notice" role="status">
              Please keep this page open while verification is in progress.
            </div>
          </>
        )}

        {/* Successful verification */}
        {status === "success" && (
          <>
            <div className="simple-auth-heading">
              <div
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "50%",
                  background: "rgba(22, 128, 60, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <CheckCircle2
                  size={46}
                  color="#16803c"
                />
              </div>

              <h1>Email Verified Successfully!</h1>

              <p>
                Your APD Records account has been verified successfully.
                You're now ready to sign in.
              </p>

              {message && (
                <p style={{ marginTop: "10px" }}>
                  {message}
                </p>
              )}
            </div>

            <Link
              to="/login"
              className="simple-auth-submit"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                gap: "8px",
              }}
            >
              SIGN IN
              <ArrowRight size={18} />
            </Link>

            <p
              style={{
                textAlign: "center",
                marginTop: "16px",
                fontSize: "14px",
              }}
            >
              Enter your registered email and password to access your account.
            </p>
          </>
        )}

        {/* Waiting or unsuccessful verification */}
        {(status === "waiting" || status === "error") && (
          <>
            <div className="simple-auth-heading">
              <Mail
                size={36}
                style={{ marginBottom: "18px" }}
              />

              <h1>
                {status === "error"
                  ? "Verification unsuccessful"
                  : "Check your inbox"}
              </h1>

              <p>
                {status === "error"
                  ? message
                  : "We've created your account. Open the verification link sent to your email address to activate your account."}
              </p>
            </div>

            <form
              onSubmit={handleResend}
              className="simple-auth-form"
            >
              <div className="simple-auth-field">
                <label htmlFor="verification-email">
                  Email address
                </label>

                <div className="simple-auth-input">
                  <Mail size={18} />

                  <input
                    id="verification-email"
                    type="email"
                    placeholder="Enter your email"
                    value={resendEmail}
                    onChange={(event) => {
                      setResendEmail(event.target.value);
                      setResendMessage("");
                      setResendError(false);
                    }}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {resendMessage && (
                <div
                  className={
                    resendError
                      ? "simple-auth-error"
                      : "auth-notice"
                  }
                  role={resendError ? "alert" : "status"}
                >
                  {resendMessage}
                </div>
              )}

              <button
                className="simple-auth-submit"
                type="submit"
                disabled={resending}
              >
                {resending
                  ? "Sending..."
                  : "Resend verification email"}

                {!resending && (
                  <RefreshCw
                    size={16}
                    style={{ marginLeft: "8px" }}
                  />
                )}
              </button>
            </form>
          </>
        )}

        <p className="simple-auth-switch">
          Already verified? <Link to="/login">Sign in</Link>
        </p>

        <div className="auth-secure">
          <Mail size={13} />
          Check your spam folder if you don't see the email.
        </div>
      </div>

      <footer className="simple-auth-footer">
        © {new Date().getFullYear()} APD Records. All rights reserved.
      </footer>
    </main>
  );
}
