
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";
import api from "../../../services/api";
import Snowfall from "../../../components/Snowfall";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await api.post("/auth/forgot-password", {
        email: email.trim().toLowerCase(),
      });

      setMessage(
        response.data?.message ||
          "If an account exists with this email, you will receive password recovery instructions."
      );
      setMessageType("success");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
      setMessageType("error");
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
          <h1>Forgot your password?</h1>
          <p>
            Enter your registered email address. If an account exists, we'll
            send you instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="simple-auth-form">
          <div className="simple-auth-field">
            <label htmlFor="forgot-email">Email address</label>

            <div className="simple-auth-input">
              <Mail size={18} />

              <input
                id="forgot-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setMessage("");
                  setMessageType("");
                }}
                autoComplete="email"
                maxLength={254}
                required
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
              role="status"
            >
              {messageType === "success" && (
                <CheckCircle2
                  size={17}
                  style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: "7px",
                  }}
                />
              )}
              {message}
            </div>
          )}

          <button
            className="simple-auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send recovery instructions"}
          </button>
        </form>

        <p className="simple-auth-switch">
          <Link to="/login">
            <ArrowLeft
              size={14}
              style={{
                display: "inline",
                verticalAlign: "middle",
                marginRight: "5px",
              }}
            />
            Back to sign in
          </Link>
        </p>
      </div>

      <footer className="simple-auth-footer">
        © {new Date().getFullYear()} APD Records. All rights reserved.
      </footer>
    </main>
  );
}
