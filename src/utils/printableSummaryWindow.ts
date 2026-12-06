import { siteContent } from '../content/siteContent';
import { resolveTrainingModuleStatus } from './trainingStatus';

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeExternalUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  return '#';
}

function resolveProfilePhotoUrl(rawUrl: string | null): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  if (typeof window !== 'undefined') {
    try {
      const resolved = new URL(trimmed, window.location.href);
      if (resolved.protocol === 'https:' || resolved.protocol === 'http:') {
        return resolved.href;
      }
    } catch {
      return null;
    }
  }
  return null;
}

export function buildPrintableProfileSummaryHtml(): string {
  const {
    personal,
    about,
    profileSummary,
    projects,
    skills,
    experience,
    trainingProgram,
    education,
  } = siteContent;

  const featuredProjects = projects.filter((project) => project.featured);
  const photoUrl = resolveProfilePhotoUrl(personal.profileImageUrl);

  const safeFullName = escapeHtml(personal.fullName);
  const safeHeadline = escapeHtml(profileSummary.roleSubtitle);
  const safeLocation = escapeHtml(`${personal.location} · ${personal.availability}`);
  const safeEmail = escapeHtml(personal.email);
  const safeLinkedinUrl = escapeHtml(sanitizeExternalUrl(personal.linkedinUrl));
  const safeLinkedinLabel = escapeHtml(personal.linkedinUrl.replace(/^https?:\/\/(www\.)?/, ''));
  const safeGithubUrl = escapeHtml(sanitizeExternalUrl(personal.githubUrl));
  const safeGithubLabel = escapeHtml(personal.githubUrl.replace(/^https?:\/\//, ''));
  const safePortfolioUrl = escapeHtml(sanitizeExternalUrl(personal.existingPortfolioUrl));
  const safePortfolioLabel = escapeHtml(personal.existingPortfolioUrl.replace(/^https?:\/\//, ''));

  const safeSummary = escapeHtml(profileSummary.summary);
  const safeObjective = escapeHtml(about.careerObjective);

  const whatIDoHtml = profileSummary.whatIDo
    .map(
      (item) => `
        <li class="what-item">
          <span class="what-text"><span class="dot" aria-hidden="true"></span>${escapeHtml(item.statement)}</span>
          <span class="stage-tag">${escapeHtml(item.stage)}</span>
        </li>`
    )
    .join('');

  const projectsHtml = featuredProjects
    .map((project) => {
      const contextHtml = project.contextNote
        ? `<p class="project-context">${escapeHtml(project.contextNote)}</p>`
        : '';

      const rdrsVerificationHtml =
        project.id === 'rdrs'
          ? `<p class="project-note"><strong>Verification context:</strong> Controlled simulation recorded a 90/100 threat score across 15 test files; automated suite recorded 60 passed, 1 skipped tests (not production ransomware incidents).</p>`
          : '';

      const scenariosHtml =
        project.caseStudy.scenarios && project.caseStudy.scenarios.length > 0
          ? `<p class="project-note"><strong>Planned assessment scenarios (not yet executed):</strong> ${escapeHtml(
              project.caseStudy.scenarios.map((s) => s.title).join(', ')
            )}.</p>`
          : '';

      return `
        <article class="project-card">
          <div class="project-head">
            <h3>${escapeHtml(project.title)}</h3>
            <span class="status-badge">${escapeHtml(project.statusLabel)}</span>
          </div>
          ${contextHtml}
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <p class="project-stack"><strong>Stack:</strong> ${escapeHtml(project.technologies.join(' · '))}</p>
          ${rdrsVerificationHtml}
          ${scenariosHtml}
        </article>`;
    })
    .join('');

  const skillsHtml = skills
    .map((category) => {
      const title =
        category.title === 'Web & Development'
          ? 'Web Development'
          : category.title;
      const itemsHtml = category.items
        .map((skill) => `<li>${escapeHtml(skill.name)}</li>`)
        .join('');

      return `
        <div class="skill-box">
          <h3>${escapeHtml(title)}</h3>
          <ul>${itemsHtml}</ul>
        </div>`;
    })
    .join('');

  const trainingModulesHtml = trainingProgram.modules
    .map((mod) => {
      const resolved = resolveTrainingModuleStatus(mod);
      const dateSuffix = resolved.dateMeta
        ? ` (${escapeHtml(resolved.dateMeta)})`
        : '';
      return `<li><strong>${escapeHtml(mod.subject)}:</strong> ${escapeHtml(
        resolved.statusLabel
      )}${dateSuffix}</li>`;
    })
    .join('');

  const experienceHtml = experience
    .map(
      (exp) => `
        <div class="timeline-item">
          <div class="timeline-row">
            <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</strong>
            <span class="mono-meta">${escapeHtml(exp.periodDisplay)} (${escapeHtml(exp.statusLabel)})</span>
          </div>
          <p class="muted-line">${escapeHtml(exp.officialDates)}</p>
          ${
            exp.id === 'webasha-training'
              ? `<ul class="training-modules-list">${trainingModulesHtml}</ul>`
              : ''
          }
        </div>`
    )
    .join('');

  const educationHtml = education
    .map(
      (edu) => `
        <div class="timeline-item">
          <strong>${escapeHtml(edu.degree)}</strong>
          <p class="edu-college">${escapeHtml(edu.college)}</p>
          <p class="mono-meta">${escapeHtml(edu.university)} · ${escapeHtml(edu.graduationDate)}</p>
        </div>`
    )
    .join('');

  const photoHtml = photoUrl
    ? `<div class="photo-frame"><img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(
        personal.profileImageAlt
      )}" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'" /></div>`
    : '';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Profile Summary — ${safeFullName}</title>
    <style>
      @page {
        size: A4 portrait;
        margin: 12mm 14mm 14mm 14mm;
        @bottom-right {
          content: "Page " counter(page) " of " counter(pages);
          font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
          font-size: 8pt;
          color: #475569;
        }
      }

      * {
        box-sizing: border-box;
      }

      html,
      body {
        margin: 0;
        padding: 0;
        background: #f1f5f9;
        color: #0f172a;
        font-family: "Segoe UI", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        line-height: 1.42;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      .print-toolbar {
        position: sticky;
        top: 0;
        z-index: 20;
        background: #0f172a;
        color: #f8fafc;
        border-bottom: 2px solid #0284c7;
        padding: 12px 20px;
      }

      .toolbar-inner {
        max-width: 210mm;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .toolbar-text {
        font-size: 13px;
        color: #cbd5e1;
      }

      .toolbar-text strong {
        color: #ffffff;
      }

      .toolbar-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }

      .btn-print {
        appearance: none;
        border: 1px solid #0284c7;
        background: #0284c7;
        color: #ffffff;
        font-size: 13px;
        font-weight: 600;
        padding: 8px 16px;
        border-radius: 7px;
        cursor: pointer;
      }

      .btn-print:hover {
        background: #0369a1;
      }

      .btn-close {
        appearance: none;
        border: 1px solid #475569;
        background: #1e293b;
        color: #f8fafc;
        font-size: 13px;
        font-weight: 600;
        padding: 8px 14px;
        border-radius: 7px;
        cursor: pointer;
      }

      .btn-close:hover {
        border-color: #94a3b8;
      }

      .toolbar-status {
        max-width: 210mm;
        margin: 8px auto 0 auto;
        font-size: 12px;
        color: #fde68a;
        display: none;
      }

      .page-wrapper {
        padding: 18px 12px 28px 12px;
      }

      .a4-sheet {
        max-width: 210mm;
        margin: 0 auto;
        background: #ffffff;
        border: 1px solid #cbd5e1;
        box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08);
        padding: 12mm 14mm;
      }

      .doc-header {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        justify-content: space-between;
        gap: 14px;
        border-bottom: 2px solid #0284c7;
        padding-bottom: 10px;
      }

      .identity-block {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
        flex: 1 1 300px;
      }

      .photo-frame {
        width: 58px;
        height: 58px;
        border-radius: 8px;
        border: 1.5px solid #0284c7;
        overflow: hidden;
        flex-shrink: 0;
        background: #f8fafc;
      }

      .photo-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: top;
        display: block;
      }

      .eyebrow {
        margin: 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 8pt;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: #0369a1;
      }

      h1 {
        margin: 2px 0 0 0;
        font-size: 17pt;
        font-weight: 700;
        line-height: 1.15;
        color: #0f172a;
      }

      .headline {
        margin: 3px 0 0 0;
        font-size: 10.5pt;
        font-weight: 600;
        color: #1e3a8a;
      }

      .location {
        margin: 2px 0 0 0;
        font-size: 8.5pt;
        color: #334155;
      }

      .contact-block {
        text-align: right;
        font-size: 8.2pt;
        line-height: 1.48;
        color: #1e293b;
        flex-shrink: 0;
      }

      .contact-block p {
        margin: 0;
      }

      .contact-block a {
        color: #0f172a;
        text-decoration: none;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      }

      .contact-block .portfolio-link {
        color: #0369a1;
        font-weight: 600;
      }

      .section {
        margin-top: 11px;
        break-inside: avoid;
        page-break-inside: avoid;
      }

      .section-title {
        margin: 0;
        padding-bottom: 3px;
        border-bottom: 1px solid #cbd5e1;
        font-size: 9.2pt;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #0f172a;
        break-after: avoid;
        page-break-after: avoid;
      }

      .summary-grid {
        display: grid;
        grid-template-columns: 1.35fr 1fr;
        gap: 14px;
      }

      .body-copy {
        margin: 5px 0 0 0;
        font-size: 8.4pt;
        color: #1e293b;
      }

      .what-header {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
        border-bottom: 1px solid #cbd5e1;
        padding-bottom: 3px;
        break-after: avoid;
        page-break-after: avoid;
      }

      .what-header h2 {
        margin: 0;
        font-size: 9.2pt;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #0f172a;
      }

      .what-sub {
        font-size: 7.4pt;
        color: #475569;
      }

      .what-list {
        margin: 6px 0 0 0;
        padding: 0;
        list-style: none;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 5px 14px;
      }

      .what-item {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        font-size: 8.2pt;
        color: #1e293b;
      }

      .what-text {
        display: flex;
        align-items: flex-start;
        gap: 6px;
      }

      .dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #0284c7;
        margin-top: 5px;
        flex-shrink: 0;
      }

      .stage-tag {
        flex-shrink: 0;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        border-radius: 4px;
        padding: 1px 5px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 6.8pt;
        font-weight: 600;
        color: #334155;
      }

      .projects-grid {
        margin-top: 6px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }

      .project-card {
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        padding: 8px 9px;
        background: #ffffff;
        break-inside: avoid;
        page-break-inside: avoid;
      }

      .project-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 6px;
      }

      .project-head h3 {
        margin: 0;
        font-size: 8.9pt;
        font-weight: 700;
        color: #0f172a;
      }

      .status-badge {
        flex-shrink: 0;
        border: 1px solid #0284c7;
        background: #f0f9ff;
        border-radius: 4px;
        padding: 1px 5px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 6.9pt;
        font-weight: 700;
        color: #0369a1;
      }

      .project-context {
        margin: 3px 0 0 0;
        font-size: 7.4pt;
        font-weight: 600;
        color: #475569;
      }

      .project-desc {
        margin: 4px 0 0 0;
        font-size: 8pt;
        color: #1e293b;
      }

      .project-stack {
        margin: 4px 0 0 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 7.3pt;
        color: #334155;
      }

      .project-note {
        margin: 5px 0 0 0;
        padding: 3px 6px;
        border-left: 2px solid #0284c7;
        background: #f8fafc;
        font-size: 7.4pt;
        color: #334155;
      }

      .skills-grid {
        margin-top: 6px;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 7px;
      }

      .skill-box {
        border: 1px solid #cbd5e1;
        border-radius: 5px;
        background: #f8fafc;
        padding: 6px 7px;
      }

      .skill-box h3 {
        margin: 0;
        font-size: 7.8pt;
        font-weight: 700;
        color: #0f172a;
      }

      .skill-box ul {
        margin: 4px 0 0 0;
        padding: 0;
        list-style: none;
        font-size: 7.4pt;
        line-height: 1.32;
        color: #1e293b;
      }

      .exp-edu-grid {
        display: grid;
        grid-template-columns: 1.35fr 1fr;
        gap: 14px;
      }

      .timeline-list {
        margin-top: 6px;
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .timeline-item {
        font-size: 8pt;
        color: #0f172a;
      }

      .timeline-row {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 6px;
      }

      .edu-college {
        margin: 1px 0 0 0;
        font-size: 7.8pt;
        color: #1e293b;
      }

      .mono-meta {
        margin: 1px 0 0 0;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 7.2pt;
        color: #475569;
      }

      .muted-line {
        margin: 1px 0 0 0;
        font-size: 7.5pt;
        color: #475569;
      }

      .training-modules-list {
        margin: 4px 0 0 0;
        padding: 0 0 0 8px;
        list-style: none;
        border-left: 2px solid #0284c7;
        font-size: 7.2pt;
        line-height: 1.35;
        color: #1e293b;
      }

      .training-modules-list li {
        margin: 1px 0;
      }

      .doc-footer {
        margin-top: 10px;
        padding-top: 6px;
        border-top: 1px solid #cbd5e1;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 7.5pt;
        color: #475569;
      }

      .doc-footer a {
        color: #0369a1;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-weight: 600;
        text-decoration: none;
      }

      @media (max-width: 720px) {
        .contact-block {
          text-align: left;
        }
        .summary-grid,
        .what-list,
        .projects-grid,
        .exp-edu-grid {
          grid-template-columns: 1fr;
        }
        .skills-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      @media print {
        html,
        body {
          background: #ffffff !important;
        }

        .print-toolbar {
          display: none !important;
        }

        .page-wrapper {
          padding: 0 !important;
        }

        .a4-sheet {
          max-width: none !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }

        .summary-grid,
        .exp-edu-grid {
          grid-template-columns: 1.35fr 1fr !important;
        }

        .what-list,
        .projects-grid {
          grid-template-columns: 1fr 1fr !important;
        }

        .skills-grid {
          grid-template-columns: repeat(5, 1fr) !important;
        }

        .contact-block {
          text-align: right !important;
        }
      }
    </style>
  </head>
  <body>
    <div class="print-toolbar" role="region" aria-label="Print summary controls">
      <div class="toolbar-inner">
        <div class="toolbar-text">
          <strong>Printable Profile Summary (A4)</strong> — Click
          <strong>Print Summary</strong> or press <strong>Ctrl+P / Cmd+P</strong> and choose
          <strong>Save as PDF</strong>.
        </div>
        <div class="toolbar-actions">
          <button type="button" id="print-summary-btn" class="btn-print">
            Print Summary
          </button>
          <button type="button" id="close-summary-btn" class="btn-close">
            Close
          </button>
        </div>
      </div>
      <p id="print-sandbox-status" class="toolbar-status" role="status" aria-live="polite"></p>
    </div>

    <div class="page-wrapper">
      <main class="a4-sheet">
        <header class="doc-header">
          <div class="identity-block">
            ${photoHtml}
            <div>
              <p class="eyebrow">Professional Profile Summary</p>
              <h1>${safeFullName}</h1>
              <p class="headline">${safeHeadline}</p>
              <p class="location">${safeLocation}</p>
            </div>
          </div>

          <div class="contact-block">
            <p><strong>${safeEmail}</strong></p>
            <p><a href="${safeLinkedinUrl}" target="_blank" rel="noopener noreferrer">${safeLinkedinLabel}</a></p>
            <p><a href="${safeGithubUrl}" target="_blank" rel="noopener noreferrer">${safeGithubLabel}</a></p>
            <p><a class="portfolio-link" href="${safePortfolioUrl}" target="_blank" rel="noopener noreferrer">${safePortfolioLabel}</a></p>
          </div>
        </header>

        <section class="section summary-grid">
          <div>
            <h2 class="section-title">Professional Summary</h2>
            <p class="body-copy">${safeSummary}</p>
          </div>
          <div>
            <h2 class="section-title">Career Objective</h2>
            <p class="body-copy">${safeObjective}</p>
          </div>
        </section>

        <section class="section">
          <div class="what-header">
            <h2>What I Do</h2>
            <span class="what-sub">Distinguishing completed project experience from ongoing training &amp; planned labs</span>
          </div>
          <ul class="what-list">${whatIDoHtml}</ul>
        </section>

        <section class="section">
          <h2 class="section-title">Featured Projects</h2>
          <div class="projects-grid">${projectsHtml}</div>
        </section>

        <section class="section">
          <h2 class="section-title">Technical Skills</h2>
          <div class="skills-grid">${skillsHtml}</div>
        </section>

        <section class="section exp-edu-grid">
          <div>
            <h2 class="section-title">Experience &amp; Training</h2>
            <div class="timeline-list">${experienceHtml}</div>
          </div>
          <div>
            <h2 class="section-title">Education</h2>
            <div class="timeline-list">${educationHtml}</div>
          </div>
        </section>

        <footer class="doc-footer">
          <span>${safeFullName} · ${safeHeadline}</span>
          <a href="${safePortfolioUrl}" target="_blank" rel="noopener noreferrer">${safePortfolioUrl}</a>
        </footer>
      </main>
    </div>

    <script>
      (function () {
        var printBtn = document.getElementById('print-summary-btn');
        var closeBtn = document.getElementById('close-summary-btn');
        var statusEl = document.getElementById('print-sandbox-status');

        function invokePrint() {
          var beforePrintFired = false;
          function onBeforePrint() {
            beforePrintFired = true;
          }
          window.addEventListener('beforeprint', onBeforePrint, { once: true });

          var startedAt = Date.now();
          try {
            window.print();
          } catch (err) {
            if (statusEl) {
              statusEl.style.display = 'block';
              statusEl.textContent =
                'Browser prevented automatic printing (' +
                (err && err.message ? err.message : 'sandbox restriction') +
                '). Try pressing Ctrl+P / Cmd+P or opening the deployed portfolio directly.';
            }
          }
          var elapsed = Date.now() - startedAt;
          window.removeEventListener('beforeprint', onBeforePrint);

          if (!beforePrintFired && elapsed < 80 && statusEl) {
            statusEl.style.display = 'block';
            statusEl.textContent =
              'If the browser print dialog did not appear, this preview environment may be enforcing an inherited sandbox restriction on window.print(). Try pressing Ctrl+P / Cmd+P or using your browser menu -> Print.';
          }
        }

        if (printBtn) {
          printBtn.addEventListener('click', invokePrint);
        }

        if (closeBtn) {
          closeBtn.addEventListener('click', function () {
            window.close();
          });
        }
      })();
    </script>
  </body>
</html>`;
}

export function openPrintableProfileSummaryWindow(): {
  opened: boolean;
} {
  console.info(
    '[ProfileSummary] Print My Profile Summary clicked — opening standalone print window.'
  );

  if (typeof window === 'undefined') {
    return { opened: false };
  }

  const printWindow = window.open('', '_blank');

  if (!printWindow) {
    console.warn(
      '[ProfileSummary] window.open() returned null — browser blocked the popup window.'
    );
    return { opened: false };
  }

  try {
    const html = buildPrintableProfileSummaryHtml();
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    printWindow.opener = null;
    return { opened: true };
  } catch (err) {
    console.error('[ProfileSummary] Failed to populate print summary window:', err);
    return { opened: false };
  }
}
