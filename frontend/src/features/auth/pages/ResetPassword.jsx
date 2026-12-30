import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

import api from "../../../services/api";
import Snowfall from "../../../components/Snowfall";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("Your password reset link is invalid or missing.");
      return;
    }

    if (password.length < 8 || password.length > 72) {
      setError("Password must contain between 8 and 72 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Your API helper returns the JSON body directly.
      const response = await api.post("/auth/reset-password", {
        token,
        password,
        confirmPassword,
      });

      if (response?.success === true) {
        setSuccess(true);
        setPassword("");
        setConfirmPassword("");
        setError("");
      } else {
        setError(
          response?.message || "Unable to reset your password."
        );
      }
    } catch (err) {
      setError(
        err.message ||
          "This reset link is invalid or expired. Please request a new one."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <Snowfall />

      <div className="auth-card">
        <Link to="/login" className="auth-back-link">
          <ArrowLeft size={16} />
          Back to login
        </Link>

        <div className="simple-auth-brand">
          APD <span>RECORDS</span>
        </div>

        {success ? (
          <>
            <div className="simple-auth-heading">
              <h1>Password Updated!</h1>
              <p>
                Your password has been changed successfully. You can
                now sign in with your new password.
              </p>
            </div>

            <div className="simple-auth-success">
              <CheckCircle2 size={20} />
              Your APD Records account password has been updated.
            </div>

            <Link
              to="/login"
              className="simple-auth-submit"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                marginTop: "22px",
              }}
            >
              Continue to Login
            </Link>
          </>
        ) : (
          <>
            <div className="simple-auth-heading">
              <h1>Create New Password</h1>
              <p>
                Choose a strong password to secure your APD Records
                account.
              </p>
            </div>

            {error && (
              <div className="simple-auth-error">
                {error}
              </div>
            )}

            {!token && !error && (
              <div className="simple-auth-error">
                Your reset link is missing. Please request a new one.
              </div>
            )}

            <form className="simple-auth-form" onSubmit={handleSubmit}>
              <div className="simple-auth-field">
                <label htmlFor="reset-password">
                  New Password
                </label>

                <div className="simple-auth-input">
                  <LockKeyhole size={18} />

                  <input
                    id="reset-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    required
                    disabled={!token || loading}
                  />

                  <button
                    type="button"
                    className="simple-auth-toggle"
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

              <div className="simple-auth-field">
                <label htmlFor="confirm-reset-password">
                  Confirm New Password
                </label>

                <div className="simple-auth-input">
                  <LockKeyhole size={18} />

                  <input
                    id="confirm-reset-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(event) =>
                      setConfirmPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    required
                    disabled={!token || loading}
                  />

                  <button
                    type="button"
                    className="simple-auth-toggle"
                    onClick={() =>
                      setShowConfirmPassword((value) => !value)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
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
                className="simple-auth-submit"
                disabled={!token || loading}
              >
                {loading ? "Updating Password..." : "Reset Password"}
              </button>
            </form>
          </>
        )}

        <div className="simple-auth-footer">
          © {new Date().getFullYear()} APD Records. All rights reserved.
        </div>
      </div>
    </main>
  );
}