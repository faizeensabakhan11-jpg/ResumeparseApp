import React, { useState } from "react";
import { TEMPLATES, downloadResume } from "./ResumeTemplates";

const SAMPLE_RESUME_DATA = {
  name: "Alexander Wright",
  email: "alexander.wright@email.com",
  phone: "+91 98765 43210",
  linkedin: "linkedin.com/in/alexanderwright",
  github: "github.com/alexwright",
  summary: "Results-driven Senior Software Engineer with 6+ years of experience designing, building, and deploying scalable web applications. Expert in React, Node.js, and cloud architectures, with a passion for clean code and mentorship.",
  skills: ["React", "JavaScript", "TypeScript", "Node.js", "Express", "Python", "Flask", "PostgreSQL", "MongoDB", "Docker", "AWS", "CI/CD", "Git", "System Design"],
  education: [
    "Master of Science in Computer Science — Stanford University (2020)",
    "Bachelor of Technology in Computer Science — IIT Delhi (2018)",
    "Senior Secondary School Education — CBSE Board (2014)"
  ],
  experience: [
    "Senior Software Engineer — TechCorp Systems (2022 - Present)",
    "Software Developer — WebSolutions Labs (2020 - 2022)",
    "Full Stack Development Intern — InnovateX Startups (2019)"
  ]
};

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

export default function TemplatesPage({ data, onUploadClick }) {
  const [selectedTemplate, setSelectedTemplate] = useState("classic_executive");
  const isSample = !data;
  const resumeData = data || SAMPLE_RESUME_DATA;

  const handleDownload = (format = "pdf") => {
    downloadResume(selectedTemplate, resumeData, format);
  };

  return (
    <div className="templates-page-container animate-fade-in">
      <div className="templates-page-header">
        <div>
          <h1 className="templates-page-title">Resume Templates Gallery</h1>
          <p className="templates-page-subtitle">
            {isSample 
              ? "Showing designs with sample data. Upload a resume to preview yours!" 
              : "Previewing your auto-extracted resume. Choose a template to download."}
          </p>
        </div>
        {isSample && (
          <button className="upload-data-btn" onClick={onUploadClick}>
            <svg viewBox="0 0 24 24" fill="none" width="16" height="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
            </svg>
            Upload Resume
          </button>
        )}
      </div>

      <div className="templates-page-layout">
        {/* Left Side: 20 Templates Grid Selection */}
        <div className="templates-list-panel glass-card">
          <h3 className="panel-title">Select Template Style</h3>
          <div className="templates-full-grid">
            {TEMPLATES.map((tpl) => (
              <div 
                key={tpl.id} 
                className={`template-full-card ${selectedTemplate === tpl.id ? "active" : ""}`}
                onClick={() => setSelectedTemplate(tpl.id)}
              >
                {/* Mini Layout Mockup */}
                <div className="template-mockup-wrapper">
                  <div className={`mini-pocket-mockup mpm-${tpl.id}`}>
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
                <div className="template-full-card-info">
                  <span className="template-full-card-name">{tpl.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Interactive Format Preview and Actions */}
        <div className="templates-preview-panel glass-card">
          <div className="preview-panel-header">
            <div>
              <div className="preview-active-title">
                <span className="active-color-dot" style={{ backgroundColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}></span>
                <h4>{TEMPLATES.find(t => t.id === selectedTemplate)?.name}</h4>
              </div>
              <p className="preview-active-desc">{TEMPLATES.find(t => t.id === selectedTemplate)?.desc}</p>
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

          {/* Interactive Document Layout Mock Preview Sheet */}
          <div className="document-preview-sheet-wrapper">
            {selectedTemplate === "cascade" ? (
              <div className="document-preview-sheet template-layout-cascade" style={{ padding: 0 }}>
                <div className="sheet-cascade-grid">
                  <div className="sheet-cascade-sidebar" style={{ backgroundColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                    <h1 className="sheet-name" style={{ color: "#fff", fontSize: "18px" }}>{resumeData.name}</h1>
                    <div className="sheet-title-badge" style={{ fontSize: "10px", color: "#94a3b8" }}>Sales Representative</div>
                    
                    <div className="sheet-section">
                      <h3 className="sheet-section-title" style={{ color: "#fff", borderBottomColor: "rgba(255,255,255,0.2)", fontSize: "10px" }}>Personal Info</h3>
                      <div className="sheet-contact-vertical" style={{ fontSize: "8px", color: "#cbd5e1" }}>
                        {resumeData.phone && <div style={{ marginBottom: "4px" }}>📞 {resumeData.phone}</div>}
                        {resumeData.email && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>📧 {resumeData.email}</div>}
                        {resumeData.linkedin && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>🔗 {resumeData.linkedin.replace(/https?:\/\/(www\.)?/, "")}</div>}
                        {resumeData.github && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>💻 {resumeData.github.replace(/https?:\/\/(www\.)?/, "")}</div>}
                      </div>
                    </div>

                    {resumeData.skills && resumeData.skills.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#fff", borderBottomColor: "rgba(255,255,255,0.2)", fontSize: "10px" }}>Skills</h3>
                        <div className="sheet-skills-vertical" style={{ fontSize: "8px", color: "#cbd5e1" }}>
                          {resumeData.skills.slice(0, 6).map((s, i) => (
                            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                              <span>{s}</span>
                              <div style={{ display: "flex", gap: "2px" }}>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#38bdf8" }}></span>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#38bdf8" }}></span>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "rgba(255,255,255,0.2)" }}></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="sheet-cascade-main" style={{ padding: "20px" }}>
                    {resumeData.summary && (
                      <p className="sheet-text" style={{ fontSize: "9.5px", marginBottom: "15px" }}>{resumeData.summary}</p>
                    )}
                    
                    {resumeData.experience && resumeData.experience.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#1e293b", fontSize: "10px" }}>Experience</h3>
                        <div className="sheet-list">
                          {resumeData.experience.slice(0, 3).map((exp, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8.5px", borderLeft: "1px solid #e2e8f0", paddingLeft: "8px", marginBottom: "8px" }}>{exp}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {resumeData.education && resumeData.education.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#1e293b", fontSize: "10px" }}>Education</h3>
                        <div className="sheet-list">
                          {resumeData.education.slice(0, 2).map((edu, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8.5px", borderLeft: "1px solid #e2e8f0", paddingLeft: "8px", marginBottom: "8px" }}>{edu}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : selectedTemplate === "cubic" ? (
              <div className="document-preview-sheet template-layout-cubic" style={{ padding: 0 }}>
                <div className="sheet-cubic-header" style={{ backgroundColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, padding: "20px" }}>
                  <h1 className="sheet-name" style={{ color: "#fff", fontSize: "20px" }}>{resumeData.name}</h1>
                  <div className="sheet-title-badge" style={{ fontSize: "10px", color: "#94a3b8" }}>Sales Representative</div>
                </div>
                <div className="sheet-cubic-grid">
                  <div className="sheet-cubic-main" style={{ padding: "20px" }}>
                    {resumeData.summary && (
                      <p className="sheet-text" style={{ fontSize: "9.5px", marginBottom: "15px" }}>{resumeData.summary}</p>
                    )}
                    
                    {resumeData.experience && resumeData.experience.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#e2e8f0", fontSize: "10px" }}>Experience</h3>
                        <div className="sheet-list">
                          {resumeData.experience.slice(0, 3).map((exp, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8.5px", marginBottom: "8px" }}><strong>•</strong> {exp}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {resumeData.education && resumeData.education.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#e2e8f0", fontSize: "10px" }}>Education</h3>
                        <div className="sheet-list">
                          {resumeData.education.slice(0, 2).map((edu, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8.5px", marginBottom: "8px" }}><strong>•</strong> {edu}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="sheet-cubic-sidebar" style={{ background: "#f8fafc", padding: "20px", borderLeft: "1px solid #e2e8f0" }}>
                    <div className="sheet-section">
                      <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#1e293b", fontSize: "10px" }}>Contact Info</h3>
                      <div className="sheet-contact-vertical" style={{ fontSize: "8px", color: "#475569" }}>
                        {resumeData.phone && <div style={{ marginBottom: "4px" }}>📞 {resumeData.phone}</div>}
                        {resumeData.email && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>📧 {resumeData.email}</div>}
                        {resumeData.linkedin && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>🔗 {resumeData.linkedin.replace(/https?:\/\/(www\.)?/, "")}</div>}
                        {resumeData.github && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>💻 {resumeData.github.replace(/https?:\/\/(www\.)?/, "")}</div>}
                      </div>
                    </div>

                    {resumeData.skills && resumeData.skills.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: "#1e293b", borderBottomColor: "#1e293b", fontSize: "10px" }}>Skills</h3>
                        <div className="sheet-skills-vertical" style={{ fontSize: "8px", color: "#475569" }}>
                          {resumeData.skills.slice(0, 5).map((s, i) => (
                            <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                              <span>{s}</span>
                              <div style={{ display: "flex", gap: "2px" }}>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#1e293b" }}></span>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#1e293b" }}></span>
                                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#e2e8f0" }}></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : selectedTemplate === "initials" ? (
              <div className="document-preview-sheet template-layout-initials" style={{ padding: "20px" }}>
                <div className="sheet-initials-header" style={{ display: "flex", alignItems: "center", gap: "15px", borderBottom: "1.5px solid #e2e8f0", paddingBottom: "15px", marginBottom: "15px" }}>
                  <div className="sheet-initials-circle" style={{ width: "45px", height: "45px", borderRadius: "50%", background: TEMPLATES.find(t => t.id === selectedTemplate)?.color, color: "#fff", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center", fontWeight: "800", fontSize: "18px" }}>
                    {resumeData.name ? resumeData.name.split(' ').map(n => n[0]).join('').substring(0, 2) : 'JM'}
                  </div>
                  <div>
                    <h1 className="sheet-name" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, fontSize: "20px", marginBottom: "2px" }}>{resumeData.name}</h1>
                    <div className="sheet-title-badge" style={{ fontSize: "10px", color: "#6b7280" }}>Sales Representative</div>
                  </div>
                </div>
                <div className="sheet-initials-grid" style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: "20px" }}>
                  <div className="sheet-initials-sidebar" style={{ background: "#f8fafc", padding: "12px", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
                    <div className="sheet-section" style={{ marginTop: 0 }}>
                      <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, fontSize: "9.5px" }}>Contact</h3>
                      <div style={{ fontSize: "7.5px", color: "#475569", display: "flex", flexDirection: "column", gap: "4px" }}>
                        {resumeData.phone && <div>📞 {resumeData.phone}</div>}
                        {resumeData.email && <div style={{ wordBreak: "break-all" }}>📧 {resumeData.email}</div>}
                        {resumeData.linkedin && <div style={{ wordBreak: "break-all" }}>🔗 {resumeData.linkedin.replace(/https?:\/\/(www\.)?/, "")}</div>}
                      </div>
                    </div>
                    {resumeData.skills && resumeData.skills.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, fontSize: "9.5px" }}>Skills</h3>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                          {resumeData.skills.slice(0, 6).map((s, i) => (
                            <span key={i} style={{ fontSize: "7.5px", padding: "2px 5px", background: "#f0fdfa", color: "#0f766e", border: "1px solid #99f6e4", borderRadius: "3px" }}>{s}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="sheet-initials-main">
                    {resumeData.summary && (
                      <p className="sheet-text" style={{ fontSize: "9.5px", marginBottom: "12px" }}>{resumeData.summary}</p>
                    )}
                    {resumeData.experience && resumeData.experience.length > 0 && (
                      <div className="sheet-section" style={{ marginTop: 0 }}>
                        <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, fontSize: "9.5px" }}>Experience</h3>
                        <div className="sheet-list">
                          {resumeData.experience.slice(0, 3).map((exp, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8px", marginBottom: "6px" }}>• {exp}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    {resumeData.education && resumeData.education.length > 0 && (
                      <div className="sheet-section">
                        <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, fontSize: "9.5px" }}>Education</h3>
                        <div className="sheet-list">
                          {resumeData.education.slice(0, 2).map((edu, i) => (
                            <div key={i} className="sheet-list-item" style={{ fontSize: "8px", marginBottom: "6px" }}>• {edu}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : selectedTemplate === "influx" ? (
              <div className="document-preview-sheet template-layout-influx" style={{ padding: 0 }}>
                <div className="sheet-influx-header" style={{ backgroundColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color, padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h1 className="sheet-name" style={{ color: "#fff", fontSize: "20px", marginBottom: "2px" }}>{resumeData.name}</h1>
                    <div className="sheet-title-badge" style={{ fontSize: "10px", color: "#9ca3af" }}>Sales Representative</div>
                  </div>
                  <div style={{ fontSize: "8px", color: "#cbd5e1", textAlign: "right" }}>
                    {resumeData.phone && <div>📞 {resumeData.phone}</div>}
                    {resumeData.email && <div>📧 {resumeData.email}</div>}
                  </div>
                </div>
                <div style={{ padding: "20px" }}>
                  {resumeData.summary && (
                    <p className="sheet-text" style={{ fontSize: "9.5px", marginBottom: "15px" }}>{resumeData.summary}</p>
                  )}
                  {resumeData.experience && resumeData.experience.length > 0 && (
                    <div className="sheet-section">
                      <h3 className="sheet-section-title" style={{ color: "#111827", borderBottomColor: "#f3f4f6", fontSize: "10px" }}>Experience</h3>
                      <div className="sheet-list">
                        {resumeData.experience.slice(0, 3).map((exp, i) => (
                          <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 1fr", fontSize: "8.5px", marginBottom: "8px" }}>
                            <span style={{ color: "#6b7280", fontWeight: "600" }}>2022 - PRES</span>
                            <span>{exp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {resumeData.skills && resumeData.skills.length > 0 && (
                    <div className="sheet-section">
                      <h3 className="sheet-section-title" style={{ color: "#111827", borderBottomColor: "#f3f4f6", fontSize: "10px" }}>Skills</h3>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                        {resumeData.skills.slice(0, 4).map((s, i) => (
                          <div key={i} style={{ display: "flex", flexDirection: "column", gap: "2px", fontSize: "8px" }}>
                            <span>{s}</span>
                            <div style={{ height: "4px", background: "#e5e7eb", borderRadius: "2px", overflow: "hidden" }}>
                              <div style={{ height: "100%", background: "#374151", width: i % 2 === 0 ? "80%" : "90%" }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className={`document-preview-sheet template-layout-${selectedTemplate}`}>
                
                {/* Header block */}
                <div className="sheet-header">
                  <h1 className="sheet-name" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                    {resumeData.name}
                  </h1>
                  <div className="sheet-contact">
                    <span>📧 {resumeData.email}</span>
                    <span>📞 {resumeData.phone}</span>
                    <span>🔗 {resumeData.linkedin}</span>
                    <span>💻 {resumeData.github}</span>
                  </div>
                </div>

                {/* Summary block */}
                {resumeData.summary && (
                  <div className="sheet-section">
                    <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                      Summary
                    </h3>
                    <p className="sheet-text">{resumeData.summary}</p>
                  </div>
                )}

                {/* Skills block */}
                {resumeData.skills && resumeData.skills.length > 0 && (
                  <div className="sheet-section">
                    <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                      Skills
                    </h3>
                    <div className="sheet-skills-flex">
                      {resumeData.skills.map((s, i) => (
                        <span key={i} className="sheet-skill-tag" style={{ border: `1px solid ${TEMPLATES.find(t => t.id === selectedTemplate)?.color}33`, background: `${TEMPLATES.find(t => t.id === selectedTemplate)?.color}10` }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education block */}
                {resumeData.education && resumeData.education.length > 0 && (
                  <div className="sheet-section">
                    <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                      Education
                    </h3>
                    <div className="sheet-list">
                      {resumeData.education.map((edu, i) => (
                        <div key={i} className="sheet-list-item">
                          <strong>•</strong> {edu}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience block */}
                {resumeData.experience && resumeData.experience.length > 0 && (
                  <div className="sheet-section">
                    <h3 className="sheet-section-title" style={{ color: TEMPLATES.find(t => t.id === selectedTemplate)?.color, borderBottomColor: TEMPLATES.find(t => t.id === selectedTemplate)?.color }}>
                      Experience
                    </h3>
                    <div className="sheet-list">
                      {resumeData.experience.map((exp, i) => (
                        <div key={i} className="sheet-list-item">
                          <strong>•</strong> {exp}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
