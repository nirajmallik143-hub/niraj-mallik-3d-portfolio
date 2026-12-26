import React, { Suspense, lazy, useState } from 'react';
import { RotateCcw, Smartphone } from 'lucide-react';
import {
  PIPELINE_STAGES,
  REDMI_TOOLS,
  type PerformanceMode,
} from '../data/portfolioData';
import { ErrorBoundary } from './ErrorBoundary';

const RedmiStudioCanvas = lazy(() =>
  import('./three/RedmiStudioCanvas').then((m) => ({ default: m.RedmiStudioCanvas }))
);

interface RedmiStudioSectionProps {
  performanceMode: PerformanceMode;
  reducedMotion: boolean;
}

export const RedmiStudioSection: React.FC<RedmiStudioSectionProps> = ({
  performanceMode,
  reducedMotion,
}) => {
  const [activeIndex, setActiveIndex] = useState(3); // Default to Code stage
  const [resetTrigger, setResetTrigger] = useState(0);
  const activeStage = PIPELINE_STAGES[activeIndex] ?? PIPELINE_STAGES[0];

  return (
    <section
      id="redmi-studio"
      className="border-b border-white/10 bg-[#08080C] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              Hardware &amp; Workflow · Model 23077RABDC · Android 13
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F4F4F6]">
              My development studio fits in my pocket.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#A4A4B2]">
            Mobile development turns hardware limitations into sharper engineering decisions: concise interfaces, resilient offline caching, and disciplined runtime performance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive 3D Redmi 12 Smartphone Stage */}
          <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0D0E14] lg:col-span-6 lg:min-h-[540px]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-[#A4A4B2]">
              <span className="inline-flex items-center gap-2 font-mono-data">
                <Smartphone className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                Xiaomi Redmi 12 · Drag 360°
              </span>
              <button
                type="button"
                onClick={() => setResetTrigger((n) => n + 1)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-xs text-[#D4D4DF] transition-colors hover:border-[#3B82F6]/60 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset View
              </button>
            </div>

            <div className="h-[420px] w-full flex-1 lg:h-[490px]">
              <ErrorBoundary
                fallback={
                  <div className="flex h-full items-center justify-center p-8 text-sm text-[#9A9AA8]">
                    3D smartphone view unavailable on this device.
                  </div>
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center p-8 text-sm text-[#9A9AA8]">
                      Loading Redmi 12 3D model…
                    </div>
                  }
                >
                  <RedmiStudioCanvas
                    activeStage={activeStage}
                    performanceMode={performanceMode}
                    reducedMotion={reducedMotion}
                    resetTrigger={resetTrigger}
                  />
                </Suspense>
              </ErrorBoundary>
            </div>
          </div>

          {/* Interactive 8-Stage Pipeline + Toolset */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <h3 className="text-sm font-medium text-[#D4D4DF]">
                Select a stage to update the smartphone display
              </h3>

              <div
                role="tablist"
                aria-label="Mobile development workflow stages"
                className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {PIPELINE_STAGES.map((stage, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndex(idx)}
                      className={`flex min-h-[44px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#3B82F6] bg-[#3B82F6]/15 text-white'
                          : 'border-white/10 bg-[#111118] text-[#A4A4B2] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="font-mono-data text-[11px] opacity-75">{stage.step}</span>
                      <span className="text-sm font-medium">{stage.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Detail */}
              <div
                role="tabpanel"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-white/12 bg-[#111118] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-2xl font-semibold text-[#F4F4F6]">
                    {activeStage.step}. {activeStage.label}
                  </h4>
                  <span className="font-mono-data text-xs text-[#A78BFA]">
                    {activeStage.mobileTool}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B4B4C2]">
                  {activeStage.summary}
                </p>
                <p className="mt-4 font-mono-data text-xs text-[#60A5FA]">
                  {activeStage.screenLine1} · {activeStage.screenLine2}
                </p>
              </div>
            </div>

            {/* Pocket Tool Index — clean hairline list (no pill clutter) */}
            <div className="border-t border-white/12 pt-6">
              <h3 className="text-sm font-medium text-[#D4D4DF]">Pocket development stack</h3>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                {REDMI_TOOLS.map((tool) => (
                  <div key={tool.name} className="border-b border-white/8 pb-2.5">
                    <dt className="text-sm font-medium text-[#F4F4F6]">{tool.name}</dt>
                    <dd className="text-xs text-[#8E8E9E]">{tool.category}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
