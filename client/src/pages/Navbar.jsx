// Navbar.jsx
import { useState, useEffect } from "react";
import {
  LogOut,
  Home,
  Search,
  Menu,
  X,
  User,
  Building2,
  Bell,
  ChevronDown,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
  });

  // Fetch user data from localStorage or token
  useEffect(() => {
    const fetchUserData = () => {
      try {
        // Try to get from localStorage (assuming you store user data after signup/login)
        const storedUserData = localStorage.getItem("userData");

        if (storedUserData) {
          // Parse stored user data
          const parsedData = JSON.parse(storedUserData);
          setUserData({
            name: parsedData.name || parsedData.username || "User",
            email: parsedData.email || "user@example.com",
          });
        } else {
          // Try to get from token or auth context
          const token = localStorage.getItem("token");
          if (token) {
            // Decode JWT token to get user info (if using JWT)
            try {
              const payload = JSON.parse(atob(token.split(".")[1]));
              setUserData({
                name: payload.name || payload.username || "User",
                email: payload.email || "user@example.com",
              });
            } catch (e) {
              // If token decoding fails, use default
              setUserData({
                name: "User",
                email: "user@example.com",
              });
            }
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUserData({
          name: "User",
          email: "user@example.com",
        });
      }
    };

    fetchUserData();
  }, []); // Run once on component mount

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    navigate("/", { replace: true });
  };

  const navLinks = [
    { path: "/dashboard", label: "Dashboard", icon: <Home size={20} /> },
    { path: "/search", label: "Search", icon: <Search size={20} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Gradient Bar */}
      <div className="top-gradient-bar"></div>

      {/* Main Navbar */}
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          {/* Logo Section */}
          <div className="logo-section">
            <Link to="/dashboard" className="logo-link">
              <div className="logo-icon">
                <Building2 size={28} />
              </div>
              <div className="logo-text">
                <span className="logo-primary">Company</span>
                <span className="logo-secondary">Finder</span>
                <span className="logo-badge">PRO</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <div className="nav-links">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? "active" : ""}`}
                >
                  <span className="nav-link-icon">{link.icon}</span>
                  <span className="nav-link-text">{link.label}</span>
                  {isActive(link.path) && (
                    <span className="active-indicator"></span>
                  )}
                </Link>
              ))}
            </div>

            {/* User Actions */}
            <div className="user-actions">
              {/* <button className="notification-btn">
                <Bell size={20} />
                <span className="notification-badge">3</span>
              </button> */}

              <div className="user-dropdown">
                <button
                  className="user-profile-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <div className="avatar">
                    <User size={18} />
                  </div>
                  <div className="user-text">
                    <span className="username">{userData.name}</span>
                    <span className="user-email-small">{userData.email}</span>
                  </div>

                  <ChevronDown
                    size={16}
                    className={`dropdown-arrow ${
                      userDropdownOpen ? "open" : ""
                    }`}
                  />
                </button>

                {userDropdownOpen && (
                  <div className="dropdown-menu">
                    <div className="user-info">
                      <div className="user-avatar-large">
                        <User size={24} />
                      </div>
                      <div>
                        <p className="user-name">{userData.name}</p>
                        <p className="user-email">{userData.email}</p>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    {/* Removed Profile link */}
                    <div className="dropdown-divider"></div>
                    <button
                      onClick={logout}
                      className="dropdown-item logout-item"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-content">
              <div className="mobile-user-info">
                <div className="mobile-avatar">
                  <User size={24} />
                </div>
                <div>
                  <p className="mobile-user-name">{userData.name}</p>
                  <p className="mobile-user-email">{userData.email}</p>
                </div>
              </div>

              <div className="mobile-nav-links">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`mobile-nav-link ${
                      isActive(link.path) ? "active" : ""
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="mobile-nav-link-icon">{link.icon}</span>
                    <span>{link.label}</span>
                    {isActive(link.path) && (
                      <div className="mobile-active-indicator"></div>
                    )}
                  </Link>
                ))}
              </div>

              <div className="mobile-menu-footer">
                {/* Removed Profile and Settings links */}
                <button onClick={logout} className="mobile-logout-btn">
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu Backdrop */}
        {isMobileMenuOpen && (
          <div
            className="mobile-backdrop"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </nav>
    </>
  );
}
