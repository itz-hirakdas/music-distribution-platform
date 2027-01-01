
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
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

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  async function handleLogin(event) {
    event.preventDefault();
    setMessage("");

    try {
      setLoading(true);

      // Login directly using email and password.
      await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      // Backend sets the authentication cookie.
      const user = await refreshUser();

      if (!user) {
        throw new Error(
          "Login succeeded, but your session could not be confirmed. Please try again."
        );
      }

      navigate("/artist", { replace: true });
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
              <LockKeyhole size={22} />
            </div>

            <div className="apd-auth-card-kicker">
              WELCOME BACK
            </div>

            <h1>Sign in</h1>

            <p>
              Sign in to continue to your APD RECORDS account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="apd-auth-form">
            <div className="apd-auth-field">
              <label htmlFor="login-email">
                Email address
              </label>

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
                <label htmlFor="login-password">
                  Password
                </label>

                <Link to="/forgot-password">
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
                  disabled={loading}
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
                "Signing in..."
              ) : (
                <>
                  Sign in <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="apd-auth-switch">
            Don't have an account?{" "}
            <Link to="/signup">Create account</Link>
          </div>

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
