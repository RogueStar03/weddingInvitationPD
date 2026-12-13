import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { RoyalCanvas } from './components/RoyalCanvas';
import { RoyalEntrance } from './components/RoyalEntrance';
import { RoyalNavbar } from './components/RoyalNavbar';
import { HeroSection } from './components/HeroSection';
import { FamilySection } from './components/FamilySection';
import { ScratchRevealSection } from './components/ScratchRevealSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { RsvpWishesSection } from './components/RsvpWishesSection';
import { FooterSection } from './components/FooterSection';
import { royalAudio } from './utils/royalAudio';

export function App() {
  const [entranceOpen, setEntranceOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    document.body.style.overflow = entranceOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entranceOpen]);

  const handleUnlock = (withMusic: boolean) => {
    setEntranceOpen(true);
    setBurstKey((k) => k + 1);
    royalAudio.playChime();
    if (withMusic) {
      const started = royalAudio.start();
      setMusicPlaying(started);
    }
  };

  const handleToggleMusic = () => {
    const nowPlaying = royalAudio.toggle();
    setMusicPlaying(nowPlaying);
  };

  const handleReplayEntrance = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEntranceOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF3E3] text-[#2B1810]">
        {/* Ambient floating petals & golden sparkles */}
        <RoyalCanvas burstKey={burstKey} />

        {/* Opening palace curtains & crimson/gold wax seal */}
        <RoyalEntrance isOpen={entranceOpen} onUnlock={handleUnlock} />

        {/* Sticky top navigation & music orb */}
        <RoyalNavbar
          musicPlaying={musicPlaying}
          onToggleMusic={handleToggleMusic}
        />

        <main>
          <HeroSection />
          <FamilySection />
          <ScratchRevealSection onCelebrate={() => setBurstKey((k) => k + 1)} />
          <CountdownSection />
          <EventsSection />
          <VenueSection />
          <RsvpWishesSection onCelebrate={() => setBurstKey((k) => k + 1)} />
        </main>

        <FooterSection onReplayEntrance={handleReplayEntrance} />
      </div>
    </MotionConfig>
  );
}

export default App;
