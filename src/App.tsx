import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';
import { RoyalCanvas } from './components/RoyalCanvas';
import { HeroSection } from './components/HeroSection';
import { FamilySection } from './components/FamilySection';
import { ScratchRevealSection } from './components/ScratchRevealSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { FamilyMessageSection } from './components/FamilyMessageSection';
import { FamilyDetailsSection } from './components/FamilyDetailsSection';
import { FooterSection } from './components/FooterSection';
import { royalAudio } from './utils/royalAudio';

export function App() {
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const autoStartedRef = useRef(false);

  // Preload custom audio, attempt autoplay on load, and retry on any guest interaction
  useEffect(() => {
    royalAudio.preload();

    let attemptInFlight = false;
    let lastPassiveAttempt = 0;

    const cleanup = () => {
      window.removeEventListener('click', handleGesture, true);
      window.removeEventListener('touchend', handleGesture, true);
      window.removeEventListener('touchstart', handlePassiveGesture, true);
      window.removeEventListener('scroll', handlePassiveGesture, true);
      window.removeEventListener('wheel', handlePassiveGesture, true);
      window.removeEventListener('keydown', handleGesture, true);
    };

    const tryStart = () => {
      if (autoStartedRef.current || attemptInFlight) return;
      attemptInFlight = true;
      royalAudio.start((playing) => {
        attemptInFlight = false;
        setMusicPlaying(playing);
        if (playing) {
          autoStartedRef.current = true;
          cleanup();
        }
      });
    };

    const handleGesture = (e: Event) => {
      if (autoStartedRef.current) return;
      const target = e.target as HTMLElement | null;
      // Let the floating toggle button handle its own click cleanly
      if (target?.closest('[data-music-toggle="true"]')) {
        autoStartedRef.current = true;
        cleanup();
        return;
      }
      tryStart();
    };

    const handlePassiveGesture = () => {
      if (autoStartedRef.current || attemptInFlight) return;
      const now = Date.now();
      if (now - lastPassiveAttempt < 400) return;
      lastPassiveAttempt = now;
      tryStart();
    };

    window.addEventListener('click', handleGesture, true);
    window.addEventListener('touchend', handleGesture, true);
    window.addEventListener('touchstart', handlePassiveGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('scroll', handlePassiveGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('wheel', handlePassiveGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleGesture, true);

    // Harmless initial autoplay attempt on load (falls back cleanly if blocked)
    tryStart();

    return cleanup;
  }, []);

  const handleToggleMusic = () => {
    autoStartedRef.current = true;
    if (royalAudio.getPlaying()) {
      royalAudio.stop();
      setMusicPlaying(false);
    } else {
      royalAudio.start((playing) => setMusicPlaying(playing));
      setMusicPlaying(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF3E3] text-[#2B1810]">
        {/* Ambient floating petals & golden sparkles */}
        <RoyalCanvas burstKey={burstKey} />

        {/* Initial curtain reveal is temporarily disabled so Hero loads directly */}
        <main>
          <HeroSection />
          <FamilySection />
          <ScratchRevealSection onCelebrate={() => setBurstKey((k) => k + 1)} />
          <CountdownSection />
          <VenueSection />
          <EventsSection />
          <FamilyMessageSection />
          <FamilyDetailsSection />
        </main>

        <FooterSection />

        {/* Discreet Floating Music Control */}
        <button
          type="button"
          data-music-toggle="true"
          onClick={handleToggleMusic}
          aria-label={musicPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
          title={musicPlaying ? 'સંગીત બંધ કરો' : 'સંગીત ચાલુ કરો'}
          className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 rounded-full border flex items-center justify-center shadow-md transition-colors cursor-pointer ${
            musicPlaying
              ? 'bg-[#7D1128] text-[#FFF4D2] border-[#C8963E]'
              : 'bg-[#FAF3E3]/95 text-[#7D1128] border-[#C8963E]/70 hover:bg-[#F3E6CC]'
          }`}
        >
          {musicPlaying ? (
            <Music className="w-4 h-4 text-[#F3D37A]" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>
    </MotionConfig>
  );
}

export default App;
