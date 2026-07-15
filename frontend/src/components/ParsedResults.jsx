import React, { useState } from "react";
import { TEMPLATES, downloadResume } from "./ResumeTemplates";

/* ─── Icon Components ────────────────────────────────────────────────────── */

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M22 7l-10 6L2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SkillsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const EducationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const ExperienceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M2 12h20" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const SummaryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
    <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TemplateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 9h18M9 21V9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/* ─── Copy Button ────────────────────────────────────────────────────────── */

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button className={`copy-btn ${copied ? "copied" : ""}`} onClick={handleCopy} title="Copy">
      {copied ? <CheckIcon /> : <CopyIcon />}
    </button>
  );
}

/* ─── Skill Colors ───────────────────────────────────────────────────────── */

const SKILL_COLORS = [
  "skill-purple", "skill-cyan", "skill-pink", "skill-amber",
  "skill-green", "skill-blue", "skill-rose", "skill-teal",
];

function getSkillColor(index) {
  return SKILL_COLORS[index % SKILL_COLORS.length];
}

/* ─── Main Component ─────────────────────────────────────────────────────── */

export default function ParsedResults({ data, filename }) {
  const { name, email, phone, linkedin, github, skills, education, experience, summary } = data;
  const [selectedTemplate, setSelectedTemplate] = useState("cascade");

  const hasContact = name || email || phone || linkedin || github;

  const handleDownloadJSON = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename?.replace(/\.[^.]+$/, "") || "parsed_resume"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownload = (format = "pdf") => {
    downloadResume(selectedTemplate, data, format);
  };

  return (
    <div className="results-container">
      {/* Results Header */}
      <div className="results-header animate-fade-in-up">
        <div className="results-header-left">
          <div className="results-success-icon">
            <svg viewBox="0 0 24 24" fill="none" width="24" height="24">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h2 className="results-title">Resume Parsed Successfully</h2>
            <p className="results-subtitle">
              {filename && <span className="results-filename">{filename}</span>}
              {skills?.length > 0 && ` · ${skills.length} skills found`}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="download-btn" onClick={handleDownloadJSON}>
            <DownloadIcon />
            Export JSON
          </button>
        </div>
      </div>

      {/* 20 Templates Selector Section */}
      <div className="result-card glass-card animate-fade-in-up delay-1" style={{ marginBottom: "24px" }}>
        <div className="card-header">
          <div className="card-icon card-icon-cyan"><TemplateIcon /></div>
          <div>
            <h3 className="card-title" style={{ marginBottom: "2px" }}>Choose Resume Design Template</h3>
            <p style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "none", fontWeight: "normal" }}>
              Select from 20 professional layout styles below. Click Download to export the selected design as a PDF.
            </p>
          </div>
        </div>
        
        <div className="templates-selector-grid">
          {TEMPLATES.map((tpl) => (
            <div 
              key={tpl.id} 
              className={`template-option-card ${selectedTemplate === tpl.id ? "active" : ""}`}
              onClick={() => setSelectedTemplate(tpl.id)}
            >
              {/* Mini Pocket Layout Preview Mockup */}
              <div className="template-mockup-wrapper">
                <div className={`mini-pocket-mockup mpm-${tpl.id}`}>
                  {/* Common components inside pocket preview */}
                  {tpl.id === "bold_header_amber" && (
                    <div className="mpm-banner" style={{ background: tpl.color }}></div>
                  )}
                  {tpl.id === "tech_sidebar" && (
                    <div className="mpm-left-sidebar" style={{ background: "#e2e8f0" }}></div>
                  )}
                  {tpl.id === "forest_green" && (
                    <div className="mpm-left-sidebar" style={{ background: tpl.color }}></div>
                  )}
                  {tpl.id === "startup_purple" && (
                    <div className="mpm-right-sidebar" style={{ background: "#f3e8ff" }}></div>
                  )}
                  
                  {/* Text lines simulating sections */}
                  <div className="mpm-body-wrapper">
                    <div className="mpm-title-line" style={{ 
                      backgroundColor: tpl.id === "academic_serif" || tpl.id === "elegant_charcoal" ? "#333" : tpl.color,
                      width: tpl.id === "minimalist_mint" || tpl.id === "elegant_charcoal" ? "50%" : "70%",
                      margin: tpl.id === "minimalist_mint" || tpl.id === "elegant_charcoal" || tpl.id === "classic_executive" || tpl.id === "retro_typewriter" ? "0 auto 4px" : "0 0 4px"
                    }}></div>
                    
                    <div className="mpm-details-grid">
                      <div className="mpm-text-line" style={{ width: "85%" }}></div>
                      <div className="mpm-text-line" style={{ width: "95%" }}></div>
                      <div className="mpm-text-line" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="template-option-info">
                <span className="template-option-name">{tpl.name}</span>
                <span className="template-option-desc">{tpl.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Template Footer CTA */}
        <div className="template-selection-footer">
          <div className="template-selection-info">
            <span className="selection-label">Selected Layout Style:</span>
            <div className="selection-value-row">
              <span className="selection-color-indicator" style={{ backgroundColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}></span>
              <span className="selection-name">{TEMPLATES.find(t => t.id === selectedTemplate)?.name}</span>
            </div>
          </div>
          <div className="download-actions" style={{ display: "flex", gap: "10px" }}>
            <button className="download-btn cta-btn" onClick={() => handleDownload("pdf")}>
              <DownloadIcon />
              Download PDF
            </button>
            <button className="download-btn cta-btn word-btn" onClick={() => handleDownload("word")} style={{ background: "rgba(59, 130, 246, 0.15)", border: "1px solid rgba(59, 130, 246, 0.3)", color: "#60a5fa" }}>
              📄 Download Word
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="results-grid">
        {/* Contact Information Card */}
        {hasContact && (
          <div className="profile-card glass-card animate-fade-in-up delay-1">
            {/* Card Header */}
            <div className="card-header">
              <div className="card-icon card-icon-purple"><UserIcon /></div>
              <h3 className="card-title">Contact Information</h3>
              <span className="profile-badge">
                <svg viewBox="0 0 24 24" fill="none" width="12" height="12">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M22 4L12 14.01l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Auto-Extracted
              </span>
            </div>

            {/* All Contact Details — uniform rows */}
            <div className="profile-contacts">
              {name && (
                <div className="profile-contact-row">
                  <div className="profile-contact-icon pci-purple"><UserIcon /></div>
                  <div className="profile-contact-info">
                    <span className="profile-contact-label">Full Name</span>
                    <span className="profile-contact-value">{name}</span>
                  </div>
                  <CopyButton text={name} />
                </div>
              )}
              {email && (
                <div className="profile-contact-row">
                  <div className="profile-contact-icon pci-cyan"><MailIcon /></div>
                  <div className="profile-contact-info">
                    <span className="profile-contact-label">Email</span>
                    <a href={`mailto:${email}`} className="profile-contact-value profile-link">{email}</a>
                  </div>
                  <CopyButton text={email} />
                </div>
              )}
              {phone && (
                <div className="profile-contact-row">
                  <div className="profile-contact-icon pci-green"><PhoneIcon /></div>
                  <div className="profile-contact-info">
                    <span className="profile-contact-label">Phone</span>
                    <span className="profile-contact-value">{phone}</span>
                  </div>
                  <CopyButton text={phone} />
                </div>
              )}
              {linkedin && (
                <div className="profile-contact-row">
                  <div className="profile-contact-icon pci-blue"><LinkedInIcon /></div>
                  <div className="profile-contact-info">
                    <span className="profile-contact-label">LinkedIn</span>
                    <a href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="profile-contact-value profile-link">
                      {linkedin.replace(/https?:\/\/(www\.)?/, "")}
                    </a>
                  </div>
                  <CopyButton text={linkedin} />
                </div>
              )}
              {github && (
                <div className="profile-contact-row">
                  <div className="profile-contact-icon pci-gray"><GithubIcon /></div>
                  <div className="profile-contact-info">
                    <span className="profile-contact-label">GitHub</span>
                    <a href={github.startsWith("http") ? github : `https://${github}`} target="_blank" rel="noopener noreferrer" className="profile-contact-value profile-link">
                      {github.replace(/https?:\/\/(www\.)?/, "")}
                    </a>
                  </div>
                  <CopyButton text={github} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Summary Card */}
        {summary && (
          <div className="result-card glass-card animate-fade-in-up delay-2">
            <div className="card-header">
              <div className="card-icon card-icon-cyan"><SummaryIcon /></div>
              <h3 className="card-title">Professional Summary</h3>
            </div>
            <div className="card-content">
              <p className="summary-text">{summary}</p>
            </div>
          </div>
        )}

        {/* Skills Card */}
        {skills && skills.length > 0 && (
          <div className="result-card glass-card animate-fade-in-up delay-3">
            <div className="card-header">
              <div className="card-icon card-icon-pink"><SkillsIcon /></div>
              <h3 className="card-title">Skills</h3>
              <span className="card-count">{skills.length}</span>
            </div>
            <div className="card-content">
              <div className="skills-grid">
                {skills.map((skill, i) => (
                  <span key={i} className={`skill-tag ${getSkillColor(i)}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Education Card */}
        {education && education.length > 0 && (
          <div className="result-card glass-card animate-fade-in-up delay-4">
            <div className="card-header">
              <div className="card-icon card-icon-amber"><EducationIcon /></div>
              <h3 className="card-title">Education</h3>
            </div>
            <div className="card-content">
              <div className="list-items">
                {education.map((item, i) => (
                  <div key={i} className="list-item">
                    <div className="list-bullet"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Experience Card */}
        {experience && experience.length > 0 && (
          <div className="result-card glass-card animate-fade-in-up delay-5">
            <div className="card-header">
              <div className="card-icon card-icon-green"><ExperienceIcon /></div>
              <h3 className="card-title">Experience</h3>
            </div>
            <div className="card-content">
              <div className="list-items">
                {experience.map((item, i) => (
                  <div key={i} className="list-item">
                    <div className="list-bullet"></div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
