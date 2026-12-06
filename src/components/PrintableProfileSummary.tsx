import React, { useState } from 'react';
import { siteContent } from '../content/siteContent';
import { resolveTrainingModuleStatus } from '../utils/trainingStatus';

export const PrintableProfileSummary: React.FC = () => {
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

  const imageSources = [
    personal.profileImageUrl,
    personal.profileImageFallbackUrl ?? null,
  ].filter((src): src is string => Boolean(src && src.trim().length > 0));

  const [imgIndex, setImgIndex] = useState(0);
  const activePhoto = imageSources[imgIndex] ?? null;

  return (
    <article
      id="printable-profile-summary"
      aria-label="Printable Professional Profile Summary"
      className="print-only bg-white text-[#0f172a] font-sans"
    >
      <div className="mx-auto max-w-[186mm] bg-white text-[#0f172a]">
        {/* Header: Professional Identity + Optional Photo + Contact */}
        <header className="print-section border-b-2 border-[#0284c7] pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              {activePhoto && (
                <div className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-lg border border-[#0284c7]/70 bg-[#f8fafc]">
                  <img
                    src={activePhoto}
                    alt={personal.profileImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgIndex((prev) => prev + 1)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="min-w-0">
                <p className="font-mono text-[8pt] font-semibold uppercase tracking-[0.14em] text-[#0369a1]">
                  Professional Profile Summary
                </p>
                <h1 className="font-display mt-0.5 text-[17pt] font-bold leading-tight tracking-tight text-[#0f172a]">
                  {personal.fullName}
                </h1>
                <p className="mt-0.5 text-[10.5pt] font-semibold text-[#1e3a8a]">
                  {profileSummary.roleSubtitle}
                </p>
                <p className="mt-0.5 text-[8.5pt] text-[#334155]">
                  {personal.location} · {personal.availability}
                </p>
              </div>
            </div>

            {/* Section G: Public Professional Contact */}
            <div className="shrink-0 text-right text-[8pt] leading-[1.45] text-[#1e293b]">
              <p className="font-semibold text-[#0f172a]">{personal.email}</p>
              <p className="font-mono text-[#334155]">
                {personal.linkedinUrl.replace('https://www.', '')}
              </p>
              <p className="font-mono text-[#334155]">
                {personal.githubUrl.replace('https://', '')}
              </p>
              <p className="font-mono font-semibold text-[#0369a1]">
                {personal.existingPortfolioUrl.replace('https://', '')}
              </p>
            </div>
          </div>
        </header>

        {/* Section B: Professional Summary & Career Objective */}
        <section className="print-section mt-2.5 grid grid-cols-12 gap-3">
          <div className="col-span-7">
            <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.2pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
              Professional Summary
            </h2>
            <p className="mt-1 text-[8.3pt] leading-[1.4] text-[#1e293b]">
              {profileSummary.summary}
            </p>
          </div>
          <div className="col-span-5">
            <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.2pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
              Career Objective
            </h2>
            <p className="mt-1 text-[8.3pt] leading-[1.4] text-[#1e293b]">
              {about.careerObjective}
            </p>
          </div>
        </section>

        {/* Section C: What I Do */}
        <section className="print-section mt-3">
          <div className="print-heading flex items-baseline justify-between border-b border-[#cbd5e1] pb-0.5">
            <h2 className="font-display text-[9.5pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
              What I Do
            </h2>
            <span className="text-[7.5pt] text-[#475569]">
              Distinguishing completed project experience from ongoing training &amp; planned labs
            </span>
          </div>
          <ul className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1">
            {profileSummary.whatIDo.map((item) => (
              <li
                key={item.statement}
                className="flex items-start justify-between gap-2 text-[8.4pt] leading-[1.35] text-[#1e293b]"
              >
                <span className="flex items-start gap-1.5">
                  <span className="mt-[4px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284c7]" />
                  <span>{item.statement}</span>
                </span>
                <span className="shrink-0 rounded border border-[#cbd5e1] bg-[#f8fafc] px-1.5 py-[1px] font-mono text-[6.8pt] font-medium text-[#334155]">
                  {item.stage}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section D: Featured Projects */}
        <section className="mt-3">
          <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
            Featured Projects
          </h2>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="print-section rounded-md border border-[#cbd5e1] bg-[#ffffff] p-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[9pt] font-bold leading-snug text-[#0f172a]">
                    {project.title}
                  </h3>
                  <span className="shrink-0 rounded border border-[#0284c7]/50 bg-[#f0f9ff] px-1.5 py-[1px] font-mono text-[7pt] font-semibold text-[#0369a1]">
                    {project.statusLabel}
                  </span>
                </div>

                {project.contextNote && (
                  <p className="mt-0.5 text-[7.6pt] font-medium text-[#475569]">
                    {project.contextNote}
                  </p>
                )}

                <p className="mt-1 text-[8.1pt] leading-[1.38] text-[#1e293b]">
                  {project.description}
                </p>

                <p className="mt-1 font-mono text-[7.4pt] text-[#334155]">
                  <strong className="font-semibold text-[#0f172a]">Stack:</strong>{' '}
                  {project.technologies.join(' · ')}
                </p>

                {project.id === 'rdrs' && (
                  <p className="mt-1 rounded border-l-2 border-[#0284c7] bg-[#f8fafc] px-2 py-1 text-[7.5pt] leading-[1.35] text-[#334155]">
                    <strong className="text-[#0f172a]">Verification context:</strong>{' '}
                    Controlled simulation recorded a 90/100 threat score across 15 test files; automated suite recorded 60 passed, 1 skipped tests (not production ransomware incidents).
                  </p>
                )}

                {project.caseStudy.scenarios &&
                  project.caseStudy.scenarios.length > 0 && (
                    <div className="mt-1 rounded border-l-2 border-[#64748b] bg-[#f8fafc] px-2 py-1 text-[7.5pt] leading-[1.35] text-[#334155]">
                      <strong className="text-[#0f172a]">
                        Planned assessment scenarios (not yet executed):
                      </strong>{' '}
                      {project.caseStudy.scenarios.map((s) => s.title).join(', ')}.
                    </div>
                  )}
              </div>
            ))}
          </div>
        </section>

        {/* Section E: Technical Skills */}
        <section className="print-section mt-3">
          <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
            Technical Skills
          </h2>
          <div className="mt-1.5 grid grid-cols-5 gap-2">
            {skills.map((category) => (
              <div
                key={category.id}
                className="rounded border border-[#e2e8f0] bg-[#f8fafc] p-2"
              >
                <h3 className="font-display text-[8pt] font-bold text-[#0f172a]">
                  {category.title === 'Web & Development'
                    ? 'Web Development'
                    : category.title === 'Programming & Tools'
                      ? 'Programming & Tools'
                      : category.title}
                </h3>
                <ul className="mt-1 space-y-0.5 text-[7.6pt] leading-[1.3] text-[#1e293b]">
                  {category.items.map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Section F: Experience & Education */}
        <section className="print-section mt-3 grid grid-cols-12 gap-3">
          <div className="col-span-7">
            <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
              Experience &amp; Training
            </h2>
            <div className="mt-1.5 space-y-1.5">
              {experience.map((exp) => (
                <div key={exp.id} className="text-[8.1pt] leading-[1.35]">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#0f172a]">
                      {exp.role} — {exp.organization}
                    </p>
                    <span className="shrink-0 font-mono text-[7.3pt] text-[#334155]">
                      {exp.periodDisplay} ({exp.statusLabel})
                    </span>
                  </div>
                  <p className="text-[7.6pt] text-[#475569]">{exp.officialDates}</p>
                  {exp.id === 'webasha-training' && (
                    <ul className="mt-1 space-y-0.5 border-l-2 border-[#0284c7] pl-2 text-[7.3pt] text-[#1e293b]">
                      {trainingProgram.modules.map((mod) => {
                        const resolved = resolveTrainingModuleStatus(mod);
                        return (
                          <li key={mod.id}>
                            <strong className="text-[#0f172a]">{mod.subject}:</strong>{' '}
                            {resolved.statusLabel}
                            {resolved.dateMeta ? ` (${resolved.dateMeta})` : ''}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5">
            <h2 className="print-heading font-display border-b border-[#cbd5e1] pb-0.5 text-[9.5pt] font-bold uppercase tracking-[0.08em] text-[#0f172a]">
              Education
            </h2>
            <div className="mt-1.5 space-y-1.5">
              {education.map((edu) => (
                <div key={edu.id} className="text-[8.1pt] leading-[1.35]">
                  <p className="font-semibold text-[#0f172a]">{edu.degree}</p>
                  <p className="text-[7.8pt] text-[#1e293b]">{edu.college}</p>
                  <p className="font-mono text-[7.4pt] text-[#475569]">
                    {edu.university} · {edu.graduationDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section G (Footer): Portfolio Reference */}
        <footer className="print-section mt-3 flex items-center justify-between border-t border-[#cbd5e1] pt-1.5 text-[7.5pt] text-[#475569]">
          <span>
            {personal.fullName} · {profileSummary.roleSubtitle}
          </span>
          <span className="font-mono font-semibold text-[#0369a1]">
            {personal.existingPortfolioUrl}
          </span>
        </footer>
      </div>
    </article>
  );
};
