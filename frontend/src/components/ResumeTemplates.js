/**
 * Resume templates exporter.
 * Defines 20 resume templates with unique CSS layouts, colors, and typography.
 */

export const TEMPLATES = [
  { id: "cascade", name: "Cascade", desc: "Professional CV template with clean alignment that stays polished at any length.", color: "#2f3846" },
  { id: "cubic", name: "Cubic", desc: "Highly readable template, ideal for content-dense CVs.", color: "#1e293b" },
  { id: "diamond", name: "Diamond", desc: "Single-column CV template designed to spotlight your experience and credentials.", color: "#1e3a8a" },
  { id: "iconic", name: "Iconic", desc: "Icon-based CV template that uses design elements to make details stand out.", color: "#111827" },
  { id: "influx", name: "Influx", desc: "Elegant CV template that delivers a classic look with horizontal progress gauges.", color: "#374151" },
  { id: "initials", name: "Initials", desc: "Creative template featuring circular initials monogram badge and balanced grid.", color: "#0f766e" },
  { id: "bold_header_amber", name: "Bold Amber", desc: "Thick colored banner on top, white text name, clean structure.", color: "#f59e0b" },
  { id: "compact_royal", name: "Compact Royal", desc: "Dense layout maximizing space, rich royal blue headings.", color: "#2563eb" },
  { id: "academic_serif", name: "Academic Serif", desc: "Traditional Georgia font, fully justified columns, minimal decoration.", color: "#000000" },
  { id: "startup_purple", name: "Startup Sidebar", desc: "Compact right-hand sidebar for skills and education, modern.", color: "#8b5cf6" },
  { id: "elegant_charcoal", name: "Elegant Charcoal", desc: "Aesthetic thin lines, elegant charcoal typography.", color: "#1f2937" },
  { id: "crimson_border", name: "Crimson Border", desc: "Crimson left-border accent run down the page.", color: "#dc2626" },
  { id: "vibrant_cyan", name: "Vibrant Cyan", desc: "Futuristic dark-mode friendly theme, high-contrast cyan tags.", color: "#06b6d4" },
  { id: "retro_typewriter", name: "Retro Typewriter", desc: "Monospace Courier font, box outlines, retro styling.", color: "#78716c" },
  { id: "forest_green", name: "Forest Green", desc: "Forest green sidebar, modern structured layout.", color: "#064e3b" },
  { id: "rose_minimal", name: "Rose Minimal", desc: "Soft rose accents, elegant spacing, light-hearted look.", color: "#db2777" },
  { id: "corporate_slate", name: "Corporate Slate", desc: "Professional corporate layout, bold headers, slate theme.", color: "#1e3a8a" },
  { id: "indigo_badge", name: "Indigo Badge", desc: "Indigo headers with rounded border badge tags for skills.", color: "#4f46e5" },
  { id: "deep_teal", name: "Deep Teal", desc: "Teal headers, clean underline dividers, crisp body text.", color: "#0d9488" },
  { id: "compact_grid", name: "Compact Grid", desc: "Two column grid for both education and experience side-by-side.", color: "#4b5563" }
];

export function downloadResume(templateId, data, format = "pdf") {
  const { name, email, phone, linkedin, github, skills, education, experience, summary } = data;

  if (format === "word") {
    const wordContent = `
      <html xmlns:o='urn:schemas-microsoft-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>${name || 'Resume'}</title>
        <style>
          body { font-family: 'Calibri', 'Arial', sans-serif; line-height: 1.5; color: #333333; padding: 30px; }
          .name { font-size: 24pt; font-weight: bold; color: #1e3a8a; margin-bottom: 5pt; }
          .title { font-size: 14pt; color: #4b5563; font-weight: bold; text-transform: uppercase; margin-bottom: 15pt; }
          .contact { font-size: 10pt; color: #6b7280; margin-bottom: 20pt; border-bottom: 2px solid #e5e7eb; padding-bottom: 10pt; }
          .section-title { font-size: 14pt; font-weight: bold; color: #1e3a8a; text-transform: uppercase; border-bottom: 1px solid #1e3a8a; margin-top: 20pt; margin-bottom: 10pt; padding-bottom: 3pt; }
          .text { font-size: 11pt; color: #374151; margin-bottom: 10pt; text-align: justify; }
          .item { font-size: 11pt; color: #374151; margin-bottom: 8pt; }
          .item-title { font-weight: bold; color: #111827; }
          .skill-tag { display: inline-block; background: #f3f4f6; padding: 3pt 8pt; margin-right: 5pt; margin-bottom: 5pt; border-radius: 4pt; font-size: 10pt; color: #374151; }
        </style>
      </head>
      <body>
        <div class="name">${name || ''}</div>
        <div class="title">Sales Representative</div>
        <div class="contact">
          ${phone ? `Phone: ${phone} | ` : ''}
          ${email ? `Email: ${email} | ` : ''}
          ${linkedin ? `LinkedIn: ${linkedin.replace(/https?:\/\/(www\.)?/, '')} | ` : ''}
          ${github ? `GitHub: ${github.replace(/https?:\/\/(www\.)?/, '')}` : ''}
        </div>
        
        ${summary ? `
          <div class="section-title">Summary</div>
          <div class="text">${summary}</div>
        ` : ''}

        ${experience && experience.length > 0 ? `
          <div class="section-title">Experience</div>
          ${experience.map(exp => `
            <div class="item">
              <div class="item-title">${exp.split('—')[0] || exp}</div>
              <div style="color: #6b7280; font-size: 10pt;">${exp.split('—')[1] || ''}</div>
            </div>
          `).join('')}
        ` : ''}

        ${education && education.length > 0 ? `
          <div class="section-title">Education</div>
          ${education.map(edu => `
            <div class="item">
              <div class="item-title">${edu.split('—')[0] || edu}</div>
              <div style="color: #6b7280; font-size: 10pt;">${edu.split('—')[1] || ''}</div>
            </div>
          `).join('')}
        ` : ''}

        ${skills && skills.length > 0 ? `
          <div class="section-title">Skills</div>
          <div style="margin-top: 5pt;">
            ${skills.map(s => `<span class="skill-tag">${s}</span>`).join(' ')}
          </div>
        ` : ''}
      </body>
      </html>
    `;
    const blob = new Blob(['\ufeff' + wordContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name ? name.replace(/\s+/g, '_') : 'Parsed'}_Resume.doc`;
    a.click();
    return;
  }

  // CSS Styles for each template
  let templateCSS = "";
  let templateHTML = "";

  // Base Reset CSS
  const baseCSS = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #333; line-height: 1.5; padding: 40px; background: #fff; }
    a { color: inherit; text-decoration: none; }
    .header-section { margin-bottom: 25px; }
    .name { font-size: 28px; font-weight: 800; color: #111; margin-bottom: 5px; }
    .contact-info { display: flex; flex-wrap: wrap; gap: 15px; font-size: 13px; color: #666; margin-bottom: 20px; }
    .contact-item { display: flex; align-items: center; gap: 5px; }
    .section-title { font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 2px solid #eee; padding-bottom: 5px; margin-bottom: 12px; margin-top: 25px; }
    .summary-text { font-size: 13.5px; color: #444; line-height: 1.6; }
    .list-item { margin-bottom: 12px; font-size: 13px; color: #444; }
    .list-item-title { font-weight: 700; color: #222; }
    .skills-container { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .skill-tag { font-size: 12px; padding: 4px 10px; background: #f3f4f6; border-radius: 4px; color: #374151; font-weight: 500; }
    
    @media print {
      body { padding: 20px; }
      @page { size: A4; margin: 20mm; }
    }
  `;

  // Define Layouts & Styles
  switch (templateId) {
    case "cascade":
      templateCSS = `
        body { padding: 0; background: #f8fafc; font-family: 'Inter', sans-serif; color: #1e293b; }
        .resume-container { display: grid; grid-template-columns: 280px 1fr; min-height: 100vh; box-shadow: 0 0 20px rgba(0,0,0,0.05); }
        .sidebar { background: #2c3540; color: #f8fafc; padding: 40px 25px; }
        .main-content { background: #ffffff; padding: 40px 35px; }
        .name { color: #ffffff; font-size: 26px; font-weight: 800; text-transform: uppercase; margin-bottom: 2px; letter-spacing: -0.01em; }
        .title-badge { font-size: 13px; color: #94a3b8; font-weight: 600; text-transform: uppercase; margin-bottom: 30px; letter-spacing: 0.05em; }
        .section-title { font-size: 14px; font-weight: 700; color: #ffffff; text-transform: uppercase; border-bottom: 1.5px solid rgba(255,255,255,0.15); padding-bottom: 6px; margin-bottom: 15px; margin-top: 30px; letter-spacing: 0.08em; }
        .main-content .section-title { color: #1e293b; border-bottom: 2.5px solid #2c3540; }
        .contact-info { display: flex; flex-direction: column; gap: 12px; font-size: 12.5px; color: #cbd5e1; margin-bottom: 30px; }
        .contact-item { display: flex; flex-direction: column; gap: 2px; }
        .contact-label { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
        .contact-val { font-weight: 500; }
        .skill-list { display: flex; flex-direction: column; gap: 8px; }
        .skill-item { display: flex; justify-content: space-between; align-items: center; font-size: 12px; }
        .skill-dots { display: flex; gap: 4px; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,0.15); }
        .dot.filled { background: #38bdf8; }
        .summary-text { font-size: 13.5px; color: #475569; line-height: 1.65; margin-bottom: 20px; }
        .list-item { border-left: 2px solid #e2e8f0; padding-left: 15px; margin-left: 5px; margin-bottom: 20px; position: relative; }
        .list-item::before { content: ''; position: absolute; left: -5px; top: 5px; width: 8px; height: 8px; border-radius: 50%; background: #38bdf8; border: 2px solid #fff; }
        .list-item-title { font-size: 14px; font-weight: 700; color: #0f172a; }
        .list-item-date { font-size: 11px; font-weight: 600; color: #64748b; margin-bottom: 4px; }
        
        @media print {
          body { padding: 0; }
          .resume-container { min-height: 100vh; }
        }
      `;
      templateHTML = `
        <div class="resume-container">
          <div class="sidebar">
            <h1 class="name">${name || ''}</h1>
            <div class="title-badge">Sales Representative</div>
            
            <h2 class="section-title">Personal Info</h2>
            <div class="contact-info">
              ${phone ? `<div class="contact-item"><span class="contact-label">Phone</span><span class="contact-val">${phone}</span></div>` : ''}
              ${email ? `<div class="contact-item"><span class="contact-label">Email</span><span class="contact-val">${email}</span></div>` : ''}
              ${linkedin ? `<div class="contact-item"><span class="contact-label">LinkedIn</span><span class="contact-val">${linkedin.replace(/https?:\/\/(www\.)?/, '')}</span></div>` : ''}
              ${github ? `<div class="contact-item"><span class="contact-label">GitHub</span><span class="contact-val">${github.replace(/https?:\/\/(www\.)?/, '')}</span></div>` : ''}
            </div>
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title">Skills</h2>
              <div class="skill-list">
                ${skills.map((s, idx) => `
                  <div class="skill-item">
                    <span>${s}</span>
                    <div class="skill-dots">
                      <span class="dot filled"></span>
                      <span class="dot filled"></span>
                      <span class="dot filled"></span>
                      <span class="dot ${idx % 3 !== 0 ? 'filled' : ''}"></span>
                      <span class="dot ${idx % 2 === 0 ? 'filled' : ''}"></span>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <h2 class="section-title">Languages</h2>
            <div class="skill-list">
              <div class="skill-item"><span>English</span><div class="skill-dots"><span class="dot filled"></span><span class="dot filled"></span><span class="dot filled"></span><span class="dot filled"></span><span class="dot"></span></div></div>
              <div class="skill-item"><span>Spanish</span><div class="skill-dots"><span class="dot filled"></span><span class="dot filled"></span><span class="dot filled"></span><span class="dot"></span><span class="dot"></span></div></div>
            </div>
          </div>
          
          <div class="main-content">
            ${summary ? `
              <p class="summary-text">${summary}</p>
            ` : ''}
            
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Experience</h2>
              <div class="list-items">
                ${experience.map(exp => {
                  const parts = exp.split('—');
                  const title = parts[0] || exp;
                  const company = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-date">2022 - PRESENT</div>
                      <div class="list-item-title">${title}</div>
                      <div style="font-size:12.5px; color:#475569; margin-top:2px;">${company}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
            
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => {
                  const parts = edu.split('—');
                  const degree = parts[0] || edu;
                  const school = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-date">2018 - 2022</div>
                      <div class="list-item-title">${degree}</div>
                      <div style="font-size:12.5px; color:#475569; margin-top:2px;">${school}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case "cubic":
      templateCSS = `
        body { padding: 0; background: #f1f5f9; font-family: 'Inter', sans-serif; color: #1e293b; }
        .header-banner { background: #1e293b; color: #ffffff; padding: 35px 40px; }
        .name { font-size: 32px; font-weight: 800; text-transform: uppercase; color: #ffffff; margin-bottom: 4px; }
        .title-badge { font-size: 14px; color: #94a3b8; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; }
        .columns-wrapper { display: grid; grid-template-columns: 1fr 280px; background: #ffffff; min-height: calc(100vh - 120px); }
        .main-content { padding: 40px; }
        .sidebar { background: #f8fafc; border-left: 1px solid #e2e8f0; padding: 40px 25px; }
        .section-title { font-size: 14px; font-weight: 700; color: #1e293b; text-transform: uppercase; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 15px; margin-top: 25px; letter-spacing: 0.05em; }
        .sidebar .section-title { border-bottom-color: #1e293b; }
        .contact-info { display: flex; flex-direction: column; gap: 12px; font-size: 12.5px; color: #475569; }
        .contact-item { display: flex; flex-direction: column; gap: 2px; }
        .contact-label { font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; }
        .contact-val { font-weight: 600; color: #0f172a; }
        .skill-list { display: flex; flex-direction: column; gap: 10px; }
        .skill-item { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 500; }
        .skill-dots { display: flex; gap: 4px; }
        .dot { width: 7px; height: 7px; border-radius: 50%; background: #e2e8f0; }
        .dot.filled { background: #1e293b; }
        .summary-text { font-size: 14px; color: #475569; line-height: 1.65; margin-bottom: 30px; }
        .list-item { margin-bottom: 20px; }
        .list-item-title { font-size: 14px; font-weight: 700; color: #0f172a; }
        .list-item-meta { font-size: 12px; color: #64748b; font-weight: 500; margin-top: 2px; }
      `;
      templateHTML = `
        <div class="header-banner">
          <h1 class="name">${name || ''}</h1>
          <div class="title-badge">Sales Representative</div>
        </div>
        <div class="columns-wrapper">
          <div class="main-content">
            ${summary ? `
              <p class="summary-text">${summary}</p>
            ` : ''}
            
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Experience</h2>
              <div class="list-items">
                ${experience.map(exp => {
                  const parts = exp.split('—');
                  const title = parts[0] || exp;
                  const company = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-title">${title}</div>
                      <div class="list-item-meta">${company} | 2022 - Present</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
            
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => {
                  const parts = edu.split('—');
                  const degree = parts[0] || edu;
                  const school = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-title">${degree}</div>
                      <div class="list-item-meta">${school} | 2018 - 2022</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
          
          <div class="sidebar">
            <h2 class="section-title">Personal Info</h2>
            <div class="contact-info" style="margin-bottom: 30px;">
              ${phone ? `<div class="contact-item"><span class="contact-label">Phone</span><span class="contact-val">${phone}</span></div>` : ''}
              ${email ? `<div class="contact-item"><span class="contact-label">Email</span><span class="contact-val">${email}</span></div>` : ''}
              ${linkedin ? `<div class="contact-item"><span class="contact-label">LinkedIn</span><span class="contact-val">${linkedin.replace(/https?:\/\/(www\.)?/, '')}</span></div>` : ''}
              ${github ? `<div class="contact-item"><span class="contact-label">GitHub</span><span class="contact-val">${github.replace(/https?:\/\/(www\.)?/, '')}</span></div>` : ''}
            </div>
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title">Skills</h2>
              <div class="skill-list">
                ${skills.map((s, idx) => `
                  <div class="skill-item">
                    <span>${s}</span>
                    <div class="skill-dots">
                      <span class="dot filled"></span>
                      <span class="dot filled"></span>
                      <span class="dot filled"></span>
                      <span class="dot ${idx % 3 !== 0 ? 'filled' : ''}"></span>
                      <span class="dot ${idx % 2 === 0 ? 'filled' : ''}"></span>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case "diamond":
      templateCSS = `
        body { padding: 0; background: #ffffff; font-family: 'Inter', sans-serif; color: #1e293b; }
        .header-banner { background: #1e3a8a; color: #ffffff; padding: 40px; text-align: center; }
        .name { font-size: 34px; font-weight: 900; text-transform: uppercase; color: #ffffff; letter-spacing: 0.05em; margin-bottom: 6px; }
        .title-badge { font-size: 14px; color: #93c5fd; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 20px; }
        .contact-info { display: flex; justify-content: center; gap: 20px; font-size: 12.5px; flex-wrap: wrap; }
        .contact-item { display: flex; align-items: center; gap: 5px; color: #bfdbfe; }
        .main-container { padding: 40px 50px; max-width: 900px; margin: 0 auto; }
        .section-title { font-size: 15px; font-weight: 800; color: #1e3a8a; text-transform: uppercase; border-bottom: 2px solid #dbeafe; padding-bottom: 6px; margin-top: 30px; margin-bottom: 18px; letter-spacing: 0.05em; display: flex; align-items: center; gap: 8px; }
        .section-title::before { content: "◆"; color: #2563eb; font-size: 14px; }
        .summary-text { font-size: 13.5px; color: #475569; line-height: 1.7; margin-bottom: 25px; }
        .list-item { margin-bottom: 20px; }
        .list-item-title { font-size: 14px; font-weight: 700; color: #0f172a; display: flex; justify-content: space-between; align-items: center; }
        .list-item-sub { font-size: 12.5px; color: #475569; font-weight: 500; margin-top: 2px; }
        .skill-tag { background: #eff6ff; color: #1e3a8a; border: 1px solid #bfdbfe; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 9999px; }
      `;
      templateHTML = `
        <div class="header-banner">
          <h1 class="name">${name || ''}</h1>
          <div class="title-badge">Sales Representative</div>
          <div class="contact-info">
            ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
            ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
            ${linkedin ? `<div class="contact-item">🔗 ${linkedin.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
            ${github ? `<div class="contact-item">💻 ${github.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
          </div>
        </div>
        <div class="main-container">
          ${summary ? `
            <p class="summary-text">${summary}</p>
          ` : ''}
          
          ${experience && experience.length > 0 ? `
            <h2 class="section-title">Experience</h2>
            <div class="list-items">
              ${experience.map(exp => {
                const parts = exp.split('—');
                const title = parts[0] || exp;
                const company = parts[1] || '';
                return `
                  <div class="list-item">
                    <div class="list-item-title">
                      <span>${title}</span>
                      <span style="font-size:11px; color:#64748b; font-weight:600;">2022 - PRESENT</span>
                    </div>
                    <div class="list-item-sub">${company}</div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          
          ${education && education.length > 0 ? `
            <h2 class="section-title">Education</h2>
            <div class="list-items">
              ${education.map(edu => {
                const parts = edu.split('—');
                const degree = parts[0] || edu;
                const school = parts[1] || '';
                return `
                  <div class="list-item">
                    <div class="list-item-title">
                      <span>${degree}</span>
                      <span style="font-size:11px; color:#64748b; font-weight:600;">2018 - 2022</span>
                    </div>
                    <div class="list-item-sub">${school}</div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          
          ${skills && skills.length > 0 ? `
            <h2 class="section-title">Skills</h2>
            <div class="skills-container" style="display:flex; flex-wrap:wrap; gap:8px;">
              ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
      break;

    case "iconic":
      templateCSS = `
        body { padding: 40px; background: #ffffff; font-family: 'Inter', sans-serif; color: #1f2937; }
        .name { font-size: 32px; font-weight: 800; color: #111827; }
        .title-badge { font-size: 14px; color: #4b5563; font-weight: 600; text-transform: uppercase; margin-bottom: 15px; }
        .contact-info { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 13px; color: #4b5563; margin-bottom: 25px; border-bottom: 1.5px solid #e5e7eb; padding-bottom: 15px; }
        .section-title { font-size: 15px; font-weight: 700; color: #111827; text-transform: uppercase; border-bottom: 2px solid #e5e7eb; padding-bottom: 6px; margin-top: 25px; margin-bottom: 15px; display: flex; align-items: center; gap: 8px; }
        .section-title::before { content: "★"; color: #4f46e5; }
        .summary-text { font-size: 13.5px; color: #4b5563; line-height: 1.65; margin-bottom: 20px; }
        .list-item { margin-bottom: 20px; }
        .list-item-title { font-size: 14.5px; font-weight: 700; color: #111827; display: flex; justify-content: space-between; }
        .list-item-meta { font-size: 12.5px; color: #4b5563; font-weight: 500; margin-top: 3px; }
        .skill-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .skill-item { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; background: #f9fafb; padding: 8px 12px; border-radius: 6px; border: 1px solid #f3f4f6; }
        .skill-rating-boxes { display: flex; gap: 4px; }
        .rating-box { width: 12px; height: 6px; background: #e5e7eb; border-radius: 1px; }
        .rating-box.filled { background: #4f46e5; }
      `;
      templateHTML = `
        <div class="header-section">
          <h1 class="name">${name || ''}</h1>
          <div class="title-badge">Sales Representative</div>
          <div class="contact-info">
            ${phone ? `<div>📞 ${phone}</div>` : ''}
            ${email ? `<div>📧 ${email}</div>` : ''}
            ${linkedin ? `<div>🔗 ${linkedin.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
            ${github ? `<div>💻 ${github.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
          </div>
        </div>
        ${summary ? `
          <p class="summary-text">${summary}</p>
        ` : ''}
        
        ${experience && experience.length > 0 ? `
          <h2 class="section-title">Experience</h2>
          <div class="list-items">
            ${experience.map(exp => {
              const parts = exp.split('—');
              const title = parts[0] || exp;
              const company = parts[1] || '';
              return `
                <div class="list-item">
                  <div class="list-item-title">
                    <span>${title}</span>
                    <span style="font-size:11.5px; color:#6b7280;">2022 - PRESENT</span>
                  </div>
                  <div class="list-item-meta">${company}</div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
        
        ${education && education.length > 0 ? `
          <h2 class="section-title">Education</h2>
          <div class="list-items">
            ${education.map(edu => {
              const parts = edu.split('—');
              const degree = parts[0] || edu;
              const school = parts[1] || '';
              return `
                <div class="list-item">
                  <div class="list-item-title">
                    <span>${degree}</span>
                    <span style="font-size:11.5px; color:#6b7280;">2018 - 2022</span>
                  </div>
                  <div class="list-item-meta">${school}</div>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
        
        ${skills && skills.length > 0 ? `
          <h2 class="section-title">Skills</h2>
          <div class="skill-list">
            ${skills.map((s, idx) => `
              <div class="skill-item">
                <span>${s}</span>
                <div class="skill-rating-boxes">
                  <span class="rating-box filled"></span>
                  <span class="rating-box filled"></span>
                  <span class="rating-box filled"></span>
                  <span class="rating-box ${idx % 3 !== 0 ? 'filled' : ''}"></span>
                  <span class="rating-box ${idx % 2 === 0 ? 'filled' : ''}"></span>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;
      break;

    case "influx":
      templateCSS = `
        body { padding: 0; background: #ffffff; font-family: 'Inter', sans-serif; color: #374151; }
        .header-banner { background: #374151; color: #ffffff; padding: 30px 40px; display: flex; justify-content: space-between; align-items: center; }
        .name { color: #ffffff; font-size: 28px; font-weight: 700; margin-bottom: 2px; }
        .title-badge { font-size: 13px; color: #9ca3af; font-weight: 500; text-transform: uppercase; }
        .contact-info-inline { display: flex; flex-direction: column; gap: 6px; font-size: 12px; text-align: right; color: #cbd5e1; }
        .main-container { padding: 40px 50px; }
        .section-title { font-size: 14px; font-weight: 700; color: #111827; text-transform: uppercase; border-bottom: 2px solid #f3f4f6; padding-bottom: 6px; margin-top: 25px; margin-bottom: 15px; }
        .summary-text { font-size: 13.5px; color: #4b5563; line-height: 1.65; margin-bottom: 25px; }
        .list-item { display: grid; grid-template-columns: 120px 1fr; margin-bottom: 20px; }
        .list-item-date { font-size: 12px; font-weight: 600; color: #6b7280; padding-top: 2px; }
        .list-item-title { font-size: 14px; font-weight: 700; color: #111827; }
        .list-item-company { font-size: 12.5px; color: #4b5563; margin-top: 2px; }
        .skill-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; }
        .skill-item { display: flex; flex-direction: column; gap: 4px; font-size: 12.5px; }
        .skill-bar { height: 6px; background: #e5e7eb; border-radius: 3px; overflow: hidden; width: 100%; }
        .skill-bar-fill { height: 100%; background: #374151; border-radius: 3px; }
      `;
      templateHTML = `
        <div class="header-banner">
          <div>
            <h1 class="name">${name || ''}</h1>
            <div class="title-badge">Sales Representative</div>
          </div>
          <div class="contact-info-inline">
            ${phone ? `<div>📞 ${phone}</div>` : ''}
            ${email ? `<div>📧 ${email}</div>` : ''}
            ${linkedin ? `<div>🔗 ${linkedin.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
            ${github ? `<div>💻 ${github.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
          </div>
        </div>
        <div class="main-container">
          ${summary ? `
            <p class="summary-text">${summary}</p>
          ` : ''}
          
          ${experience && experience.length > 0 ? `
            <h2 class="section-title">Experience</h2>
            <div class="list-items">
              ${experience.map(exp => {
                const parts = exp.split('—');
                const title = parts[0] || exp;
                const company = parts[1] || '';
                return `
                  <div class="list-item">
                    <div class="list-item-date">2022 - PRESENT</div>
                    <div>
                      <div class="list-item-title">${title}</div>
                      <div class="list-item-company">${company}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          
          ${education && education.length > 0 ? `
            <h2 class="section-title">Education</h2>
            <div class="list-items">
              ${education.map(edu => {
                const parts = edu.split('—');
                const degree = parts[0] || edu;
                const school = parts[1] || '';
                return `
                  <div class="list-item">
                    <div class="list-item-date">2018 - 2022</div>
                    <div>
                      <div class="list-item-title">${degree}</div>
                      <div class="list-item-company">${school}</div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          
          ${skills && skills.length > 0 ? `
            <h2 class="section-title">Skills</h2>
            <div class="skill-list">
              ${skills.map((s, idx) => `
                <div class="skill-item">
                  <div style="display:flex; justify-content:space-between;">
                    <span>${s}</span>
                    <span style="font-size:10px; color:#9ca3af;">${idx % 2 === 0 ? 'Advanced' : 'Expert'}</span>
                  </div>
                  <div class="skill-bar">
                    <div class="skill-bar-fill" style="width: ${idx % 3 === 0 ? '70%' : idx % 2 === 0 ? '80%' : '90%'}"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
      break;

    case "initials":
      templateCSS = `
        body { padding: 40px; background: #ffffff; font-family: 'Inter', sans-serif; color: #374151; }
        .header-section { display: flex; align-items: center; gap: 20px; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 25px; }
        .monogram-circle { width: 65px; height: 65px; background: #0f766e; color: #ffffff; font-size: 28px; font-weight: 800; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-transform: uppercase; box-shadow: 0 4px 10px rgba(15,118,110,0.25); }
        .name { font-size: 28px; font-weight: 800; color: #0f766e; }
        .title-badge { font-size: 13px; color: #6b7280; font-weight: 600; text-transform: uppercase; }
        .grid-container { display: grid; grid-template-columns: 240px 1fr; gap: 35px; }
        .sidebar { background: #f8fafc; border-radius: 8px; padding: 20px 18px; border: 1px solid #e2e8f0; }
        .section-title { font-size: 13.5px; font-weight: 700; color: #0f766e; text-transform: uppercase; border-bottom: 1.5px solid #0f766e; padding-bottom: 5px; margin-top: 20px; margin-bottom: 12px; }
        .contact-info { display: flex; flex-direction: column; gap: 10px; font-size: 12px; }
        .contact-item { font-weight: 500; color: #4b5563; }
        .skill-tag { background: #f0fdfa; color: #0f766e; border: 1px solid #99f6e4; font-size: 11.5px; font-weight: 600; padding: 4px 10px; border-radius: 6px; }
        .summary-text { font-size: 13.5px; color: #4b5563; line-height: 1.65; margin-bottom: 20px; }
        .list-item { margin-bottom: 18px; }
        .list-item-title { font-size: 14px; font-weight: 700; color: #0f172a; }
        .list-item-meta { font-size: 12px; color: #6b7280; margin-top: 2px; }
      `;
      templateHTML = `
        <div class="header-section">
          <div class="monogram-circle">${name ? name.split(' ').map(n => n[0]).join('').substring(0, 2) : 'JM'}</div>
          <div>
            <h1 class="name">${name || ''}</h1>
            <div class="title-badge">Sales Representative</div>
          </div>
        </div>
        <div class="grid-container">
          <div class="sidebar">
            <h2 class="section-title" style="margin-top:0;">Contact</h2>
            <div class="contact-info">
              ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
              ${email ? `<div class="contact-item" style="word-break:break-all;">📧 ${email}</div>` : ''}
              ${linkedin ? `<div class="contact-item" style="word-break:break-all;">🔗 ${linkedin.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
              ${github ? `<div class="contact-item" style="word-break:break-all;">💻 ${github.replace(/https?:\/\/(www\.)?/, '')}</div>` : ''}
            </div>
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title">Core Skills</h2>
              <div class="skills-container" style="display:flex; flex-wrap:wrap; gap:6px;">
                ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div>
            ${summary ? `
              <h2 class="section-title" style="margin-top:0;">Profile</h2>
              <p class="summary-text">${summary}</p>
            ` : ''}
            
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Experience</h2>
              <div class="list-items">
                ${experience.map(exp => {
                  const parts = exp.split('—');
                  const title = parts[0] || exp;
                  const company = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-title">${title}</div>
                      <div class="list-item-meta">${company} | 2022 - Present</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
            
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => {
                  const parts = edu.split('—');
                  const degree = parts[0] || edu;
                  const school = parts[1] || '';
                  return `
                    <div class="list-item">
                      <div class="list-item-title">${degree}</div>
                      <div class="list-item-meta">${school} | 2018 - 2022</div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case "bold_header_amber":
      templateCSS = `
        body { padding-top: 0; padding-left: 0; padding-right: 0; }
        .top-banner { background: #f59e0b; padding: 40px; color: white; margin-bottom: 25px; }
        .top-banner .name { color: white; font-size: 32px; }
        .top-banner .contact-info { color: rgba(255,255,255,0.9); margin-bottom: 0; }
        .main-body { padding: 0 40px 40px; }
        .section-title { color: #d97706; border-bottom: 2px solid #fef3c7; }
        .skill-tag { background: #fef3c7; color: #b45309; }
      `;
      templateHTML = `
        <div class="top-banner">
          <h1 class="name">${name || ''}</h1>
          <div class="contact-info">
            ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
            ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
            ${linkedin ? `<div class="contact-item">🔗 ${linkedin}</div>` : ''}
            ${github ? `<div class="contact-item">💻 ${github}</div>` : ''}
          </div>
        </div>
        <div class="main-body">
          ${summary ? `
            <h2 class="section-title">Professional Summary</h2>
            <p class="summary-text">${summary}</p>
          ` : ''}
          ${experience && experience.length > 0 ? `
            <h2 class="section-title">Work Experience</h2>
            <div class="list-items">
              ${experience.map(exp => `<div class="list-item"><div class="list-item-title">${exp}</div></div>`).join('')}
            </div>
          ` : ''}
          ${education && education.length > 0 ? `
            <h2 class="section-title">Education</h2>
            <div class="list-items">
              ${education.map(edu => `<div class="list-item"><div class="list-item-title">${edu}</div></div>`).join('')}
            </div>
          ` : ''}
          ${skills && skills.length > 0 ? `
            <h2 class="section-title">Skills & Expertise</h2>
            <div class="skills-container">
              ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
      break;

    case "compact_royal":
      templateCSS = `
        body { padding: 25px; font-size: 12.5px; }
        .name { color: #1e40af; font-size: 24px; }
        .section-title { color: #1d4ed8; border-bottom: 1.5px solid #1d4ed8; margin-top: 15px; margin-bottom: 8px; font-size: 13.5px; }
        .list-item { margin-bottom: 6px; }
        .skill-tag { background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe; font-size: 11px; padding: 2px 8px; }
      `;
      break;

    case "academic_serif":
      templateCSS = `
        body { font-family: "Times New Roman", Times, Georgia, serif; font-size: 14.5px; color: #000; line-height: 1.6; text-align: justify; }
        .name { font-family: "Times New Roman", Times, Georgia, serif; font-size: 26px; text-align: center; text-transform: uppercase; font-weight: normal; margin-bottom: 2px; }
        .contact-info { justify-content: center; border-bottom: 1px solid #000; padding-bottom: 8px; font-size: 12px; margin-bottom: 20px; }
        .section-title { font-family: "Times New Roman", Times, Georgia, serif; font-size: 15px; border-bottom: 1px solid #000; font-weight: bold; text-align: left; text-transform: capitalize; margin-top: 22px; }
        .skill-tag { background: none; border: none; padding: 0; color: #000; font-size: 14.5px; font-weight: normal; }
        .skill-tag::after { content: ", "; }
        .skill-tag:last-child::after { content: ""; }
      `;
      break;

    case "startup_purple":
      templateCSS = `
        .resume-container { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }
        .main-content { padding: 10px 0; }
        .sidebar { background: #faf5ff; padding: 25px; border-left: 2px solid #e9d5ff; border-radius: 8px; }
        .name { color: #6b21a8; }
        .section-title { color: #7e22ce; border-bottom: 1.5px solid #d8b4fe; }
        .skill-tag { background: #f3e8ff; color: #6b21a8; border-radius: 6px; }
      `;
      templateHTML = `
        <div class="header-section">
          <h1 class="name">${name || ''}</h1>
          <div class="contact-info">
            ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
            ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
            ${linkedin ? `<div class="contact-item">🔗 ${linkedin}</div>` : ''}
            ${github ? `<div class="contact-item">💻 ${github}</div>` : ''}
          </div>
        </div>
        <div class="resume-container">
          <div class="main-content">
            ${summary ? `
              <h2 class="section-title">Summary</h2>
              <p class="summary-text">${summary}</p>
            ` : ''}
            
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Professional Experience</h2>
              <div class="list-items">
                ${experience.map(exp => `<div class="list-item"><div class="list-item-title">${exp}</div></div>`).join('')}
              </div>
            ` : ''}
          </div>
          <div class="sidebar">
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => `<div class="list-item"><div class="list-item-title">${edu}</div></div>`).join('')}
              </div>
            ` : ''}
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title" style="margin-top: 25px;">Core Skills</h2>
              <div class="skills-container">
                ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case "elegant_charcoal":
      templateCSS = `
        body { color: #1f2937; }
        .name { text-align: center; color: #111827; border-bottom: 1.5px solid #d1d5db; padding-bottom: 10px; letter-spacing: 0.05em; text-transform: uppercase; }
        .contact-info { justify-content: center; margin-top: 8px; margin-bottom: 25px; }
        .section-title { text-align: center; border-bottom: none; color: #111827; position: relative; }
        .section-title::after { content: ''; display: block; width: 60px; height: 1.5px; background: #4b5563; margin: 6px auto 0; }
        .skill-tag { background: #f3f4f6; border-radius: 9999px; }
      `;
      break;

    case "crimson_border":
      templateCSS = `
        body { border-left: 6px solid #b91c1c; padding-left: 30px; }
        .name { color: #b91c1c; }
        .section-title { color: #991b1b; border-bottom: 1.5px solid #fecaca; }
        .skill-tag { background: #fef2f2; color: #991b1b; border: 1px solid #fca5a5; }
      `;
      break;

    case "vibrant_cyan":
      templateCSS = `
        body { color: #27272a; }
        .name { color: #0891b2; font-family: system-ui; }
        .section-title { color: #0e7490; border-bottom: 2px solid #cffafe; }
        .skill-tag { background: #ecfeff; color: #0891b2; border: 1.5px solid #a5f3fc; border-radius: 6px; }
      `;
      break;

    case "retro_typewriter":
      templateCSS = `
        body { font-family: "Courier New", Courier, monospace; color: #111; }
        .name { font-family: "Courier New", Courier, monospace; font-size: 26px; border: 2px solid #111; padding: 10px; display: inline-block; }
        .section-title { font-family: "Courier New", Courier, monospace; border-bottom: 2px solid #111; color: #111; font-weight: bold; }
        .skill-tag { font-family: "Courier New", Courier, monospace; background: none; border: 1px dashed #111; border-radius: 0; }
      `;
      break;

    case "forest_green":
      templateCSS = `
        .resume-container { display: grid; grid-template-columns: 1fr 2.2fr; gap: 30px; }
        .sidebar { background: #064e3b; color: white; padding: 25px; border-radius: 8px; min-height: 100vh; }
        .sidebar .name { color: white; border-bottom: 1.5px solid rgba(255,255,255,0.2); padding-bottom: 8px; }
        .sidebar .contact-info { color: rgba(255,255,255,0.8); }
        .sidebar .section-title { color: white; border-bottom: 1.5px solid rgba(255,255,255,0.3); }
        .sidebar .skill-tag { background: rgba(255,255,255,0.15); color: white; border-radius: 4px; }
        .main-content { padding: 10px 0; }
        .main-content .section-title { color: #065f46; border-bottom: 2px solid #d1fae5; }
      `;
      templateHTML = `
        <div class="resume-container">
          <div class="sidebar">
            <h1 class="name">${name || ''}</h1>
            <div class="contact-info" style="flex-direction: column; gap: 10px; margin-top: 15px; font-size: 12px;">
              ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
              ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
              ${linkedin ? `<div class="contact-item">🔗 ${linkedin.replace(/https?:\/\//, '')}</div>` : ''}
              ${github ? `<div class="contact-item">💻 ${github.replace(/https?:\/\//, '')}</div>` : ''}
            </div>
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title" style="margin-top: 25px;">Core Skills</h2>
              <div class="skills-container">
                ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div class="main-content">
            ${summary ? `
              <h2 class="section-title">Summary</h2>
              <p class="summary-text">${summary}</p>
            ` : ''}
            
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Experience</h2>
              <div class="list-items">
                ${experience.map(exp => `<div class="list-item"><div class="list-item-title">${exp}</div></div>`).join('')}
              </div>
            ` : ''}
            
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => `<div class="list-item"><div class="list-item-title">${edu}</div></div>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    case "rose_minimal":
      templateCSS = `
        .name { color: #db2777; font-size: 26px; font-weight: 300; }
        .section-title { color: #be185d; border-bottom: 1.5px solid #fbcfe8; }
        .skill-tag { background: #fdf2f8; color: #be185d; border-radius: 9999px; }
      `;
      break;

    case "corporate_slate":
      templateCSS = `
        .name { color: #1e3a8a; border-left: 4px solid #1e3a8a; padding-left: 10px; }
        .section-title { color: #1e3a8a; border-bottom: 2px solid #bfdbfe; }
        .skill-tag { background: #eff6ff; color: #1e3a8a; }
      `;
      break;

    case "indigo_badge":
      templateCSS = `
        .name { color: #4338ca; }
        .section-title { color: #4f46e5; border-bottom: 2px solid #e0e7ff; }
        .skill-tag { background: #e0e7ff; color: #4338ca; border-radius: 12px; border: 1px solid #c7d2fe; }
      `;
      break;

    case "deep_teal":
      templateCSS = `
        .name { color: #0f766e; }
        .section-title { color: #0d9488; border-bottom: 1.5px solid #99f6e4; }
        .skill-tag { background: #f0fdfa; color: #0f766e; border: 1px dashed #2dd4bf; }
      `;
      break;

    case "compact_grid":
      templateCSS = `
        .grid-blocks { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .name { text-align: center; }
        .contact-info { justify-content: center; }
        .section-title { color: #374151; border-bottom: 1.5px solid #d1d5db; }
      `;
      templateHTML = `
        <div class="header-section">
          <h1 class="name">${name || ''}</h1>
          <div class="contact-info">
            ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
            ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
            ${linkedin ? `<div class="contact-item">🔗 ${linkedin}</div>` : ''}
            ${github ? `<div class="contact-item">💻 ${github}</div>` : ''}
          </div>
        </div>
        ${summary ? `
          <h2 class="section-title">Summary</h2>
          <p class="summary-text" style="margin-bottom: 20px;">${summary}</p>
        ` : ''}
        <div class="grid-blocks">
          <div>
            ${experience && experience.length > 0 ? `
              <h2 class="section-title">Experience</h2>
              <div class="list-items">
                ${experience.map(exp => `<div class="list-item"><div class="list-item-title">${exp}</div></div>`).join('')}
              </div>
            ` : ''}
          </div>
          <div>
            ${education && education.length > 0 ? `
              <h2 class="section-title">Education</h2>
              <div class="list-items">
                ${education.map(edu => `<div class="list-item"><div class="list-item-title">${edu}</div></div>`).join('')}
              </div>
            ` : ''}
            
            ${skills && skills.length > 0 ? `
              <h2 class="section-title">Skills</h2>
              <div class="skills-container">
                ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;
      break;

    default:
      break;
  }

  // Fallback layout if specific template doesn't redefine HTML
  if (!templateHTML) {
    templateHTML = `
      <div class="header-section">
        <h1 class="name">${name || ''}</h1>
        <div class="contact-info">
          ${email ? `<div class="contact-item">📧 ${email}</div>` : ''}
          ${phone ? `<div class="contact-item">📞 ${phone}</div>` : ''}
          ${linkedin ? `<div class="contact-item">🔗 ${linkedin}</div>` : ''}
          ${github ? `<div class="contact-item">💻 ${github}</div>` : ''}
        </div>
      </div>
      
      ${summary ? `
        <h2 class="section-title">Professional Summary</h2>
        <p class="summary-text">${summary}</p>
      ` : ''}
      
      ${experience && experience.length > 0 ? `
        <h2 class="section-title">Work Experience</h2>
        <div class="list-items">
          ${experience.map(exp => `
            <div class="list-item">
              <div class="list-item-title">${exp}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${education && education.length > 0 ? `
        <h2 class="section-title">Education</h2>
        <div class="list-items">
          ${education.map(edu => `
            <div class="list-item">
              <div class="list-item-title">${edu}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
      
      ${skills && skills.length > 0 ? `
        <h2 class="section-title">Skills & Core Competencies</h2>
        <div class="skills-container">
          ${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
        </div>
      ` : ''}
    `;
  }

  // Create document in new print window
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Resume_${name ? name.replace(/\s+/g, '_') : 'Parsed'}</title>
        <style>
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-sizing: border-box;
          }
          ${baseCSS}
          ${templateCSS}
        </style>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
      </head>
      <body>
        <div id="resume-print-node">
          ${templateHTML}
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() {
              if (window.html2pdf) {
                const element = document.getElementById('resume-print-node');
                const opt = {
                  margin:       0,
                  filename:     'Resume_${name ? name.replace(/\s+/g, '_') : 'Parsed'}.pdf',
                  image:        { type: 'jpeg', quality: 0.98 },
                  html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
                  jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
                };
                html2pdf().from(element).set(opt).save().then(function() {
                  setTimeout(function() { window.close(); }, 800);
                }).catch(function(err) {
                  console.error(err);
                  window.print();
                  window.close();
                });
              } else {
                window.print();
                window.close();
              }
            }, 350);
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
}
