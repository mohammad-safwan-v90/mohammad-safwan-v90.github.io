import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  Maximize2,
  X,
} from 'lucide-react';
import { ProjectItem, ProjectScreenshot } from '../types/portfolio';
import { SOC_EASE } from './MotionPrimitives';
import { ProjectDiagram } from './ProjectDiagrams';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

type CaseStudyTab = 'overview' | 'architecture' | 'methodology' | 'testing';

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('overview');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  const tabs: { id: CaseStudyTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Architecture & Tech' },
    { id: 'methodology', label: 'Implementation' },
    { id: 'testing', label: 'Testing & Limitations' },
  ];

  const renderStatusBadge = () => {
    if (project.status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-2.5 py-1 text-xs font-medium text-[#22C55E]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.statusLabel}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 text-xs font-medium text-[#F59E0B]">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{project.statusLabel}</span>
      </span>
    );
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.2, ease: SOC_EASE }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D18]/85 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.24, ease: SOC_EASE }}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#24334D] bg-[#0D1628] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#24334D] bg-[#111D32] px-5 py-4 sm:px-6 sm:py-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              {renderStatusBadge()}
              <span className="font-mono text-xs text-[#94A3B8]">
                {project.classification}
              </span>
            </div>
            <h3
              id="case-study-modal-title"
              className="text-xl sm:text-2xl font-semibold text-[#F8FAFC] text-balance"
            >
              {project.title}
            </h3>
            {project.contextNote && (
              <p className="text-xs sm:text-sm text-[#94A3B8]">{project.contextNote}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#24334D] bg-[#080D18] text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Case study sections"
          className="flex items-center gap-1 overflow-x-auto border-b border-[#24334D] bg-[#080D18] px-5 py-2.5 sm:px-6"
        >
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'text-[#22D3EE]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="case-study-tab-indicator"
                    transition={{ duration: 0.2, ease: SOC_EASE }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg border border-[#22D3EE]/40 bg-[#111D32]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'overview' && (
            <>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Problem Statement
                </h4>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {caseStudy.problemStatement}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">Objectives</h4>
                <ul className="space-y-2">
                  {caseStudy.objectives.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {caseStudy.scenarios && caseStudy.scenarios.length > 0 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#F59E0B]">
                      Assessment Scenarios (Planned — Not Yet Executed)
                    </h4>
                    {caseStudy.labDomain && (
                      <span className="font-mono text-xs text-[#94A3B8]">
                        Proposed domain: {caseStudy.labDomain}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {caseStudy.scenarios.map((scenario) => (
                      <div
                        key={scenario.code}
                        className="rounded-xl border border-[#24334D] bg-[#111D32] p-4"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="font-mono text-xs text-[#22D3EE]">
                            {scenario.code}
                          </span>
                          <span className="font-mono text-[11px] uppercase text-[#F59E0B]">
                            {scenario.status}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#F8FAFC]">
                          {scenario.title}
                        </p>
                        <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                          {scenario.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.metrics.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#22D3EE]">
                    Recorded Project Facts &amp; Context
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-[#24334D] bg-[#111D32] p-4"
                      >
                        <p className="font-mono text-xs text-[#94A3B8]">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-mono text-lg font-semibold text-[#F8FAFC] tabular-nums">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">
                          {metric.context}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'architecture' && (
            <>
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  System Architecture
                </h4>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {caseStudy.architecture}
                </p>
              </div>

              {project.diagramType && <ProjectDiagram type={project.diagramType} />}

              {caseStudy.companionNote && (
                <div className="rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/8 p-4">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle
                      className="h-4 w-4 text-[#F59E0B] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#F59E0B]">
                        Companion Application Boundary
                      </p>
                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {caseStudy.companionNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {caseStudy.companionFeatures && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-[#22D3EE]">
                    Companion App Modules
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {caseStudy.companionFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="rounded-lg border border-[#24334D] bg-[#111D32] px-3 py-2 text-xs sm:text-sm text-[#CBD5E1]"
                      >
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Technologies &amp; Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#24334D] bg-[#111D32] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.screenshots.length > 0 ? (
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-[#22D3EE]">
                    Verified Screenshots
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onOpenLightbox(project.screenshots, idx)}
                        className="group relative overflow-hidden rounded-xl border border-[#24334D] bg-[#080D18] text-left hover:border-[#22D3EE] transition-colors"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="aspect-video w-full object-cover"
                        />
                        <div className="flex items-center justify-between gap-2 p-3">
                          <span className="text-xs text-[#CBD5E1]">{shot.caption}</span>
                          <Maximize2
                            className="h-3.5 w-3.5 text-[#22D3EE] shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#24334D] bg-[#111D32] p-4 text-xs sm:text-sm text-[#94A3B8]">
                  Verified application screenshots have not been attached yet. Authentic
                  screenshots can be added via{' '}
                  <code className="text-[#22D3EE]">src/content/siteContent.ts</code>{' '}
                  without fabricating mock UI captures.
                </div>
              )}
            </>
          )}

          {activeTab === 'methodology' && (
            <>
              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Implementation Highlights
                </h4>
                <ul className="space-y-2">
                  {caseStudy.implementation.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Detection / Assessment Methodology
                </h4>
                <ul className="space-y-2">
                  {caseStudy.methodology.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {caseStudy.studyAreas && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-[#22D3EE]">
                    Areas of Study
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {caseStudy.studyAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md border border-[#24334D] bg-[#111D32] px-2.5 py-1 text-xs text-[#CBD5E1]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'testing' && (
            <>
              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Testing &amp; Verification Evidence
                </h4>
                <ul className="space-y-2">
                  {caseStudy.testingEvidence.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22C55E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Engineering Challenges
                </h4>
                <ul className="space-y-2">
                  {caseStudy.engineeringChallenges.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#24334D] bg-[#111D32] p-4 space-y-2">
                  <h4 className="text-sm font-semibold text-[#F8FAFC]">Results</h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5E1]">
                    {caseStudy.results.map((r, i) => (
                      <li key={i}>· {r}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-[#24334D] bg-[#111D32] p-4 space-y-2">
                  <h4 className="text-sm font-semibold text-[#F59E0B]">
                    Scope &amp; Limitations
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5E1]">
                    {caseStudy.limitations.map((l, i) => (
                      <li key={i}>· {l}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-[#22D3EE]">
                  Future Improvements
                </h4>
                <ul className="space-y-1.5 text-sm text-[#CBD5E1]">
                  {caseStudy.futureImprovements.map((f, i) => (
                    <li key={i}>· {f}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#24334D] bg-[#111D32] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            {project.repositoryUrl?.trim() && (
              <a
                href={project.repositoryUrl.trim()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open GitHub repository for ${project.shortTitle} (opens in new tab)`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
              >
                <FolderGit2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={project.demoNote}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Live Demo (Render)</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#24334D] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};
