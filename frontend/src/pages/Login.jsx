
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Headphones,
  LockKeyhole,
  Mail,
  Music2,
  Radio,
  Sparkles,
} from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(
      "Login is not connected yet. Backend authentication will be added later."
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

        <div className="auth-nav-right">
          <span>Don't have an account?</span>
          <Link to="/signup" className="auth-nav-link">
            Create account
          </Link>
        </div>
      </nav>

      <section className="auth-main">
        <div className="auth-visual">
          <div className="visual-tag">
            <Sparkles size={14} /> YOUR MUSIC. YOUR WORLD.
          </div>

          <h1>
            Your music journey
            <br />
            starts <span>here.</span>
          </h1>

          <p>
            One platform to release your music, grow your audience,
            track your streams, and build your career.
          </p>

          <div className="visual-player">
            <div className="player-art">
              <Headphones size={34} />
            </div>

            <div className="player-info">
              <strong>Your next big release</strong>
              <span>It's time to be heard.</span>
            </div>

            <div className="sound-bars" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <i
                  key={i}
                  style={{ "--bar": `${12 + ((i * 17) % 27)}px` }}
                />
              ))}
            </div>
          </div>

          <div className="visual-bottom">
            <span><Radio size={15} /> BUILT FOR INDEPENDENT ARTISTS</span>
            <span>CREATE. RELEASE. GROW.</span>
          </div>
        </div>

        <div className="auth-form-side">
          <div className="auth-card">
            <div className="auth-card-icon">
              <LockKeyhole size={21} />
            </div>

            <div className="auth-eyebrow">WELCOME BACK</div>
            <h2>Sign in to your account</h2>
            <p className="auth-subtitle">
              Your artist dashboard is waiting for you.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              <label htmlFor="login-email">Email address</label>

              <div className="auth-input-wrap">
                <Mail size={18} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-label-row">
                <label htmlFor="login-password">Password</label>
                <Link to="/forgot-password">Forgot password?</Link>
              </div>

              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {message && (
                <div className="auth-notice">{message}</div>
              )}

              <button className="auth-submit" type="submit">
                Sign in <ArrowRight size={18} />
              </button>
            </form>

            <div className="auth-divider">
              <span>NEW HERE?</span>
            </div>

            <p className="auth-switch">
              Don't have an account? <Link to="/signup">Sign up free</Link>
            </p>

            <div className="auth-secure">
              <LockKeyhole size={13} />
              Your account security matters to us.
            </div>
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
