import React, { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaTimes,
  FaUser,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import UserService from "../../services/UserService";
import AuthContext from "../../context/AuthContext";

const Login = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const auth = useContext(AuthContext);
  const { dispatch } = auth || {};
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await toast.promise(
        UserService.login({ email, password }),
        {
          loading: "Authenticating securely...",
          success: "Welcome back to ShopVerse! 👋",
          error: (err) => err.response?.data?.message || "Invalid credentials. Please try again.",
        },
      );

      dispatch({
        type: "LOGIN",
        payload: response.data,
      });

      if (onClose) {
        onClose();
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await toast.promise(
        UserService.register({ name, email, password }),
        {
          loading: "Creating your account...",
          success: (res) => res.data?.message || "Account created successfully! Please sign in.",
          error: (err) =>
            err.response?.data?.message || "Registration failed. Please try again.",
        },
      );
      setIsLogin(true);
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`login-overlay ${!onClose ? "standalone-page" : ""}`}
      onClick={onClose ? onClose : undefined}
    >
      <div
        className="login-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isLogin ? "Sign In" : "Create Account"}
      >
        {/* Subtle decorative background glow */}
        <div className="login-card-glow" />

        {/* Close Button (only when rendered as a modal) */}
        {onClose && (
          <button
            className="login-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <FaTimes />
          </button>
        )}

        {/* Brand Header */}
        <div className="login-brand-header">
          <div className="login-brand-logo">
            <span className="brand-shop">Shop</span>
            <span className="brand-verse">Verse</span>
          </div>

          <h2 className="login-title">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="login-subtitle">
            {isLogin
              ? "Sign in to access your orders, wishlist, and personalized deals."
              : "Join millions of shoppers discovering the best deals everyday."}
          </p>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="auth-tab-switcher">
          <button
            type="button"
            className={`auth-tab-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Create Account
          </button>
        </div>

        {/* ================= LOGIN FORM ================= */}
        {isLogin ? (
          <form className="auth-form" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email Address
              </label>
              <div className="input-wrapper">
                <FaEnvelope className="input-leading-icon" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label className="form-label" htmlFor="login-password">
                  Password
                </label>
                <a href="#forgot" className="forgot-password-link">
                  Forgot password?
                </a>
              </div>
              <div className="input-wrapper">
                <FaLock className="input-leading-icon" />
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
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="remember-row">
              <label className="checkbox-container">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="checkbox-custom" />
                <span className="checkbox-label">Keep me signed in</span>
              </label>
            </div>

            <button
              type="submit"
              className="submit-auth-btn"
              disabled={isLoading || !email.trim() || !password.trim()}
            >
              <span>{isLoading ? "Signing In..." : "Sign In"}</span>
              {!isLoading && <FaArrowRight className="btn-arrow-icon" />}
            </button>
          </form>
        ) : (
          /* ================= REGISTER FORM ================= */
          <form className="auth-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label" htmlFor="register-name">
                Full Name
              </label>
              <div className="input-wrapper">
                <FaUser className="input-leading-icon" />
                <input
                  id="register-name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-email">
                Email Address
              </label>
              <div className="input-wrapper">
                <FaEnvelope className="input-leading-icon" />
                <input
                  id="register-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-password">
                Password
              </label>
              <div className="input-wrapper">
                <FaLock className="input-leading-icon" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="submit-auth-btn"
              disabled={
                isLoading ||
                !name.trim() ||
                !email.trim() ||
                !password.trim()
              }
            >
              <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
              {!isLoading && <FaArrowRight className="btn-arrow-icon" />}
            </button>
          </form>
        )}

        {/* Divider */}
        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        {/* Google Social Button */}
        <button
          type="button"
          className="google-social-btn"
          onClick={() =>
            toast("Google authentication will be available soon!", {
              icon: "ℹ️",
            })
          }
        >
          <svg
            className="google-icon-svg"
            viewBox="0 0 24 24"
            width="18"
            height="18"
          >
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Bottom Switcher Footer */}
        <div className="auth-footer-prompt">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <button
                type="button"
                className="switch-link-btn"
                onClick={() => setIsLogin(false)}
              >
                Sign up for free
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button
                type="button"
                className="switch-link-btn"
                onClick={() => setIsLogin(true)}
              >
                Sign in
              </button>
            </p>
          )}
        </div>

        {/* Security Badge */}
        <div className="auth-security-badge">
          <FaShieldAlt className="shield-icon" />
          <span>256-bit SSL encrypted secure connection</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
