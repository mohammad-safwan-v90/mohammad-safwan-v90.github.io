import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FolderGit2,
  Maximize2,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { siteContent } from '../content/siteContent';
import {
  ProjectCategory,
  ProjectItem,
  ProjectScreenshot,
} from '../types/portfolio';
import { MotionReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';
import { ProjectDiagram } from './ProjectDiagrams';
import { SectionHeading } from './SectionHeading';

interface ProjectsSectionProps {
  selectedProjectId: string | null;
  onSelectProject: (project: ProjectItem) => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

type CategoryFilter = 'all' | ProjectCategory;
type SortOption = 'featured' | 'completed' | 'alphabetical';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onOpenLightbox,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filterButtons: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'defensive-security', label: 'Defensive Security' },
    { id: 'offensive-security', label: 'AD Lab' },
    { id: 'development', label: 'Development' },
    { id: 'game-development', label: 'Game Dev' },
  ];

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = siteContent.projects.filter((project) => {
      const matchesCategory =
        categoryFilter === 'all' || project.category === categoryFilter;
      if (!matchesCategory) return false;

      if (!query) return true;
      const haystack = [
        project.title,
        project.subtitle,
        project.classification,
        project.description,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return 0;
      }
      if (sortBy === 'completed') {
        if (a.status !== b.status) return a.status === 'completed' ? -1 : 1;
        return 0;
      }
      return a.title.localeCompare(b.title);
    });
  }, [categoryFilter, searchQuery, sortBy]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  const resetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSortBy('featured');
  };

  const renderStatus = (project: ProjectItem) => {
    if (project.status === 'completed') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22C55E]">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.statusLabel}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F59E0B]">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{project.statusLabel}</span>
      </span>
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#24334D]/80 bg-[#080D18] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          index="02. Projects"
          title="Security & Development Projects"
          subtitle="Featured defensive cybersecurity engineering, ongoing Active Directory lab planning, and foundational software builds."
        />

        {/* Search, Filter, and Sort Controls */}
        <MotionReveal
          y={10}
          className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#24334D] bg-[#0D1628] p-4 sm:p-5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects (e.g., RDRS, Python, AD, Java)..."
                aria-label="Search projects"
                className="w-full rounded-lg border border-[#24334D] bg-[#080D18] py-2.5 pl-10 pr-4 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <SlidersHorizontal
                className="h-4 w-4 text-[#94A3B8] shrink-0"
                aria-hidden="true"
              />
              <label htmlFor="project-sort" className="text-xs text-[#94A3B8]">
                Sort:
              </label>
              <select
                id="project-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-[#24334D] bg-[#080D18] px-3 py-2 text-xs font-medium text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="completed">Completed First</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {filterButtons.map((btn) => {
              const active = categoryFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setCategoryFilter(btn.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3B82F6] text-[#F8FAFC]'
                      : 'border border-[#24334D] bg-[#080D18] text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <MotionReveal className="rounded-2xl border border-[#24334D] bg-[#0D1628] p-10 text-center">
            <p className="text-base font-semibold text-[#F8FAFC]">
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Try clearing your search term or switching back to All Projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB]"
            >
              Reset Filters
            </button>
          </MotionReveal>
        )}

        {/* Featured Cybersecurity Projects */}
        {featuredProjects.length > 0 && (
          <StaggerGrid
            key={`featured-${categoryFilter}-${sortBy}`}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
          >
            {featuredProjects.map((project) => (
              <StaggerCard key={project.id} hoverLift className="flex">
                <article className="flex w-full flex-col justify-between rounded-2xl border border-[#24334D] bg-[#111D32] p-6 transition-colors hover:border-[#22D3EE]/55 soc-card-glow">
                  <div className="space-y-5">
                    {/* Unboxed Kicker + Explicit Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#22D3EE]">
                        {project.classification}
                      </span>
                      {renderStatus(project)}
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#F8FAFC] text-balance">
                        {project.title}
                      </h3>
                      {project.contextNote && (
                        <p className="mt-1.5 font-mono text-xs text-[#94A3B8]">
                          {project.contextNote}
                        </p>
                      )}
                    </div>

                    {/* Screenshot or Architectural Schematic */}
                    {project.screenshots.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(project.screenshots, 0)}
                        className="group relative block w-full overflow-hidden rounded-xl border border-[#24334D] bg-[#080D18] text-left"
                      >
                        <img
                          src={project.screenshots[0].src}
                          alt={project.screenshots[0].alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                        <span className="flex items-center justify-between px-3 py-2 text-xs text-[#CBD5E1]">
                          <span>{project.screenshots[0].caption}</span>
                          <Maximize2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        </span>
                      </button>
                    ) : (
                      project.diagramType && <ProjectDiagram type={project.diagramType} />
                    )}

                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Contextual Key Facts */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-[#24334D] bg-[#0D1628] p-3.5"
                        >
                          <p className="font-mono text-[11px] text-[#94A3B8]">
                            {metric.label}
                          </p>
                          <p className="mt-0.5 font-mono text-sm font-semibold text-[#F8FAFC] tabular-nums">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#94A3B8] leading-snug">
                            {metric.context}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Highlights / Planned Scenarios */}
                    <div>
                      <p className="mb-2 font-mono text-xs font-medium text-[#94A3B8]">
                        {project.id === 'nexora-systems'
                          ? 'Key Scope & Planned Scenarios'
                          : 'Implemented Capabilities'}
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#CBD5E1]">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#24334D] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#24334D] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.repositoryUrl?.trim() && (
                      <a
                        href={project.repositoryUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open GitHub repository for ${project.shortTitle} (opens in new tab)`}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={project.demoNote}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2.5 text-xs font-semibold text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        )}

        {/* Secondary Development Projects */}
        {secondaryProjects.length > 0 && (
          <div className="mt-10">
            <MotionReveal className="mb-4 flex items-center gap-3">
              <h3 className="text-lg font-semibold text-[#F8FAFC]">
                Additional Development Projects
              </h3>
              <span className="h-px flex-1 bg-[#24334D]" aria-hidden="true" />
            </MotionReveal>

            <StaggerGrid
              key={`secondary-${categoryFilter}-${sortBy}`}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {secondaryProjects.map((project) => (
                <StaggerCard key={project.id} hoverLift className="flex">
                  <article className="flex w-full flex-col justify-between rounded-xl border border-[#24334D] bg-[#0D1628] p-5 hover:border-[#22D3EE]/50 soc-card-glow">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-mono text-[#94A3B8]">
                          {project.classification}
                        </span>
                        {renderStatus(project)}
                      </div>

                      <h4 className="text-lg font-semibold text-[#F8FAFC]">
                        {project.title}
                      </h4>
                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#24334D] bg-[#080D18] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#24334D] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:text-[#F8FAFC] transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.repositoryUrl?.trim() && (
                        <a
                          href={project.repositoryUrl.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open GitHub repository for ${project.shortTitle} (opens in new tab)`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#24334D] bg-[#080D18] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                          <span>GitHub Repository</span>
                        </a>
                      )}
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        )}
      </div>
    </section>
  );
};
