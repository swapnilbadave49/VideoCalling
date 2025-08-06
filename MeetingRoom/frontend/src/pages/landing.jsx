import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "../App.css";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">
          <h2>Face Off</h2>
        </div>
        <div className="navbar-actions">
          <button onClick={() => navigate("/aljk23")}>Join as Guest</button>
          <button onClick={() => navigate("/auth")}>Register</button>
          <button onClick={() => navigate("/auth")}>Login</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="landing-main">
        <section className="landing-text">
          <h1>
            <span className="highlight">Connect</span> with your loved ones
          </h1>
          <p>Cover a distance by Apna Video Call</p>
          <Link to="/auth" className="get-started-btn">Get Started</Link>
        </section>

        <section className="landing-image">
          <img src="/mobile.png" alt="Video call app preview" />
        </section>
      </main>
    </div>
  );
}
