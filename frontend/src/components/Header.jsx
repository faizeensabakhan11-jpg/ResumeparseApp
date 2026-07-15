import React from "react";

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="header">
      <div className="header-inner container">
        <div className="header-brand" onClick={() => setActiveTab("home")} style={{ cursor: "pointer" }}>
          <div className="header-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="header-logo-icon"
            >
              <path
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                stroke="url(#logoGrad)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="logoGrad" x1="5" y1="3" x2="19" y2="21">
                  <stop stopColor="#7c3aed" />
                  <stop offset="1" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="header-title">
            Resume<span className="gradient-text">Parser</span>
          </span>
        </div>

        {/* Navigation Tabs */}
        <nav className="header-nav">
          <button 
            className={`nav-link ${activeTab === "home" ? "active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activeTab === "templates" ? "active" : ""}`}
            onClick={() => setActiveTab("templates")}
          >
            Templates
          </button>
        </nav>

        <div className="header-badge">
          <span className="badge-dot"></span>
          AI-Powered
        </div>
      </div>
    </header>
  );
}
