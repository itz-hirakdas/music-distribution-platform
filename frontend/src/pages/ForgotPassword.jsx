
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
  Mail,
  Music2,
} from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setMessage(
      "Password recovery will be available after backend integration."
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-glow auth-glow-one" />
      <div className="auth-glow auth-glow-two" />

      <nav className="auth-nav">
        <Link to="/login" className="auth-brand">
          <span className="brand-icon"><Music2 size={22} /></span>
          <span>YOUR <span>BRAND</span></span>
        </Link>

        <Link to="/login" className="auth-nav-link">
          Back to login
        </Link>
      </nav>

      <section className="auth-main forgot-main">
        <div className="auth-form-side">
          <div className="auth-card forgot-card">
            <div className="auth-card-icon">
              <LockKeyhole size={21} />
            </div>

            <div className="auth-eyebrow">ACCOUNT RECOVERY</div>
            <h2>Forgot your password?</h2>

            <p className="auth-subtitle">
              Enter your email address. Password recovery will be
              connected when the backend is ready.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              <label htmlFor="forgot-email">Email address</label>

              <div className="auth-input-wrap">
                <Mail size={18} />
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              {message && (
                <div className="auth-notice">{message}</div>
              )}

              <button className="auth-submit" type="submit">
                Continue <ArrowRight size={18} />
              </button>
            </form>

            <Link to="/login" className="auth-back-link">
              <ArrowLeft size={16} />
              Back to sign in
            </Link>
          </div>
        </div>
      </section>

      <footer className="auth-footer">
        <span>© {new Date().getFullYear()} YOUR BRAND</span>
        <span>MADE FOR THE MUSIC YOU MAKE.</span>
      </footer>
    </main>
  );
}
