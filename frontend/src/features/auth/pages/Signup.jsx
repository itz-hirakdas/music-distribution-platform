
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import api from "../../../services/api";
import Snowfall from "../../../components/Snowfall";

export default function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (name.trim().length < 2) {
      setMessage("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name: name.trim(),
        email: normalizedEmail,
        password,
        confirmPassword,
      });

      navigate(
        `/verify-email?email=${encodeURIComponent(normalizedEmail)}`,
        { replace: true }
      );
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "";

      if (
        errorMessage.includes(
          "account was created, but the verification email could not be sent"
        )
      ) {
        navigate(
          `/verify-email?email=${encodeURIComponent(normalizedEmail)}`,
          { replace: true }
        );
        return;
      }

      setMessage(
        errorMessage || "Account creation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="simple-auth-page">
      <Snowfall />

      <div className="simple-auth-card">
        <Link to="/login" className="simple-auth-brand">
          APD <span>RECORDS</span>
        </Link>

        <div className="simple-auth-heading">
          <h1>Create your account</h1>
          <p>
            Start your artist journey with APD Records.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="simple-auth-form">
          <div className="simple-auth-field">
            <label htmlFor="signup-name">Full name</label>

            <div className="simple-auth-input">
              <UserRound size={18} />

              <input
                id="signup-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setMessage("");
                }}
                autoComplete="name"
                minLength={2}
                maxLength={80}
                required
              />
            </div>
          </div>

          <div className="simple-auth-field">
            <label htmlFor="signup-email">Email address</label>

            <div className="simple-auth-input">
              <Mail size={18} />

              <input
                id="signup-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                }}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="simple-auth-field">
            <label htmlFor="signup-password">Password</label>

            <div className="simple-auth-input">
              <LockKeyhole size={18} />

              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="simple-auth-toggle"
                onClick={() => setShowPassword((previous) => !previous)}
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

          <div className="simple-auth-field">
            <label htmlFor="signup-confirm">Confirm password</label>

            <div className="simple-auth-input">
              <LockKeyhole size={18} />

              <input
                id="signup-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Enter your password again"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setMessage("");
                }}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="simple-auth-toggle"
                onClick={() => setShowConfirm((previous) => !previous)}
                aria-label={
                  showConfirm ? "Hide password" : "Show password"
                }
              >
                {showConfirm ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {message && (
            <div className="simple-auth-error" role="alert">
              {message}
            </div>
          )}

          <button
            className="simple-auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}

            {!loading && (
              <ArrowRight
                size={17}
                style={{
                  display: "inline",
                  verticalAlign: "middle",
                  marginLeft: "7px",
                }}
              />
            )}
          </button>
        </form>

        <p className="simple-auth-switch">
          Already have an account?{" "}
          <Link to="/login">Sign in</Link>
        </p>

        <div className="auth-secure">
          <LockKeyhole size={13} />
          Your details stay private.
        </div>
      </div>

      <footer className="simple-auth-footer">
        © {new Date().getFullYear()} APD Records. All rights reserved.
      </footer>
    </main>
  );
}
