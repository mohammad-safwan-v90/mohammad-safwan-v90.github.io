import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  FileSearch,
  FlaskConical,
  Search,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { LabCategory } from '../types/portfolio';
import { MotionReveal, SOC_EASE } from './MotionPrimitives';
import { SectionHeading } from './SectionHeading';

export const LabsSection: React.FC = () => {
  const { labs } = siteContent;
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'all' | LabCategory>('all');
  const [query, setQuery] = useState('');
  const [expandedLabId, setExpandedLabId] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.entries.filter((entry) => {
      const catMatch =
        selectedCategory === 'all' || entry.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        entry.title,
        entry.category,
        entry.objective,
        ...entry.tools,
        ...(entry.mitreAttack || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [labs.entries, query, selectedCategory]);

  return (
    <section
      id="labs"
      aria-labelledby="labs-heading"
      className="border-b border-[#24334D]/80 bg-[#0D1628]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="labs-heading"
          index="05. Practical Labs"
          title={labs.heading}
          subtitle={labs.subheading}
        />

        {/* Search & Category Filter Controls */}
        <MotionReveal
          y={10}
          className="mb-8 space-y-4 rounded-2xl border border-[#24334D] bg-[#111D32] p-4 sm:p-5"
        >
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter labs by topic, tool, or MITRE ID..."
              aria-label="Search security labs"
              className="w-full rounded-lg border border-[#24334D] bg-[#080D18] py-2.5 pl-10 pr-4 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#22D3EE] focus:outline-none"
            />
          </div>

          <div
            role="group"
            aria-label="Security lab categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#3B82F6] text-[#F8FAFC]'
                  : 'border border-[#24334D] bg-[#080D18] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC]'
              }`}
            >
              All Categories
            </button>
            {labs.plannedCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3B82F6] text-[#F8FAFC]'
                      : 'border border-[#24334D] bg-[#080D18] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Honest Empty State when no completed labs have been published yet */}
        {labs.entries.length === 0 ? (
          <MotionReveal className="rounded-2xl border border-[#24334D] bg-[#111D32] p-6 sm:p-10">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/40 bg-[#080D18]">
                <FlaskConical
                  className="h-6 w-6 text-[#22D3EE]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#F8FAFC]">
                {labs.emptyStateTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {labs.emptyStateDescription}
              </p>

              <div className="mt-8 border-t border-[#24334D] pt-6 text-left">
                <p className="mb-3 font-mono text-xs text-[#22D3EE]">
                  Focus Domains Prepared for Upcoming Write-Ups
                  {selectedCategory !== 'all' ? ` (Selected: ${selectedCategory})` : ''}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {labs.plannedCategories.map((cat) => {
                    const isHighlighted = selectedCategory === cat;
                    return (
                      <div
                        key={cat}
                        className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors ${
                          isHighlighted
                            ? 'border-[#22D3EE] bg-[#0D1628] text-[#F8FAFC]'
                            : 'border-[#24334D] bg-[#080D18] text-[#CBD5E1]'
                        }`}
                      >
                        {cat}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </MotionReveal>
        ) : filteredEntries.length === 0 ? (
          <MotionReveal className="rounded-2xl border border-[#24334D] bg-[#111D32] p-8 text-center">
            <FileSearch
              className="mx-auto mb-3 h-6 w-6 text-[#94A3B8]"
              aria-hidden="true"
            />
            <p className="text-base font-semibold text-[#F8FAFC]">
              No matching lab write-ups found
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setQuery('');
              }}
              className="mt-4 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#F8FAFC]"
            >
              Clear Lab Filters
            </button>
          </MotionReveal>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => {
              const isOpen = expandedLabId === entry.id;
              return (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-[#24334D] bg-[#111D32] overflow-hidden soc-card-glow"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedLabId(isOpen ? null : entry.id)
                    }
                    className="flex w-full items-start justify-between gap-4 p-6 text-left hover:bg-[#0D1628]/60 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#94A3B8]">
                        <span className="text-[#22D3EE]">{entry.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#22C55E]">
                          {entry.verificationStatus}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                        {entry.title}
                      </h3>
                      <p className="text-sm text-[#94A3B8]">{entry.objective}</p>
                    </div>
                    <span className="mt-1 shrink-0 text-[#22D3EE]">
                      {isOpen ? (
                        <ChevronUp className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: SOC_EASE }}
                        className="overflow-hidden border-t border-[#24334D] bg-[#0D1628]"
                      >
                        <div className="p-6 space-y-5 text-sm text-[#CBD5E1]">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                                Environment
                              </h4>
                              <p>{entry.environment}</p>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                                Tools Used
                              </h4>
                              <p>{entry.tools.join(' · ')}</p>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                              Methodology
                            </h4>
                            <ul className="space-y-1">
                              {entry.methodology.map((m, i) => (
                                <li key={i}>· {m}</li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                              Observations &amp; Evidence
                            </h4>
                            <ul className="space-y-1">
                              {entry.observations.map((o, i) => (
                                <li key={i}>· {o}</li>
                              ))}
                              {entry.evidence.map((ev, i) => (
                                <li key={`ev-${i}`} className="font-mono text-xs text-[#94A3B8]">
                                  Evidence: {ev}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                                Lessons Learned
                              </h4>
                              <ul className="space-y-1">
                                {entry.lessonsLearned.map((l, i) => (
                                  <li key={i}>· {l}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                                Remediation
                              </h4>
                              <ul className="space-y-1">
                                {entry.remediation.map((r, i) => (
                                  <li key={i}>· {r}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {entry.mitreAttack && entry.mitreAttack.length > 0 && (
                            <div>
                              <h4 className="font-mono text-xs text-[#22D3EE] mb-1.5">
                                MITRE ATT&amp;CK Mapping
                              </h4>
                              <p className="font-mono text-xs text-[#F8FAFC]">
                                {entry.mitreAttack.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
