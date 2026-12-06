import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Info,
  MinusCircle,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { ProjectItem, TrainingModuleStatus } from '../types/portfolio';
import { resolveTrainingModuleStatus } from '../utils/trainingStatus';
import { MotionReveal, SOC_EASE } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

interface ExperienceSectionProps {
  onOpenProjectById: (projectId: string) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  onOpenProjectById,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const getProjectTitle = (id?: string): ProjectItem | undefined =>
    siteContent.projects.find((p) => p.id === id);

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

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#24334D]/80 bg-[#080D18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          index="04. Experience & Training"
          title="Internship & Technical Training Timeline"
          subtitle="Practical project-based cybersecurity internship and accurate module-by-module WebAsha Technologies training status."
        />

        <div className="relative pl-0 md:pl-8 space-y-6">
          {/* Animated Timeline Connecting Track (desktop/tablet) */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.65, ease: SOC_EASE }}
            style={{ originY: 0 }}
            className="hidden md:block absolute left-3 top-6 bottom-6 w-[2px] rounded-full bg-gradient-to-b from-[#22D3EE]/75 via-[#3B82F6]/50 to-[#24334D]"
          />

          {siteContent.experience.map((exp, idx) => {
            const linkedProject = getProjectTitle(exp.associatedProjectId);
            const isWebAsha = exp.id === 'webasha-training';

            return (
              <div key={exp.id} className="relative">
                {/* Timeline milestone node */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : idx * 0.1,
                    ease: SOC_EASE,
                  }}
                  className="hidden md:flex absolute -left-[27px] top-8 h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#22D3EE] bg-[#080D18] shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                </motion.span>

                <MotionReveal delay={idx * 0.08}>
                  <article className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 sm:p-8 hover:border-[#22D3EE]/45 soc-card-glow">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b border-[#24334D] pb-5">
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#080D18]">
                          <Briefcase
                            className="h-5 w-5 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8] mb-1">
                            <span>0{idx + 1}</span>
                            <span aria-hidden="true">·</span>
                            <span>{exp.nature}</span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#F8FAFC]">
                            {exp.role} —{' '}
                            <span className="text-[#22D3EE]">{exp.organization}</span>
                          </h3>
                          <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                            {exp.officialDates}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <span className="font-mono text-sm font-medium text-[#F8FAFC] tabular-nums">
                          {exp.periodDisplay}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-2.5 py-1 text-xs font-medium text-[#F59E0B]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{exp.statusLabel}</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                        {exp.description}
                      </p>

                      {isWebAsha ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          {siteContent.trainingProgram.modules.map((mod) => {
                            const resolved = resolveTrainingModuleStatus(mod);
                            return (
                              <div
                                key={mod.id}
                                className="rounded-xl border border-[#24334D] bg-[#0D1628] p-4 flex flex-col justify-between gap-2.5"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <h4 className="text-sm font-semibold text-[#F8FAFC]">
                                    {mod.subject}
                                  </h4>
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${getModuleBadgeClass(
                                      resolved.effectiveStatus
                                    )}`}
                                  >
                                    {getModuleIcon(resolved.effectiveStatus)}
                                    <span>{resolved.statusLabel}</span>
                                  </span>
                                </div>
                                {resolved.dateMeta && (
                                  <p className="font-mono text-xs text-[#94A3B8]">
                                    {resolved.dateMeta}
                                  </p>
                                )}
                                {mod.notes && (
                                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                                    {mod.notes}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <ul className="space-y-2">
                          {exp.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.disclaimer && (
                        <div className="flex items-start gap-2.5 rounded-xl border border-[#24334D] bg-[#0D1628] p-3.5 text-xs text-[#94A3B8]">
                          <Info
                            className="h-4 w-4 text-[#22D3EE] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{exp.disclaimer}</span>
                        </div>
                      )}

                      {linkedProject && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => onOpenProjectById(linkedProject.id)}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2 text-xs font-semibold text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
                          >
                            <span>Inspect Completed Project: {linkedProject.shortTitle}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                </MotionReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
