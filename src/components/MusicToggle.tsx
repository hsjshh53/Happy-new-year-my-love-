import { Volume2, VolumeX, AlertCircle } from 'lucide-react';

export type AudioStatus = 'idle' | 'playing' | 'paused' | 'error';

interface MusicToggleProps {
  status: AudioStatus;
  errorMessage: string | null;
  onToggle: () => void;
}

export function MusicToggle({ status, errorMessage, onToggle }: MusicToggleProps) {
  const isPlaying = status === 'playing';
  const isError = status === 'error';

  const label = isPlaying
    ? 'Music on'
    : isError
      ? 'Tap to play music'
      : 'Music off';

  return (
    <div className="fixed top-4 right-4 z-30 flex flex-col items-end gap-2 sm:top-6 sm:right-6">
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying ? 'Pause background music' : 'Play background music'
        }
        className="inline-flex min-h-[44px] items-center gap-2 border border-[#d8b878]/35 bg-[#060b18]/80 px-4 py-2 font-sans text-xs font-medium tracking-[0.04em] whitespace-nowrap text-[#f7f3eb] backdrop-blur-md transition-colors duration-200 hover:border-[#edd8a7]/70 hover:text-[#edd8a7] active:scale-[0.98]"
      >
        {isPlaying ? (
          <Volume2
            className="h-4 w-4 shrink-0 text-[#edd8a7]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        ) : isError ? (
          <AlertCircle
            className="h-4 w-4 shrink-0 text-[#e6c57a]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        ) : (
          <VolumeX
            className="h-4 w-4 shrink-0 text-[#c9c2b5]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        )}
        <span>{label}</span>
      </button>

      {isError && errorMessage && (
        <p
          role="status"
          aria-live="polite"
          className="max-w-[230px] border border-[#d8b878]/25 bg-[#060b18]/90 px-3 py-1.5 text-right font-sans text-[11px] leading-snug text-[#c9c2b5] backdrop-blur-md"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}
