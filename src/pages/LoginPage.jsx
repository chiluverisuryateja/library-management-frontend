import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AlertCircle, Library } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname || "/";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const loggedInUser = await login(username.trim(), password);
      toast.success(`Welcome back, ${loggedInUser.username}!`);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Invalid username or password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-hero">
        <div className="auth-hero-brand">
          <div
            className="brand-mark brand-mark-lg"
            style={{ background: "rgba(255, 255, 255, 0.14)", border: "1px solid rgba(255,255,255,0.22)" }}
          >
            <Library size={26} />
          </div>
          <div>
            <div className="brand-title" style={{ color: "#fff", fontSize: "1.4rem" }}>
              Library
            </div>
            <div className="brand-subtitle" style={{ color: "rgba(255,255,255,0.65)" }}>
              Management System
            </div>
          </div>
        </div>

        <div className="auth-hero-content">
          <h1 className="auth-hero-title">Your digital library.</h1>
          <p className="auth-hero-text">Search, borrow, and track books effortlessly.</p>
        </div>

        <div className="auth-hero-footer">Library Management System</div>
      </section>

      <section className="auth-form-side">
        <div className="auth-card">
          <h2 className="auth-card-title">Sign in</h2>
          <p className="auth-card-subtitle">Access your account.</p>

          <form className="form-stack" onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger" role="alert">
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="login-username" className="form-label">
                Username
              </label>
              <input
                id="login-username"
                type="text"
                className="form-input"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="form-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="auth-footer-text">
            New here?{" "}
            <Link to="/register" className="auth-link">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
