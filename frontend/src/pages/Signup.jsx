
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Music2,
  UserRound,
} from "lucide-react";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    setMessage(
      "Your form looks good! Account creation will be connected to the backend later."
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
          <span>Already a member?</span>
          <Link to="/login" className="auth-nav-link">Sign in</Link>
        </div>
      </nav>

      <section className="auth-main signup-main">
        <div className="auth-visual">
          <div className="visual-tag">✦ START SOMETHING BIG</div>

          <h1>
            Make your music
            <br />
            go <span>further.</span>
          </h1>

          <p>
            Your sound deserves an audience. Create your artist account
            and take the first step toward your next release.
          </p>

          <div className="signup-benefits">
            <div>
              <span>01</span>
              <div>
                <strong>Your music, everywhere</strong>
                <small>Prepare your releases for the world.</small>
              </div>
            </div>

            <div>
              <span>02</span>
              <div>
                <strong>Your career, in control</strong>
                <small>Keep your artist journey organized.</small>
              </div>
            </div>

            <div>
              <span>03</span>
              <div>
                <strong>Your growth, tracked</strong>
                <small>Follow your performance and progress.</small>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-side">
          <div className="auth-card signup-card">
            <div className="auth-card-icon">
              <UserRound size={21} />
            </div>

            <div className="auth-eyebrow">CREATE YOUR ACCOUNT</div>
            <h2>Create your account</h2>
            <p className="auth-subtitle">
              Let's get your artist journey started.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              <label htmlFor="signup-name">Full name</label>

              <div className="auth-input-wrap">
                <UserRound size={18} />
                <input
                  id="signup-name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <label htmlFor="signup-email">Email address</label>

              <div className="auth-input-wrap">
                <Mail size={18} />
                <input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="signup-password">Password</label>

              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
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

              <label htmlFor="signup-confirm">Confirm password</label>

              <div className="auth-input-wrap">
                <LockKeyhole size={18} />
                <input
                  id="signup-confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {message && (
                <div className="auth-notice">{message}</div>
              )}

              <button className="auth-submit" type="submit">
                Create account <ArrowRight size={18} />
              </button>
            </form>

            <p className="auth-switch signup-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>

            <div className="auth-secure">
              <LockKeyhole size={13} />
              Your details stay private.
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
