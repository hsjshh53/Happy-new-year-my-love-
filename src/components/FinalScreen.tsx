import { Sparkles } from 'lucide-react';
import { ChapterReveal } from './ChapterReveal';

interface FinalScreenProps {
  onReplayFireworks: () => void;
}

export function FinalScreen({ onReplayFireworks }: FinalScreenProps) {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-20 pb-14 text-center sm:px-10 sm:pt-28 sm:pb-16">
      <ChapterReveal>
        <div className="border-t border-[#d8b878]/25 pt-20 sm:pt-28">
          <p className="mx-auto mb-6 flex items-center justify-center gap-3 font-sans text-xs tracking-[0.26em] text-[#d8b878]/85">
            <span className="h-px w-8 bg-[#d8b878]/35" aria-hidden="true" />
            <span>2027</span>
            <span className="h-px w-8 bg-[#d8b878]/35" aria-hidden="true" />
          </p>

          <h2 className="champagne-name font-display text-[clamp(2.25rem,6vw,4rem)] leading-[1.15] font-normal">
            Happy New Year, Iyawo mi Ayoka <span aria-hidden="true">❤️</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg font-display text-[clamp(1.25rem,2.8vw,1.55rem)] leading-[1.6] italic text-[#f7f3eb]/90">
            Here’s to more love, more happiness and more beautiful moments together.
          </p>

          <p className="mt-8 font-sans text-sm tracking-[0.12em] text-[#edd8a7]">
            With love, Ayinde.
          </p>

          <div className="mt-12">
            <button
              type="button"
              onClick={onReplayFireworks}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#d8b878]/40 bg-transparent px-6 py-2.5 font-sans text-xs font-medium tracking-[0.08em] whitespace-nowrap text-[#d8b878] transition-colors duration-200 hover:border-[#edd8a7] hover:bg-[#d8b878]/10 hover:text-[#edd8a7] active:scale-[0.98]"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Light the sky again</span>
            </button>
          </div>
        </div>
      </ChapterReveal>

      {/* Quiet CC BY 4.0 attribution required for Kevin MacLeod's piano recording */}
      <p className="mt-20 font-sans text-[11px] leading-relaxed text-[#c9c2b5]/55">
        Music: “There is Romance” by Kevin MacLeod (incompetech.com) · Licensed under{' '}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[#c9c2b5]/30 underline-offset-2 transition-colors hover:text-[#c9c2b5]"
        >
          CC BY 4.0
        </a>
      </p>
    </footer>
  );
}
