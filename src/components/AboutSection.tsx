import React from 'react';
import { Compass, FileCheck2, GraduationCap, MapPin, Target } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { MotionReveal } from './MotionPrimitives';
import { ProfileAvatar } from './ProfileAvatar';
import { PrintFrameNotice } from './PrintFrameNotice';
import { SectionHeading } from './SectionHeading';

interface AboutSectionProps {
  onPrintProfileSummary: () => void;
  printPopupBlocked: boolean;
  onDismissPrintNotice: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onPrintProfileSummary,
  printPopupBlocked,
  onDismissPrintNotice,
}) => {
  const { personal, about, education } = siteContent;
  const primaryEdu = education[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#24334D]/80 bg-[#0D1628]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          index="01. About Me"
          title={about.heading}
          subtitle="Academic background, defensive security focus, and entry-level SOC Analyst preparation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Profile Photo / Monogram Identity Card */}
          <MotionReveal className="lg:col-span-4 rounded-2xl border border-[#24334D] bg-[#111D32] p-6 soc-card-glow">
            <div className="flex flex-col items-center text-center">
              <ProfileAvatar
                sizeClass="h-32 w-32 sm:h-36 sm:w-36"
                shape="rounded"
                textSizeClass="text-4xl"
              />

              <h3 className="mt-5 text-lg font-semibold text-[#F8FAFC] text-balance">
                {personal.fullName}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                {personal.headline}
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#24334D] pt-5 text-sm">
              {primaryEdu && (
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F8FAFC]">{primaryEdu.degree}</p>
                    <p className="text-xs text-[#94A3B8]">
                      {primaryEdu.university} · {primaryEdu.graduationDate}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <MapPin
                  className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[#F8FAFC]">{personal.location}</p>
                  <p className="text-xs text-[#94A3B8]">{personal.availability}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Compass
                  className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[#F8FAFC]">Target Direction</p>
                  <p className="text-xs text-[#94A3B8]">
                    {personal.targetRoles.slice(0, 3).join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#24334D] pt-5">
              <button
                type="button"
                onClick={onPrintProfileSummary}
                aria-label="Print My Profile Summary or save as PDF using browser print dialog"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#3B82F6]/60 bg-[#0D1628] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] hover:bg-[#162540] transition-colors"
              >
                <FileCheck2 className="h-4 w-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                <span>Print My Profile Summary</span>
              </button>
              <p className="mt-2 text-center text-[11px] text-[#94A3B8]">
                Opens A4 print view (choose printer or Save as PDF).
              </p>
              <PrintFrameNotice
                visible={printPopupBlocked}
                onRetry={onPrintProfileSummary}
                onDismiss={onDismissPrintNotice}
              />
            </div>
          </MotionReveal>

          {/* Right Column: Bio, Career Objective & Focus Areas */}
          <MotionReveal delay={0.07} className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 sm:p-8 space-y-4">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base text-[#CBD5E1] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#22D3EE]/35 bg-[#0D1628] p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2.5">
                <Target className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F8FAFC]">
                  Career Objective
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {about.careerObjective}
              </p>
            </div>

            <div className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6">
              <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">
                Primary Areas of Focus
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {about.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-lg border border-[#24334D] bg-[#080D18] px-3.5 py-2.5 text-sm text-[#CBD5E1] hover:border-[#22D3EE]/45 transition-colors"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
