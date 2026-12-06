import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Globe,
  MinusCircle,
  Network,
  ShieldAlert,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SkillProficiencyStage, TrainingModuleStatus } from '../types/portfolio';
import { resolveTrainingModuleStatus } from '../utils/trainingStatus';
import { MotionReveal, SOC_EASE, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

type StageFilter = 'all' | SkillProficiencyStage;

export const SkillsSection: React.FC = () => {
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const resolvedModules = useMemo(
    () =>
      siteContent.trainingProgram.modules.map((mod) => ({
        mod,
        resolved: resolveTrainingModuleStatus(mod),
      })),
    []
  );

  const ccnaActive = useMemo(() => {
    const ccna = resolvedModules.find((m) => m.mod.id === 'webasha-ccna');
    return ccna?.resolved.effectiveStatus === 'in-progress';
  }, [resolvedModules]);

  const skillCategories = useMemo(() => {
    return siteContent.skills.map((category) => {
      if (category.id === 'networking' && ccnaActive) {
        return {
          ...category,
          items: [
            ...category.items,
            {
              name: 'CCNA Networking (WebAsha)',
              stage: 'Currently Learning' as SkillProficiencyStage,
            },
          ],
        };
      }
      return category;
    });
  }, [ccnaActive]);

  const stageFilters: { id: StageFilter; label: string }[] = [
    { id: 'all', label: 'All Stages' },
    { id: 'Project Experience', label: 'Project Experience' },
    { id: 'Foundational Knowledge', label: 'Foundational Knowledge' },
    { id: 'Training Completed', label: 'Training Completed' },
    ...(ccnaActive
      ? [{ id: 'Currently Learning' as StageFilter, label: 'Currently Learning' }]
      : []),
  ];

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'networking':
        return <Network className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'operating-systems':
        return <Cpu className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'defensive-security':
        return <ShieldAlert className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'programming-tools':
        return <Code2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
      default:
        return <Globe className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />;
    }
  };

  const getStageColor = (stage: SkillProficiencyStage) => {
    switch (stage) {
      case 'Project Experience':
        return 'text-[#22C55E]';
      case 'Foundational Knowledge':
        return 'text-[#22D3EE]';
      case 'Training Completed':
        return 'text-[#3B82F6]';
      case 'Currently Learning':
        return 'text-[#F59E0B]';
    }
  };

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
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#24334D]/80 bg-[#0D1628]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionHeading
              id="skills-heading"
              index="03. Technical Skills"
              title="Core Technical Foundations"
              subtitle="Grouped by domain and transparent learning stage — actual skills and project experience separated from planned WebAsha training."
            />
          </div>

          <MotionReveal
            y={8}
            className="flex flex-wrap items-center gap-2 lg:mb-12"
          >
            <div
              role="group"
              aria-label="Filter skills by experience stage"
              className="flex flex-wrap items-center gap-2"
            >
              {stageFilters.map((filter) => {
                const active = stageFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setStageFilter(filter.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#3B82F6] text-[#F8FAFC]'
                        : 'border border-[#24334D] bg-[#080D18] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        </div>

        <StaggerGrid
          key={stageFilter}
          staggerDelay={0.055}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => {
            const visibleItems =
              stageFilter === 'all'
                ? category.items
                : category.items.filter((item) => item.stage === stageFilter);

            if (visibleItems.length === 0) return null;

            return (
              <StaggerCard
                key={category.id}
                hoverLift
                className="flex flex-col rounded-2xl border border-[#24334D] bg-[#111D32] p-6 hover:border-[#22D3EE]/45 soc-card-glow"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#24334D] bg-[#080D18]">
                    {getCategoryIcon(category.id)}
                  </span>
                  <h3 className="text-lg font-semibold text-[#F8FAFC]">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                  {category.summary}
                </p>

                <ul className="divide-y divide-[#24334D]/80 border-t border-[#24334D]/80">
                  {visibleItems.map((item, idx) => (
                    <motion.li
                      key={item.name}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -4 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{
                        duration: 0.25,
                        delay: prefersReducedMotion ? 0 : idx * 0.03,
                        ease: SOC_EASE,
                      }}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[#F8FAFC]">
                        {item.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] shrink-0 ${getStageColor(
                          item.stage
                        )}`}
                      >
                        {item.stage}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        {/* Separated Planned & Completed Training Overview (distinct from project skills) */}
        <MotionReveal className="mt-8 rounded-2xl border border-[#24334D] bg-[#0D1628] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#24334D] pb-4 mb-4">
            <div>
              <p className="font-mono text-xs text-[#22D3EE]">
                {siteContent.trainingProgram.organization} · Planned &amp; Structured Training
              </p>
              <h3 className="mt-0.5 text-base sm:text-lg font-semibold text-[#F8FAFC]">
                Training Track Status (Separate from Project Skills)
              </h3>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Python project work in RDRS is separate from the unstarted WebAsha Python module.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {resolvedModules.map(({ mod, resolved }) => (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-[#24334D] bg-[#111D32] p-3.5"
              >
                <p className="text-sm font-semibold text-[#F8FAFC] leading-snug">
                  {mod.subject}
                </p>
                <div className="mt-3 space-y-1.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium ${getModuleBadgeClass(
                      resolved.effectiveStatus
                    )}`}
                  >
                    {getModuleIcon(resolved.effectiveStatus)}
                    <span>{resolved.statusLabel}</span>
                  </span>
                  {resolved.dateMeta && (
                    <p className="font-mono text-[11px] text-[#94A3B8] leading-snug">
                      {resolved.dateMeta}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};
