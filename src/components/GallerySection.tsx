import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/portfolioData';

function renderCustomPlate(type: GalleryItem['customArt']) {
  if (type === 'redmi-studio') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0B0D14] p-6">
        <div className="flex items-center justify-between font-mono-data text-[11px] text-[#9A9AA8]">
          <span>MODEL 23077RABDC</span>
          <span>ANDROID 13</span>
        </div>
        <div className="my-auto flex flex-col items-center py-4">
          <div className="flex h-36 w-20 flex-col justify-between rounded-2xl border border-white/25 bg-[#121624] p-2">
            <div className="mx-auto h-1.5 w-1.5 rounded-full bg-white/40" />
            <div className="space-y-1">
              <div className="h-1 w-full rounded bg-[#3B82F6]" />
              <div className="h-1 w-3/4 rounded bg-[#8B5CF6]" />
              <div className="h-1 w-1/2 rounded bg-white/30" />
            </div>
            <div className="mx-auto h-0.5 w-6 rounded bg-white/30" />
          </div>
        </div>
        <p className="font-mono-data text-[11px] text-[#60A5FA]">
          Termux · Acode · Pydroid 3
        </p>
      </div>
    );
  }

  if (type === 'python-dev') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#090C14] p-6">
        <div className="flex items-center justify-between font-mono-data text-[11px] text-[#8E8E9E]">
          <span>solver.py</span>
          <span>Pydroid 3</span>
        </div>
        <pre className="my-auto overflow-hidden font-mono-data text-xs leading-relaxed text-[#D4D4DF]">
          {`def solve(problem):\n  research = inspect(problem)\n  build = prototype(research)\n  return verify(build)\n\n# THINK = DO.`}
        </pre>
        <p className="font-mono-data text-[11px] text-[#A78BFA]">
          Python automation &amp; logic study
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0C12] p-6">
      <div className="flex items-center justify-between font-mono-data text-[11px] text-[#8E8E9E]">
        <span>open-source</span>
        <span>Git · CLI</span>
      </div>
      <svg viewBox="0 0 320 120" className="my-auto w-full" aria-hidden="true">
        <line x1="20" y1="60" x2="300" y2="60" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
        <path d="M80 60 C 110 60, 110 24, 150 24 L 210 24 C 245 24, 245 60, 275 60" fill="none" stroke="#3B82F6" strokeWidth="2" />
        <path d="M120 60 C 145 60, 145 96, 180 96 L 230 96" fill="none" stroke="#8B5CF6" strokeWidth="2" />
        {[40, 80, 150, 210, 275].map((cx) => (
          <circle key={cx} cx={cx} cy={cx === 150 || cx === 210 ? 24 : 60} r="5" fill="#F4F4F6" />
        ))}
        <circle cx="180" cy="96" r="5" fill="#A78BFA" />
        <circle cx="230" cy="96" r="5" fill="#A78BFA" />
      </svg>
      <p className="font-mono-data text-[11px] text-[#60A5FA]">
        Mallikgroup-for-Humanity
      </p>
    </div>
  );
}

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="border-b border-white/10 bg-[#08080B] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#9A9AA8]">
              Visual Monograph · 09 Plates
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F4F6]">
              Studies across code, hardware, and imagination.
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-[#9A9AA8]">
            Nine editorial plates pairing generated visual studies with schematic diagrams. Zero fabricated personal photographs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#101016] text-left transition-colors hover:border-[#3B82F6]/55 ${item.aspectClass}`}
              aria-label={`Open gallery plate ${item.number}: ${item.title}`}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                renderCustomPlate(item.customArt)
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono-data text-[11px] text-[#C4C4D2]">
                    {item.number} · {item.subject}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-medium text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050508]/96 p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs text-[#A4A4B2]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-data">
              Plate {activeItem.number} / 09 · {activeItem.subject}
            </span>
            <button
              type="button"
              aria-label="Close gallery viewer"
              onClick={() => setLightboxIndex(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative mx-auto my-6 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-[#0B0C12]"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.image ? (
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-full object-contain"
              />
            ) : (
              <div className="h-[52vh] w-full max-w-xl">
                {renderCustomPlate(activeItem.customArt)}
              </div>
            )}

            <button
              type="button"
              aria-label="Previous gallery plate"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                )
              }
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/70 text-white transition-colors hover:bg-[#3B82F6]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next gallery plate"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
              }
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/70 text-white transition-colors hover:bg-[#3B82F6]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mx-auto flex w-full max-w-5xl flex-col gap-2 text-center md:flex-row md:items-baseline md:justify-between md:text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="lightbox-title" className="font-display text-2xl font-semibold text-white">
              {activeItem.title}
            </h3>
            <p className="max-w-xl text-sm text-[#A4A4B2]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
};
