import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import ParsedResults from "./components/ParsedResults";
import LoadingSpinner from "./components/LoadingSpinner";
import TemplatesPage from "./components/TemplatesPage";
import { parseResume } from "./services/api";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [parsedData, setParsedData] = useState(null);
  const [filename, setFilename] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelect = async (file) => {
    setIsLoading(true);
    setError(null);
    setParsedData(null);
    setFilename(file.name);

    try {
      const response = await parseResume(file);
      setParsedData(response.data);
    } catch (err) {
      setError(err.message || "Failed to parse resume. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setParsedData(null);
    setFilename("");
  };

  return (
    <>
      <div className="app-bg"></div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container">
        {activeTab === "home" ? (
          <>
            {/* Hero Section */}
            <section className="hero animate-fade-in-up">
              <span className="hero-label">
                <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Instant Analysis
              </span>
              <h1>
                Parse Any Resume
                <br />
                <span className="gradient-text">In Seconds</span>
              </h1>
              <p className="hero-description">
                Upload your resume and our AI-powered engine will extract structured data
                including contact info, skills, education, and experience — instantly.
              </p>
            </section>

            {/* Upload Section */}
            {!parsedData && !error && (
              <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />
            )}

            {/* Loading State */}
            {isLoading && <LoadingSpinner />}

            {/* Error State */}
            {error && (
              <div className="error-container animate-fade-in">
                <div className="error-card glass-card">
                  <div className="error-icon">
                    <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="error-title">Parsing Failed</h3>
                  <p className="error-message">{error}</p>
                  <button className="retry-btn" onClick={handleRetry}>
                    <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
                      <path d="M1 4v6h6M23 20v-6h-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Try Again
                  </button>
                </div>
              </div>
            )}

            {/* Results */}
            {parsedData && <ParsedResults data={parsedData} filename={filename} />}
          </>
        ) : (
          <TemplatesPage data={parsedData} onUploadClick={() => setActiveTab("home")} />
        )}
      </main>

      <footer className="footer">
        <p className="footer-text">
          Resume Parser — Built with React & Flask · AI-Powered Extraction
        </p>
      </footer>
    </>
  );
}

export default App;
