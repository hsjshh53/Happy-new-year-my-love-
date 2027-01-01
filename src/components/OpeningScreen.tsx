import { Sparkles } from 'lucide-react';

interface OpeningScreenProps {
  onBegin: () => void;
  isLeaving: boolean;
}

export function OpeningScreen({ onBegin, isLeaving }: OpeningScreenProps) {
  return (
    <section
      aria-label="New Year 2027 introduction"
      className={`fixed inset-0 z-20 flex min-h-dvh w-full flex-col items-center justify-center px-6 py-12 text-center transition-opacity duration-1000 ease-out ${
        isLeaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
        {/* Subtle year marker — unboxed clean typography */}
        <p className="intro-seq-1 mb-7 flex items-center gap-3 font-sans text-xs tracking-[0.28em] text-[#d8b878]/90 uppercase">
          <span className="h-px w-8 bg-[#d8b878]/40" aria-hidden="true" />
          <span>2027</span>
          <span className="h-px w-8 bg-[#d8b878]/40" aria-hidden="true" />
        </p>

        {/* Poetic opening line */}
        <p className="intro-seq-2 max-w-[38ch] font-display text-xl leading-relaxed font-normal italic text-[#f7f3eb]/90 sm:text-2xl md:text-[1.7rem]">
          “365 new days, countless possibilities, and one person I still want by my side…”
        </p>

        {/* Delicate gold hairline rule */}
        <div
          className="intro-seq-3 my-8 h-px w-24 bg-[#d8b878]/55 sm:my-10 sm:w-32"
          aria-hidden="true"
        />

        {/* Her name reveal */}
        <h1 className="intro-seq-4 champagne-name font-display text-[clamp(2.9rem,8.8vw,5.75rem)] leading-[1.06] font-normal tracking-[0.01em]">
          Khadijah Ayoka
        </h1>

        <p className="intro-seq-5 mt-5 font-display text-[clamp(1.35rem,3.6vw,2rem)] font-normal tracking-[0.01em] text-[#f7f3eb]">
          Happy New Year, My Love <span aria-hidden="true">❤️</span>
        </p>

        {/* Single primary focal CTA */}
        <div className="intro-seq-6 mt-12">
          <button
            type="button"
            onClick={onBegin}
            className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 border border-[#d8b878]/75 bg-[#d8b878]/12 px-10 py-3.5 font-sans text-sm font-medium tracking-[0.06em] whitespace-nowrap text-[#f7f3eb] backdrop-blur-sm transition-all duration-300 hover:border-[#edd8a7] hover:bg-[#d8b878] hover:text-[#060b18] active:scale-[0.98]"
          >
            <Sparkles
              className="h-4 w-4 text-[#edd8a7] transition-colors duration-300 group-hover:text-[#060b18]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <span>Begin Our 2027</span>
          </button>
        </div>
      </div>
    </section>
  );
}
