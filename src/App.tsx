import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { type PerformanceMode } from './data/portfolioData';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PracticeSection } from './components/PracticeSection';
import { RedmiStudioSection } from './components/RedmiStudioSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { ProjectGalaxySection } from './components/ProjectGalaxySection';
import { ResearchEcosystemSection } from './components/ResearchEcosystemSection';
import { WrappedAndMissionSection } from './components/WrappedAndMissionSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooterSection } from './components/ContactFooterSection';

const PERF_STORAGE_KEY = 'niraj-portfolio-perf-mode';

function readInitialMode(): PerformanceMode {
  try {
    const saved = window.localStorage.getItem(PERF_STORAGE_KEY);
    if (saved === 'balanced' || saved === 'redmi-saver' || saved === 'static-2d') {
      return saved;
    }
  } catch {
    // Ignore storage restriction
  }
  // Automatically favor Redmi 12 Saver mode on low-memory or small-screen devices
  if (typeof navigator !== 'undefined') {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (typeof mem === 'number' && mem <= 4) {
      return 'redmi-saver';
    }
  }
  return 'balanced';
}

export function App() {
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>(readInitialMode);
  const [reducedMotion, setReducedMotion] = useState(false);
  const isOnline = useOnlineStatus();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleModeChange = (mode: PerformanceMode) => {
    setPerformanceMode(mode);
    try {
      window.localStorage.setItem(PERF_STORAGE_KEY, mode);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F6]" data-perf-mode={performanceMode}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection
          performanceMode={performanceMode}
          onPerformanceModeChange={handleModeChange}
          reducedMotion={reducedMotion}
        />
        <PracticeSection />
        <RedmiStudioSection
          performanceMode={performanceMode}
          reducedMotion={reducedMotion}
        />
        <DisciplinesSection />
        <ProjectGalaxySection
          performanceMode={performanceMode}
          reducedMotion={reducedMotion}
        />
        <ResearchEcosystemSection />
        <WrappedAndMissionSection reducedMotion={reducedMotion} />
        <GallerySection />
      </main>

      <ContactFooterSection />

      {!isOnline && (
        <div
          role="status"
          className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12121A] px-4 py-2 text-xs font-medium text-[#F4F4F6]"
        >
          <WifiOff className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
          Offline mode — serving cached portfolio shell
        </div>
      )}
    </div>
  );
}

export default App;
