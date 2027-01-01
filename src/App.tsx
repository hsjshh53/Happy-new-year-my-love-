import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CelestialCanvas,
  type CelestialCanvasHandle,
} from './components/CelestialCanvas';
import { OpeningScreen } from './components/OpeningScreen';
import { MusicToggle, type AudioStatus } from './components/MusicToggle';
import { NewYearLetter } from './components/NewYearLetter';
import { WishesSection } from './components/WishesSection';
import { PoemSection } from './components/PoemSection';
import { GoldenEnvelope } from './components/GoldenEnvelope';
import { MessageBackSection } from './components/MessageBackSection';
import { FinalScreen } from './components/FinalScreen';

const AUDIO_SRC = '/audio/there-is-romance.mp3';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [showOpening, setShowOpening] = useState(true);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>('idle');
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<CelestialCanvasHandle | null>(null);

  // Sync honest audio UI state directly with actual HTMLAudioElement events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlaying = () => {
      setAudioStatus('playing');
      setAudioError(null);
    };

    const handlePause = () => {
      setAudioStatus((current) => (current === 'error' ? 'error' : 'paused'));
    };

    const handleError = () => {
      setAudioStatus('error');
      setAudioError('Couldn’t load the piano track. Tap to try again.');
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  // Safely start playback directly inside a user gesture handler (iPhone Safari compatible)
  const startAudioPlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    setAudioError(null);
    audio.volume = 0.52;

    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!audio.paused) {
              setAudioStatus('playing');
              setAudioError(null);
            }
          })
          .catch(() => {
            setAudioStatus('error');
            setAudioError(
              'Audio was blocked by your browser. Tap this button to play.',
            );
          });
      }
    } catch {
      setAudioStatus('error');
      setAudioError('Couldn’t start the music. Tap this button to retry.');
    }
  };

  const handleBegin = () => {
    // Call audio.play() synchronously from the click gesture for iPhone Safari
    startAudioPlayback();
    canvasRef.current?.launchCelebration();

    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });

    window.setTimeout(() => {
      setShowOpening(false);
    }, 1050);
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioStatus === 'playing' && !audio.paused) {
      audio.pause();
      setAudioStatus('paused');
    } else {
      startAudioPlayback();
    }
  };

  const handleWishReveal = (index: number) => {
    const horizontalPositions = [0.24, 0.72, 0.5, 0.3, 0.68];
    const xRatio = horizontalPositions[index % horizontalPositions.length];
    canvasRef.current?.launchBurst(xRatio, 0.32, 34);
  };

  const handleEnvelopeOpen = () => {
    canvasRef.current?.launchConfetti();
    canvasRef.current?.launchBurst(0.5, 0.28, 42);
  };

  const handleReplayFireworks = () => {
    canvasRef.current?.launchCelebration();
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#060b18] text-[#f7f3eb]">
      {/* Real royalty-free solo piano soundtrack stored in /public/audio */}
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        playsInline
        preload="auto"
      />

      {/* Realistic starry sky & golden fireworks canvas */}
      <CelestialCanvas ref={canvasRef} />

      {/* Opening cinematic intro */}
      {showOpening && (
        <OpeningScreen onBegin={handleBegin} isLeaving={hasEntered} />
      )}

      {/* Music toggle appears once she enters */}
      {hasEntered && (
        <MusicToggle
          status={audioStatus}
          errorMessage={audioError}
          onToggle={handleToggleMusic}
        />
      )}

      {/* Main romantic New Year 2027 editorial journey */}
      <main
        className={`relative z-10 transition-opacity duration-1000 ease-out ${
          hasEntered ? 'opacity-100' : 'pointer-events-none h-dvh overflow-hidden opacity-0'
        }`}
        aria-hidden={!hasEntered}
      >
        {/* Serene welcome arrival header with generous sky breathing room */}
        <header className="flex min-h-dvh flex-col items-center justify-center px-6 py-20 text-center">
          <p className="mb-6 flex items-center gap-3 font-sans text-xs tracking-[0.26em] text-[#d8b878]/90">
            <span className="h-px w-8 bg-[#d8b878]/40" aria-hidden="true" />
            <span>2027</span>
            <span className="h-px w-8 bg-[#d8b878]/40" aria-hidden="true" />
          </p>

          <h1 className="champagne-name font-display text-[clamp(2.9rem,8.5vw,5.6rem)] leading-[1.06] font-normal">
            Khadijah Ayoka
          </h1>

          <p className="mt-5 font-display text-[clamp(1.35rem,3.6vw,2rem)] font-normal text-[#f7f3eb]">
            Happy New Year, My Love <span aria-hidden="true">❤️</span>
          </p>

          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#c9c2b5]">
            Take your time reading through this, baby. Every word is yours.
          </p>

          <a
            href="#letter"
            className="scroll-cue-float mt-14 inline-flex min-h-[44px] flex-col items-center gap-2 font-sans text-xs tracking-[0.14em] text-[#d8b878]/85 transition-colors hover:text-[#edd8a7]"
          >
            <span>Read your letter</span>
            <ChevronDown className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </header>

        <NewYearLetter />
        <WishesSection onWishReveal={handleWishReveal} />
        <PoemSection />
        <GoldenEnvelope onOpen={handleEnvelopeOpen} />
        <MessageBackSection />
        <FinalScreen onReplayFireworks={handleReplayFireworks} />
      </main>
    </div>
  );
}
