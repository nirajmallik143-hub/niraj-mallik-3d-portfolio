import React, { Suspense, lazy } from 'react';
import { ArrowDownRight } from 'lucide-react';
import {
  GENERATED_MEDIA,
  VERIFIED_LINKS,
  type PerformanceMode,
} from '../data/portfolioData';
import { ErrorBoundary } from './ErrorBoundary';

const HeroPlanetCanvas = lazy(() =>
  import('./three/HeroPlanetCanvas').then((m) => ({ default: m.HeroPlanetCanvas }))
);

interface HeroSectionProps {
  performanceMode: PerformanceMode;
  onPerformanceModeChange: (mode: PerformanceMode) => void;
  reducedMotion: boolean;
}

const MODE_OPTIONS: Array<{ id: PerformanceMode; label: string }> = [
  { id: 'balanced', label: 'Balanced 3D' },
  { id: 'redmi-saver', label: 'Redmi 12 Saver' },
  { id: 'static-2d', label: '2D Fallback' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  performanceMode,
  onPerformanceModeChange,
  reducedMotion,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#07070A] px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16"
    >
      {/* Subtle non-neon ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,rgba(139,92,246,0.06)_45%,transparent_72%)]"
      />

      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left typographic anchor */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-6">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#9A9AA8]">
                Founder of Mallik Group · Independent Developer · Open Source Innovator
              </p>

              <h1 className="mt-6 font-display text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#F4F4F6]">
                Niraj Mallik
              </h1>

              <p className="mt-4 font-editorial text-[clamp(1.75rem,3vw,2.65rem)] italic leading-[1.12] text-[#D7DAF5]">
                Building technology for humanity — directly from a smartphone.
              </p>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#A4A4B2]">
                An independent AI builder and software engineer turning constraints into systems. Creating 3D web experiences, applied AI apps, and open-source tools on a Xiaomi Redmi 12.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0"
                >
                  Discover Projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#practice"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/18 px-6 py-2.5 text-sm font-medium text-[#F4F4F6] transition-colors hover:border-white/35 hover:bg-white/5 whitespace-nowrap shrink-0"
                >
                  Explore My Journey
                </a>
                <a
                  href={VERIFIED_LINKS.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-[#A4A4B2] transition-colors hover:text-[#F4F4F6] whitespace-nowrap shrink-0"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>

            <blockquote className="mt-10 border-t border-white/10 pt-6">
              <p className="font-editorial text-xl italic text-[#E4E4EA]">
                “A single sheet of paper cannot decide my future.”
              </p>
              <footer className="mt-2 text-xs text-[#8E8E9E]">
                “I create what I imagine, directly from my Redmi 12 smartphone.”
              </footer>
            </blockquote>
          </div>

          {/* Right interactive 3D digital planet viewport */}
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0B0C12] lg:col-span-6 lg:min-h-[540px]">
            <div className="h-[360px] w-full sm:h-[440px] lg:h-full">
              <ErrorBoundary
                fallback={
                  <img
                    src={GENERATED_MEDIA.planetaryInterfaceImg}
                    alt="Sculpted digital planet with orbital telemetry rings"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                }
              >
                <Suspense
                  fallback={
                    <img
                      src={GENERATED_MEDIA.planetaryInterfaceImg}
                      alt="Loading interactive 3D digital planet"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover opacity-70"
                    />
                  }
                >
                  <HeroPlanetCanvas
                    performanceMode={performanceMode}
                    reducedMotion={reducedMotion}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
            <div className="pointer-events-none flex items-center justify-between border-t border-white/10 bg-[#07070A]/85 px-5 py-3 text-xs text-[#9A9AA8]">
              <span>Interactive 3D Planet · Drag to rotate</span>
              <span className="font-mono-data text-[#D4D4DF]">From Redmi 12 to Universe</span>
            </div>
          </div>
        </div>

        {/* Full-width philosophy & rendering control strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 md:grid-cols-12 md:items-center">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-xs text-[#8E8E9E]">Core Method</p>
              <p className="mt-1 font-display text-base font-medium text-[#F4F4F6]">
                Problem → Solve → Success
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8E8E9E]">Equation</p>
              <p className="mt-1 font-mono-data text-base font-medium text-[#60A5FA]">
                P &gt; S = SUCCESS
              </p>
            </div>
            <div>
              <p className="text-xs text-[#8E8E9E]">Execution Rule</p>
              <p className="mt-1 font-display text-base font-medium text-[#F4F4F6]">
                Think = Do.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:col-span-5 md:items-end">
            <span className="text-xs text-[#8E8E9E]">Rendering mode for your device</span>
            <div
              role="group"
              aria-label="3D rendering performance mode"
              className="inline-flex w-fit items-center gap-1 rounded-full border border-white/12 bg-[#111118] p-1"
            >
              {MODE_OPTIONS.map((opt) => {
                const active = performanceMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onPerformanceModeChange(opt.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-[#A4A4B2] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
