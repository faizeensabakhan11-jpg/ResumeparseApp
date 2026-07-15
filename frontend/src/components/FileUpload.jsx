import React, { useState, useRef } from "react";

export default function FileUpload({ onFileSelect, isLoading }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const inputRef = useRef(null);

  const ALLOWED_TYPES = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
  ];
  const ALLOWED_EXTENSIONS = [".pdf", ".docx", ".doc"];

  const validateFile = (file) => {
    if (!file) return "No file selected.";
    const ext = "." + file.name.split(".").pop().toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext) && !ALLOWED_TYPES.includes(file.type)) {
      return "Invalid file type. Please upload a PDF or DOCX file.";
    }
    if (file.size > 16 * 1024 * 1024) {
      return "File is too large. Maximum size is 16 MB.";
    }
    return null;
  };

  const handleFile = (file) => {
    const error = validateFile(file);
    if (error) {
      alert(error);
      return;
    }
    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="upload-section animate-fade-in-up delay-2">
      <div
        className={`upload-zone glass-card ${dragActive ? "upload-zone-active" : ""} ${
          selectedFile ? "upload-zone-has-file" : ""
        } ${isLoading ? "upload-zone-loading" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Upload resume file"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.doc"
          onChange={handleChange}
          className="upload-input"
          disabled={isLoading}
        />

        {!selectedFile ? (
          <div className="upload-placeholder">
            <div className="upload-icon-wrapper">
              <div className="upload-icon-bg"></div>
              <svg
                className="upload-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="upload-title">
              Drop your resume here or <span className="upload-browse">browse</span>
            </h3>
            <p className="upload-subtitle">Supports PDF and DOCX files up to 16 MB</p>
            <div className="upload-formats">
              <span className="format-badge">
                <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
                  <path d="M7 21h10a2 2 0 002-2V9l-5-5H7a2 2 0 00-2 2v13a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M14 4v5h5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                PDF
              </span>
              <span className="format-badge">
                <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
                  <path d="M7 21h10a2 2 0 002-2V9l-5-5H7a2 2 0 00-2 2v13a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M14 4v5h5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                DOCX
              </span>
            </div>
          </div>
        ) : (
          <div className="upload-file-preview">
            <div className="file-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2v6h6M16 13H8M16 17H8M10 9H8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="file-info">
              <span className="file-name">{selectedFile.name}</span>
              <span className="file-size">{formatSize(selectedFile.size)}</span>
            </div>
            {!isLoading && (
              <button
                className="file-remove"
                onClick={removeFile}
                aria-label="Remove file"
              >
                <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
