import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MISSION_CONTROL_2027,
  WRAPPED_2026,
  WRAPPED_INTEGRATIONS,
  type MissionStatus,
} from '../data/portfolioData';
import { filterMissionItems, getMissionCounts } from '../utils/portfolioLogic';

interface WrappedAndMissionSectionProps {
  reducedMotion: boolean;
}

const MISSION_FILTERS: Array<'All' | MissionStatus> = [
  'All',
  'Completed',
  'In Progress',
  'Planned',
];

function AnimatedCounter({
  value,
  suffix,
  decimals,
  active,
  reducedMotion,
}: {
  value: number;
  suffix: string;
  decimals: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion || !active) {
      if (reducedMotion) setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, active, reducedMotion]);

  return (
    <span className="font-mono-data">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export const WrappedAndMissionSection: React.FC<WrappedAndMissionSectionProps> = ({
  reducedMotion,
}) => {
  const [hasEntered, setHasEntered] = useState(false);
  const [missionFilter, setMissionFilter] = useState<'All' | MissionStatus>('All');
  const wrappedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrappedRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const counts = useMemo(() => getMissionCounts(MISSION_CONTROL_2027), []);
  const visibleMissions = useMemo(
    () => filterMissionItems(MISSION_CONTROL_2027, missionFilter),
    [missionFilter]
  );

  return (
    <section
      id="mission-control"
      className="border-b border-black/10 bg-[#ECECE8] px-5 py-20 text-[#121216] md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* 2026 AI Studio Wrapped */}
        <div ref={wrappedRef} className="pb-16">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#52525C]">
                2026 AI Studio Wrapped · Historical Figures
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#121216]">
                A focused year of iterative building.
              </h2>
            </div>
            <p className="text-sm text-[#52525C]">
              Integrations: {WRAPPED_INTEGRATIONS.join(' · ')}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-y border-black/12 py-10 md:grid-cols-3">
            {WRAPPED_2026.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[clamp(2.8rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.03em] text-[#121216]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    active={hasEntered}
                    reducedMotion={reducedMotion}
                  />
                </p>
                <p className="mt-3 text-base font-medium text-[#121216]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#5E5E68]">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2027 Mission Control */}
        <div className="pt-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#52525C]">
                2027 Mission Control
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#121216]">
                Roadmap grounded in actual project status.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter 2027 mission control items"
              className="flex flex-wrap items-center gap-1 rounded-full border border-black/12 bg-white p-1 w-fit"
            >
              {MISSION_FILTERS.map((status) => {
                const active = missionFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMissionFilter(status)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#121216] text-white'
                        : 'text-[#52525C] hover:text-[#121216]'
                    }`}
                  >
                    {status} ({counts[status]})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-black/12 bg-white">
            <div className="divide-y divide-black/10">
              {visibleMissions.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-3 px-6 py-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="md:col-span-3">
                    <p className="text-xs font-medium text-[#52525C]">{item.track}</p>
                    <p className="mt-0.5 font-mono-data text-[11px] text-[#6E6E78]">{item.horizon}</p>
                  </div>
                  <div className="md:col-span-7">
                    <h3 className="font-display text-lg font-semibold text-[#121216]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#52525C]">{item.notes}</p>
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <span
                      className={`text-xs font-semibold ${
                        item.status === 'Completed'
                          ? 'text-[#1D4ED8]'
                          : item.status === 'In Progress'
                          ? 'text-[#6D28D9]'
                          : 'text-[#52525C]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
