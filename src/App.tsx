import React, { useState, Suspense, lazy } from 'react';
import { SmoothScrollProvider } from './animations/SmoothScrollProvider';
import { CinematicOpening } from './cinematic/CinematicOpening';
import { CustomCursor } from './animations/CustomCursor';
import { ScrollProgressBar } from './animations/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { ChapterIdentity } from './chapters/ChapterIdentity';
import { ChapterJourney } from './chapters/ChapterJourney';
import { ChapterMind } from './chapters/ChapterMind';
import { ChapterCreations } from './chapters/ChapterCreations';
import { ChapterVision } from './chapters/ChapterVision';
import { ChapterConnection } from './chapters/ChapterConnection';
import { FooterSection } from './sections/FooterSection';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const CinematicStage3D = lazy(() =>
  import('./cinematic/CinematicStage3D').then((m) => ({ default: m.CinematicStage3D }))
);

export const App: React.FC = () => {
  const [, setCinematicComplete] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [forcePlayIntro, setForcePlayIntro] = useState(false);

  const handleReplayIntro = () => {
    setForcePlayIntro(true);
    setIntroKey((k) => k + 1);
  };

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-[#09090B] text-white font-sans selection:bg-red-600/30 selection:text-white overflow-x-clip">
        {/* Persistent Fullscreen WebGL 3D Stage */}
        <Suspense fallback={null}>
          <CinematicStage3D />
        </Suspense>

        {/* Cinematic Opening Sequence (4-Scene Film Intro) */}
        <CinematicOpening
          key={introKey}
          forcePlay={forcePlayIntro}
          onComplete={() => {
            setCinematicComplete(true);
            setForcePlayIntro(false);
            setTimeout(() => {
              ScrollTrigger.refresh();
            }, 100);
          }}
        />

        {/* Custom Magnetic Desktop Cursor */}
        <CustomCursor />

        {/* Global Animated Scroll Progress Indicator */}
        <ScrollProgressBar />

        {/* Cinema Director's HUD Navigation */}
        <Navbar onReplayIntro={handleReplayIntro} />

        {/* The 6 Experimental Cinematic Chapters */}
        <main className="relative z-10">
          <ChapterIdentity />
          <ChapterJourney />
          <ChapterMind />
          <ChapterCreations />
          <ChapterVision />
          <ChapterConnection onReplayIntro={handleReplayIntro} />
        </main>

        {/* Closing Credits Footer */}
        <FooterSection />
      </div>
    </SmoothScrollProvider>
  );
};

export default App;
