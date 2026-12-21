import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';
import { RoyalCanvas } from './components/RoyalCanvas';
import { FrostedSealEntrance } from './components/FrostedSealEntrance';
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
  const [entranceOpen, setEntranceOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Preload custom Kankotari audio so it begins playing instantly on tap
  useEffect(() => {
    royalAudio.preload();
  }, []);

  useEffect(() => {
    document.body.style.overflow = entranceOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entranceOpen]);

  const handleUnlock = (withMusic: boolean) => {
    if (withMusic) {
      royalAudio.start((playing) => setMusicPlaying(playing));
      setMusicPlaying(true);
    }
    setEntranceOpen(true);
    setBurstKey((k) => k + 1);
  };

  const handleToggleMusic = () => {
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

        {/* Frosted ivory seal overlay — hero faintly visible behind */}
        <FrostedSealEntrance isOpen={entranceOpen} onUnlock={handleUnlock} />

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
        {entranceOpen && (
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
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
