import React from 'react';
import {
  ArrowUpRight,
  FolderGit2,
  GraduationCap,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { MotionReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[#24334D]/80 bg-[#080D18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="education-heading"
          index="07. Education & Repositories"
          title="Education & GitHub Showcase"
          subtitle="Verified undergraduate Computer Science qualification and public source repositories."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Education Column */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            {siteContent.education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#22D3EE]/45 soc-card-glow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#080D18]">
                    <GraduationCap
                      className="h-5 w-5 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-[#22D3EE]">
                      Academic Degree
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Graduated {edu.graduationDate}
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-[#F8FAFC]">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#CBD5E1]">
                  {edu.college}
                </p>
                <p className="mt-0.5 text-sm text-[#94A3B8]">
                  {edu.university} · {edu.location}
                </p>

                {edu.notes && (
                  <p className="mt-4 border-t border-[#24334D] pt-4 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {edu.notes}
                  </p>
                )}

                {edu.showScore && edu.academicScore && (
                  <p className="mt-3 font-mono text-xs text-[#22D3EE]">
                    Academic Score: {edu.academicScore}
                  </p>
                )}
              </div>
            ))}
          </MotionReveal>

          {/* GitHub Showcase Column (No fabricated stats) */}
          <MotionReveal
            delay={0.06}
            className="lg:col-span-7 rounded-2xl border border-[#24334D] bg-[#0D1628] p-6 sm:p-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#24334D] pb-5 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-[#F8FAFC]">
                  {siteContent.githubShowcase.heading}
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {siteContent.githubShowcase.description}
                </p>
              </div>
              <a
                href={siteContent.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#111D32] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
              >
                <FolderGit2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>Open GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-4">
              {siteContent.githubShowcase.repositories.map((repo) => (
                <StaggerCard key={repo.id} hoverLift>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[#24334D] bg-[#111D32] p-5 hover:border-[#3B82F6] soc-card-glow"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] text-[#22D3EE]">
                          {repo.primaryLanguage}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#94A3B8] group-hover:text-[#22D3EE] transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="font-mono text-sm font-semibold text-[#F8FAFC] break-words">
                        {repo.name}
                      </h4>
                      <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed">
                        {repo.description}
                      </p>
                    </div>
                  </a>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
