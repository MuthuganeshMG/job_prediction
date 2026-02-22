import { Link } from "react-router-dom";
import {
  Building2,
  Search,
  ShieldCheck,
  Globe,
  Briefcase,
  CheckCircle,
} from "lucide-react";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <div className="landing-container">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <Building2 size={48} className="hero-icon" />
          <h1>Professional Company Search</h1>
          <p>
            Access verified company details from official registries and trusted
            public sources worldwide.
          </p>

          <div className="hero-buttons">
            <Link to="/search" className="btn primary"
             onClick={() => console.log("Search clicked")}>
              <Search size={18} />
              Start Searching
            </Link>
            <a href="#how-it-works" className="btn outline">
              How It Works
            </a>
          </div>

          <div className="hero-badges">
            <span>
              <CheckCircle size={14} /> Live Data
            </span>
            <span>
              <ShieldCheck size={14} /> Verified Sources
            </span>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section light">
        <h2>Why This Platform?</h2>
        <p className="section-desc">
          Fake companies, job scams, and unverified businesses are increasing.
          This platform helps users validate company information quickly and
          confidently.
        </p>

        <div className="card-grid">
          <div className="info-card">
            <ShieldCheck />
            <h3>Fraud Prevention</h3>
            <p>Avoid fake companies and scam recruiters.</p>
          </div>

          <div className="info-card">
            <Briefcase />
            <h3>Job Verification</h3>
            <p>Verify company legitimacy before applying.</p>
          </div>

          <div className="info-card">
            <Globe />
            <h3>Unified Access</h3>
            <p>One platform instead of multiple websites.</p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section">
        <h2>How It Works</h2>

        <div className="steps">
          <div className="step">
            <span>1</span>
            <h4>Enter Details</h4>
            <p>Search using GST number or company name.</p>
          </div>

          <div className="step">
            <span>2</span>
            <h4>Smart Lookup</h4>
            <p>System fetches data from trusted public sources.</p>
          </div>

          <div className="step">
            <span>3</span>
            <h4>View Insights</h4>
            <p>Company profile, location, status & more.</p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section light">
        <h2>What You Can View</h2>

        <ul className="features">
          <li>✔ Company Name & Legal Name</li>
          <li>✔ GST / CIN (if available)</li>
          <li>✔ Registered Address & Map</li>
          <li>✔ Establishment & Registration Dates</li>
          <li>✔ Official Website & Contact Info</li>
          <li>✔ Public Job Information</li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <p>
          ⚠ This platform is for reference purposes only. Please verify details
          with official government portals.
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
