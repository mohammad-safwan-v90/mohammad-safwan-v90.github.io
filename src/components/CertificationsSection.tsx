import React from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Info,
  MinusCircle,
  Sparkles,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import {
  CertificationItem,
  ProjectScreenshot,
  TrainingModuleStatus,
} from '../types/portfolio';
import { resolveTrainingModuleStatus } from '../utils/trainingStatus';
import { MotionReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

interface CertificationsSectionProps {
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({
  onOpenLightbox,
}) => {
  const earnedCerts = siteContent.certifications.filter(
    (c) => c.status === 'completed'
  );
  const { trainingProgram } = siteContent;

  const getModuleBadgeClass = (status: TrainingModuleStatus) => {
    switch (status) {
      case 'training-completed-exam-pending':
        return 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE]';
      case 'in-progress':
        return 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]';
      case 'scheduled':
        return 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B]';
      case 'not-started':
        return 'border-[#24334D] bg-[#080D18] text-[#94A3B8]';
    }
  };

  const getModuleIcon = (status: TrainingModuleStatus) => {
    switch (status) {
      case 'training-completed-exam-pending':
        return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'in-progress':
      case 'scheduled':
        return <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
      case 'not-started':
        return <MinusCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  const renderEvidenceArea = (cert: CertificationItem) => {
    const trimmedUrl = cert.certificateUrl?.trim() || '';
    const hasValidUrl =
      trimmedUrl.length > 0 &&
      (/^https?:\/\//i.test(trimmedUrl) ||
        trimmedUrl.startsWith('/') ||
        trimmedUrl.startsWith('./'));
    const trimmedDownloadUrl = cert.downloadUrl?.trim() || '';
    const hasValidDownloadUrl =
      trimmedDownloadUrl.length > 0 &&
      (/^https?:\/\//i.test(trimmedDownloadUrl) ||
        trimmedDownloadUrl.startsWith('/') ||
        trimmedDownloadUrl.startsWith('./'));
    const hasPreview = Boolean(cert.certificatePreviewImage?.trim());

    return (
      <div className="mt-4 space-y-3 border-t border-[#24334D] pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {hasValidUrl ? (
            <a
              href={trimmedUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${cert.title} in Google Drive PDF viewer (opens in new tab)`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Certificate</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Genuine certificate URL not yet configured in src/content/siteContent.ts"
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18]/75 px-4 py-2 text-xs font-semibold text-[#64748B] opacity-65 cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Certificate</span>
            </button>
          )}

          {hasValidDownloadUrl && (
            <a
              href={trimmedDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download certificate for ${cert.title} (opens in new tab)`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Download Certificate</span>
            </a>
          )}

          {hasPreview && cert.certificatePreviewImage && (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  [
                    {
                      src: cert.certificatePreviewImage!,
                      alt: cert.certificatePreviewAlt || `${cert.title} certificate`,
                      caption: `${cert.title} — ${cert.organization}`,
                    },
                  ],
                  0
                )
              }
              className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
            >
              <Eye className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Preview Certificate</span>
            </button>
          )}
        </div>

        {!hasValidUrl && !hasPreview && (
          <div className="rounded-xl border border-dashed border-[#24334D] bg-[#080D18]/80 px-4 py-3 flex items-start gap-2.5">
            <FileText
              className="h-4 w-4 text-[#94A3B8] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {cert.evidenceNote ||
                'Genuine certificate link not yet added. Set certificateUrl in src/content/siteContent.ts to enable View Certificate.'}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[#24334D]/80 bg-[#0D1628]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="certifications-heading"
          index="06. Certifications & Professional Training"
          title="Earned Certificates & Training Record"
          subtitle="Focused strictly on genuinely earned training certificates, alongside an accurate module-by-module training record with no claimed vendor exam passes."
        />

        {/* Genuinely Earned Certificates */}
        <div className="space-y-4">
          <MotionReveal className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className="h-4 w-4 text-[#22C55E]"
                aria-hidden="true"
              />
              <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                Genuinely Earned Certificates
              </h3>
            </div>
            <span className="font-mono text-xs text-[#94A3B8]">
              {earnedCerts.length} Completed Training Certificates
            </span>
          </MotionReveal>

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {earnedCerts.map((cert) => (
              <StaggerCard
                key={cert.id}
                hoverLift
                className="flex flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#22D3EE]/55 soc-card-glow"
              >
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#080D18]">
                        <Award
                          className="h-5 w-5 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-medium text-[#22D3EE]">
                          {cert.category}
                        </p>
                        <h4 className="mt-0.5 text-lg font-semibold text-[#F8FAFC] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#CBD5E1]">
                          {cert.organization}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-2.5 py-1 text-xs font-medium text-[#22C55E] whitespace-nowrap shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert.statusLabel}</span>
                    </span>
                  </div>

                  {/* Verified metadata blocks */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-[#24334D] bg-[#080D18] px-3.5 py-2.5">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                        <Calendar className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                        <span>Certificate Date</span>
                      </span>
                      <p className="mt-1 font-mono text-xs font-medium text-[#F8FAFC]">
                        {cert.dateLabel.replace(/^Completion:\s*|^Certificate date:\s*/i, '')}
                      </p>
                    </div>

                    {cert.trainingPeriod && (
                      <div className="rounded-lg border border-[#24334D] bg-[#080D18] px-3.5 py-2.5">
                        <span className="font-mono text-[11px] text-[#94A3B8]">
                          Training Period
                        </span>
                        <p className="mt-1 font-mono text-xs font-medium text-[#F8FAFC]">
                          {cert.trainingPeriod}
                        </p>
                      </div>
                    )}

                    {cert.score && (
                      <div className="rounded-lg border border-[#24334D] bg-[#080D18] px-3.5 py-2.5">
                        <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                          <Sparkles className="h-3 w-3 text-[#22C55E]" aria-hidden="true" />
                          <span>Assessment Score</span>
                        </span>
                        <p className="mt-1 font-mono text-xs font-semibold text-[#22C55E]">
                          {cert.score}
                          {typeof cert.credits === 'number'
                            ? ` · ${cert.credits} Credits`
                            : ''}
                        </p>
                      </div>
                    )}
                  </div>

                  {cert.details.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#CBD5E1]">
                      {cert.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {renderEvidenceArea(cert)}
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>

        {/* WebAsha Technologies Training Record (Clearly distinguished from earned vendor certifications) */}
        <div className="mt-10 space-y-4">
          <MotionReveal className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                Professional Training Record — {trainingProgram.organization}
              </h3>
            </div>
            <span className="font-mono text-xs text-[#94A3B8]">
              Coursework Status · Not Vendor Certifications
            </span>
          </MotionReveal>

          <MotionReveal className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 sm:p-7 soc-card-glow">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-[#24334D] pb-4">
              <div>
                <p className="font-mono text-[11px] font-medium text-[#22D3EE]">
                  {trainingProgram.organization}
                </p>
                <h4 className="mt-0.5 text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                  {trainingProgram.programTitle}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                  {trainingProgram.overviewNote}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {trainingProgram.modules.map((mod) => {
                const resolved = resolveTrainingModuleStatus(mod);
                return (
                  <div
                    key={mod.id}
                    className="flex flex-col justify-between rounded-xl border border-[#24334D] bg-[#080D18] p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F8FAFC]">
                        {mod.subject}
                      </p>
                      <div className="mt-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium ${getModuleBadgeClass(
                            resolved.effectiveStatus
                          )}`}
                        >
                          {getModuleIcon(resolved.effectiveStatus)}
                          <span>{resolved.statusLabel}</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 space-y-1">
                      {resolved.dateMeta && (
                        <p className="font-mono text-[11px] text-[#CBD5E1]">
                          {resolved.dateMeta}
                        </p>
                      )}
                      {mod.notes && (
                        <p className="text-[11px] text-[#94A3B8] leading-snug">
                          {mod.notes}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#F59E0B]/30 bg-[#080D18]/90 px-4 py-3 text-xs text-[#F59E0B] leading-relaxed">
              <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{trainingProgram.certificationDisclaimer}</span>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
