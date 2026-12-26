import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/15 ${className}`}
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowGuide(true)}
          className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/15 ${className}`}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Install App
        </button>

        {showGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="relative w-full max-w-sm rounded-2xl border border-white/12 bg-[#111118] p-6 text-[#F4F4F6]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close installation guide"
                onClick={() => setShowGuide(false)}
                className="absolute right-4 top-4 rounded-full p-2 text-[#9A9AA8] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <h3 id="ios-install-title" className="font-display text-lg font-semibold">
                Add to Home Screen
              </h3>
              <ol className="mt-4 space-y-2 text-sm leading-relaxed text-[#9A9AA8]">
                <li>1. Tap the Share button in Safari.</li>
                <li>2. Scroll down and select Add to Home Screen.</li>
                <li>3. Confirm to launch Niraj Mallik as a standalone app.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-6 w-full rounded-full bg-[#3B82F6] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
