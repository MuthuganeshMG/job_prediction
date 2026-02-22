import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, ArrowRight, AlertCircle } from "lucide-react";
import "../styles/auth.css";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Reset errors when switching between login and signup
  const toggleMode = (mode) => {
    setIsLogin(mode);
    setErrors({});
  };

  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!isLogin && !username) {
      newErrors.username = "Full name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/user/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
       localStorage.setItem(
      "userData",
      JSON.stringify({
        name: res.data.user.username, // <-- REAL USERNAME
        email: res.data.user.email,   // <-- REAL EMAIL
      })
    );
        alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      setErrors({ server: err.response?.data?.error || "Login failed" });
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:5000/api/user/signup", {
        username,
        email,
        password,
      });
      // Redirect to login view after successful signup
      alert("Signup successful! Please login.");
      setIsLogin(true);
    } catch (err) {
      setErrors({ server: err.response?.data?.error || "Signup failed" });
    }
  };

  return (
    <div className="auth-wrapper">
      <div className={`auth-container ${isLogin ? "" : "active"}`}>
        {/* Sign In Form */}
        <div className="form-container sign-in">
          <form onSubmit={handleLogin}>
            <h1>Welcome Back</h1>
            <p>Enter your details to access your dashboard</p>

            {errors.server && (
              <div className="server-error">{errors.server}</div>
            )}

            <div
              className={`input-group ${errors.email ? "error-border" : ""}`}
            >
              <Mail className="icon" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}

            <div
              className={`input-group ${errors.password ? "error-border" : ""}`}
            >
              <Lock className="icon" size={20} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}

            <a href="#" className="forgot">
              Forgot Password?
            </a>
            <button className="main-btn" type="submit">
              Login Now
            </button>
          </form>
        </div>

        {/* Sign Up Form */}
        <div className="form-container sign-up">
          <form onSubmit={handleSignup}>
            <h1>Create Account</h1>
            <p>Join us to get the best job predictions</p>

            {errors.server && (
              <div className="server-error">{errors.server}</div>
            )}

            <div
              className={`input-group ${errors.username ? "error-border" : ""}`}
            >
              <User className="icon" size={20} />
              <input
                type="text"
                placeholder="Full Name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            {errors.username && (
              <span className="error-text">{errors.username}</span>
            )}

            <div
              className={`input-group ${errors.email ? "error-border" : ""}`}
            >
              <Mail className="icon" size={20} />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {errors.email && <span className="error-text">{errors.email}</span>}

            <div
              className={`input-group ${errors.password ? "error-border" : ""}`}
            >
              <Lock className="icon" size={20} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}

            <button className="main-btn" type="submit">
              Sign Up
            </button>
          </form>
        </div>

        {/* Sliding Overlay */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h2>Already a Member?</h2>
              <p>Login to see your saved company details</p>
              <button className="ghost-btn" onClick={() => toggleMode(true)}>
                Sign In <ArrowRight size={18} />
              </button>
            </div>
            <div className="overlay-panel overlay-right">
              <h2>New Here?</h2>
              <p>Enter your details and start your journey with us</p>
              <button className="ghost-btn" onClick={() => toggleMode(false)}>
                Register <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
