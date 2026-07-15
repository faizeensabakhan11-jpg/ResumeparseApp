import React from "react";

export default function LoadingSpinner({ message = "Parsing your resume..." }) {
  return (
    <div className="loading-container animate-fade-in">
      <div className="loading-card glass-card">
        <div className="loading-spinner-wrapper">
          <div className="loading-ring">
            <div className="loading-ring-inner"></div>
          </div>
          <div className="loading-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        <h3 className="loading-title">{message}</h3>
        <p className="loading-subtitle">Extracting information using AI...</p>
        <div className="loading-progress">
          <div className="loading-progress-bar"></div>
        </div>
      </div>
    </div>
  );
}
