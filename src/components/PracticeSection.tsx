import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/portfolioData';

export const PracticeSection: React.FC = () => {
  return (
    <section
      id="practice"
      className="border-b border-white/10 bg-[#0F0F15] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Founder Portrait Placeholder — explicitly non-photographic */}
          <div className="lg:col-span-4">
            <figure className="overflow-hidden rounded-2xl border border-white/12 bg-[#0A0A0F]">
              <div className="relative flex aspect-[3/4] flex-col justify-between p-6">
                <svg
                  viewBox="0 0 360 420"
                  role="img"
                  aria-label="Editorial geometric monogram placeholder for founder portrait"
                  className="h-full w-full"
                >
                  <defs>
                    <linearGradient id="portraitGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#121420" />
                      <stop offset="100%" stopColor="#09090D" />
                    </linearGradient>
                  </defs>
                  <rect width="360" height="420" fill="url(#portraitGrad)" />
                  <circle cx="180" cy="190" r="118" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <circle cx="180" cy="190" r="82" fill="none" stroke="rgba(59,130,246,0.45)" strokeWidth="1.2" />
                  <ellipse cx="180" cy="190" rx="134" ry="42" transform="rotate(-18 180 190)" fill="none" stroke="rgba(139,92,246,0.45)" strokeWidth="1" />
                  <line x1="60" y1="190" x2="300" y2="190" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <line x1="180" y1="54" x2="180" y2="326" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <text
                    x="180"
                    y="206"
                    textAnchor="middle"
                    fill="#F4F4F6"
                    fontFamily="Archivo, sans-serif"
                    fontWeight="600"
                    fontSize="52"
                    letterSpacing="-2"
                  >
                    NM
                  </text>
                  <text
                    x="180"
                    y="376"
                    textAnchor="middle"
                    fill="#9A9AA8"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="11"
                    letterSpacing="2"
                  >
                    FOUNDER PORTRAIT PLACEHOLDER
                  </text>
                </svg>
              </div>
              <figcaption className="border-t border-white/10 px-5 py-3.5 text-xs text-[#9A9AA8]">
                Niraj Mallik · Editorial placeholder — no invented photograph used.
              </figcaption>
            </figure>
          </div>

          {/* Biography & Philosophy */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div>
              <p className="text-xs font-medium tracking-[0.06em] text-[#60A5FA]">
                Practice &amp; Perspective
              </p>

              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F4F6]">
                The journey of building beyond limitations.
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 text-base leading-relaxed text-[#B4B4C2] md:grid-cols-2">
                <p>
                  Niraj Mallik is an independent developer and the Founder of Mallik Group who creates software, AI applications, 3D web experiences, and practical automation systems directly from an Android smartphone.
                </p>
                <p>
                  Instead of waiting for desktop workstations or ideal circumstances, he treats mobile constraints as a design discipline — shaping lightweight, open-source, humanity-first tools built to run smoothly in the real world.
                </p>
              </div>
            </div>

            {/* 6 Editorial Philosophy Pillars */}
            <div className="mt-14 border-t border-white/12 pt-8">
              <h3 className="text-sm font-medium text-[#D4D4DF]">Development philosophy</h3>
              <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="border-t border-white/10 pt-4">
                    <span className="font-mono-data text-xs text-[#8E8E9E]">{pillar.index}</span>
                    <h4 className="mt-2 font-display text-lg font-medium text-[#F4F4F6]">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9A9AA8]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Atelier-inspired editorial marquee divider */}
      <div className="mt-20 overflow-hidden border-y border-white/10 py-4" aria-hidden="true">
        <div className="marquee-track text-sm text-[#8E8E9E]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 pr-8">
              <span>Problem → Solve → Success</span>
              <span>·</span>
              <span>Think = Do.</span>
              <span>·</span>
              <span>Xiaomi Redmi 12 · 23077RABDC</span>
              <span>·</span>
              <span>Mallik Group</span>
              <span>·</span>
              <span>Humanity-First Engineering</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
