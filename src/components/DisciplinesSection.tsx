import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DISCIPLINES } from '../data/portfolioData';

export const DisciplinesSection: React.FC = () => {
  return (
    <section
      id="disciplines"
      className="border-b border-black/10 bg-[#F4F4F1] px-5 py-20 text-[#121216] md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#52525C]">
              Core Disciplines
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#121216]">
              Four pillars of calm, capable engineering.
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-[#52525C]">
            Editorial clarity meets technical execution across AI, mobile-first software, interactive 3D architecture, and open humanity-focused systems.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DISCIPLINES.map((item) => (
            <article
              key={item.index}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/12 bg-white transition-colors hover:border-[#3B82F6]/50"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#12131A]">
                {item.image && (
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <span className="font-mono-data text-sm opacity-90">{item.index}</span>
                  <span className="text-xs opacity-85">{item.subtitle}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#121216]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A54]">
                    {item.description}
                  </p>
                  <p className="mt-5 text-xs text-[#646470]">
                    {item.capabilities.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 border-t border-black/10 pt-4">
                  <a
                    href={item.targetSection}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#121216] transition-colors hover:text-[#2563EB]"
                  >
                    Explore related work
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
