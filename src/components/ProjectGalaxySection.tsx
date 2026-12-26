import React, { Suspense, lazy, useMemo, useState } from 'react';
import { ArrowUpRight, Grid2X2, Orbit, Search, X } from 'lucide-react';
import {
  PROJECTS,
  type PerformanceMode,
  type ProjectItem,
  type ProjectStatus,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ErrorBoundary } from './ErrorBoundary';

const ProjectGalaxyCanvas = lazy(() =>
  import('./three/ProjectGalaxyCanvas').then((m) => ({ default: m.ProjectGalaxyCanvas }))
);

interface ProjectGalaxySectionProps {
  performanceMode: PerformanceMode;
  reducedMotion: boolean;
}

const STATUS_FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'Live',
  'Open Source',
  'Concept / Planned',
];

function renderProjectVisual(project: ProjectItem) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} visual`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  if (project.visualType === 'orbit') {
    return (
      <svg viewBox="0 0 400 240" className="h-full w-full bg-[#090B14]" aria-hidden="true">
        <circle cx="200" cy="120" r="34" fill="#111827" stroke="#3B82F6" strokeWidth="1.5" />
        <ellipse cx="200" cy="120" rx="126" ry="38" transform="rotate(-14 200 120)" fill="none" stroke="rgba(96,165,250,0.55)" strokeWidth="1.2" />
        <ellipse cx="200" cy="120" rx="92" ry="62" transform="rotate(24 200 120)" fill="none" stroke="rgba(139,92,246,0.45)" strokeWidth="1" />
        <circle cx="316" cy="92" r="6" fill="#60A5FA" />
        <circle cx="118" cy="156" r="4" fill="#A78BFA" />
        <text x="200" y="210" textAnchor="middle" fill="#9A9AA8" fontFamily="JetBrains Mono, monospace" fontSize="11">
          ORBITAL CONCEPT
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 240" className="h-full w-full bg-[#0A0C15]" aria-hidden="true">
      <defs>
        <pattern id="agriGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#agriGrid)" />
      <path d="M80 176 Q 150 96 200 132 T 320 74" fill="none" stroke="#60A5FA" strokeWidth="2" />
      <circle cx="150" cy="118" r="5" fill="#8B5CF6" />
      <circle cx="242" cy="114" r="5" fill="#3B82F6" />
      <circle cx="320" cy="74" r="6" fill="#F4F4F6" />
      <text x="200" y="210" textAnchor="middle" fill="#9A9AA8" fontFamily="JetBrains Mono, monospace" fontSize="11">
        AGRICULTURE CONCEPT
      </text>
    </svg>
  );
}

export const ProjectGalaxySection: React.FC<ProjectGalaxySectionProps> = ({
  performanceMode,
  reducedMotion,
}) => {
  const [viewMode, setViewMode] = useState<'galaxy' | 'grid'>('galaxy');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () => filterProjects(PROJECTS, statusFilter, query),
    [statusFilter, query]
  );

  const selectedProject =
    PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <section
      id="projects"
      className="border-b border-white/10 bg-[#07070A] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#60A5FA]">
              Project Galaxy · 7 Initiatives
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F4F6]">
              Explore live deployments, open source, and planned concepts.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Project view switch"
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-[#111118] p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'galaxy'}
                onClick={() => setViewMode('galaxy')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'galaxy'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-[#A4A4B2] hover:text-white'
                }`}
              >
                <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
                3D Orbit
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'grid'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-[#A4A4B2] hover:text-white'
                }`}
              >
                <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
                Grid View
              </button>
            </div>
          </div>
        </div>

        {/* Interactive 3D Planetary Navigation + Selected Inspector */}
        {viewMode === 'galaxy' && (
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0B0C12] lg:col-span-8 lg:min-h-[480px]">
              <div className="h-[380px] w-full flex-1 lg:h-[480px]">
                <ErrorBoundary
                  fallback={
                    <div className="flex h-full items-center justify-center p-6 text-sm text-[#9A9AA8]">
                      Use Grid View below to inspect all 7 projects.
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center p-6 text-sm text-[#9A9AA8]">
                        Loading 3D project galaxy…
                      </div>
                    }
                  >
                    <ProjectGalaxyCanvas
                      projects={PROJECTS}
                      selectedProjectId={selectedId}
                      onSelectProject={(project) => setSelectedId(project.id)}
                      performanceMode={performanceMode}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                </ErrorBoundary>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#07070A]/90 px-5 py-3 text-xs text-[#9A9AA8]">
                <span>Central core: Mallik Group · Drag to orbit, tap any planet</span>
                <span className="font-mono-data text-[#D4D4DF]">7 orbital bodies</span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#101017] p-6 lg:col-span-4">
              <div>
                <p className="text-xs text-[#9A9AA8]">
                  {selectedProject.category} · {selectedProject.status}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F4F6]">
                  {selectedProject.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B4B4C2]">
                  {selectedProject.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#8E8E9E]">
                  {selectedProject.detailNote}
                </p>
                <p className="mt-4 font-mono-data text-xs text-[#A78BFA]">
                  {selectedProject.technologies.join(' · ')}
                </p>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-xs text-[#8E8E9E]">Quick planet selector</p>
                  <div className="mt-3 flex flex-col gap-1">
                    {PROJECTS.map((p) => {
                      const active = p.id === selectedId;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSelectedId(p.id)}
                          className={`flex min-h-[40px] items-center justify-between rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                            active
                              ? 'bg-[#3B82F6]/18 text-white'
                              : 'text-[#9A9AA8] hover:bg-white/5 hover:text-[#F4F4F6]'
                          }`}
                        >
                          <span>{p.name}</span>
                          <span className="text-[11px] opacity-75">{p.status === 'Concept / Planned' ? 'Planned' : p.status}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalProject(selectedProject)}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-white/18 px-4 py-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#3B82F6]/60 hover:bg-white/5"
                >
                  Open details
                </button>
                {selectedProject.externalUrl && (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Visit link
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Accessible Project Grid & Filter Bar (always visible so users can browse without WebGL) */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              role="group"
              aria-label="Filter projects by status"
              className="flex flex-wrap items-center gap-1 rounded-full border border-white/12 bg-[#111118] p-1 w-fit"
            >
              {STATUS_FILTERS.map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#F4F4F6] text-[#0A0A0D]'
                        : 'text-[#A4A4B2] hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E9E]"
                aria-hidden="true"
              />
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or focus area…"
                className="min-h-[42px] w-full rounded-full border border-white/12 bg-[#111118] pl-10 pr-4 text-sm text-[#F4F4F6] placeholder-[#7B7B8B] transition-colors focus:border-[#3B82F6]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#101017] p-10 text-center">
              <p className="text-sm text-[#B4B4C2]">No projects match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setQuery('');
                }}
                className="mt-4 rounded-full border border-white/18 px-4 py-2 text-xs font-medium text-white hover:bg-white/5"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0F0F15] transition-colors hover:border-[#3B82F6]/50"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(project.id);
                      setModalProject(project);
                    }}
                    className="block aspect-[16/10] w-full overflow-hidden bg-[#0A0B10] text-left"
                    aria-label={`Open details for ${project.name}`}
                  >
                    {renderProjectVisual(project)}
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#9A9AA8]">
                        {project.category} · {project.status}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F4F6]">
                        {project.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A4A4B2]">
                        {project.description}
                      </p>
                      <p className="mt-4 font-mono-data text-[11px] text-[#8E8E9E]">
                        {project.technologies.join(' / ')}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(project.id);
                          setModalProject(project);
                        }}
                        className="text-xs font-medium text-[#D4D4DF] transition-colors hover:text-white"
                      >
                        Inspect note
                      </button>

                      {project.externalUrl ? (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                        >
                          Open live
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-[#7E7E8E]">Concept stage</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#101017] text-[#F4F4F6]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setModalProject(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-[#3B82F6]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#090B12]">
              {renderProjectVisual(modalProject)}
            </div>

            <div className="p-6 md:p-8">
              <p className="text-xs text-[#9A9AA8]">
                {modalProject.category} · {modalProject.status}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold text-white"
              >
                {modalProject.name}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#C4C4D2]">
                {modalProject.description}
              </p>
              <p className="mt-4 rounded-xl border border-white/10 bg-[#0A0A0F] p-4 text-sm text-[#9A9AA8]">
                {modalProject.detailNote}
              </p>
              <p className="mt-5 font-mono-data text-xs text-[#A78BFA]">
                {modalProject.technologies.join(' · ')}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {modalProject.externalUrl && (
                  <a
                    href={modalProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3B82F6] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Open external link
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/18 px-6 text-sm font-medium text-[#E4E4EA] transition-colors hover:bg-white/5"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
