import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ChapterReveal } from './ChapterReveal';

interface GoldenEnvelopeProps {
  onOpen: () => void;
}

export function GoldenEnvelope({ onOpen }: GoldenEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpen();
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section
      id="surprise"
      aria-labelledby="surprise-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <ChapterReveal>
        <div className="mb-12 text-center sm:mb-14">
          <p className="font-sans text-xs tracking-[0.2em] text-[#d8b878]/90">
            One last little surprise
          </p>
          <h2
            id="surprise-heading"
            className="mt-3 font-display text-[clamp(2rem,4.8vw,3rem)] font-normal tracking-[0.01em] text-[#f7f3eb]"
          >
            Sealed Just for You
          </h2>
        </div>

        <div className="envelope-stage mx-auto flex max-w-[440px] flex-col items-center">
          {/* Revealed keepsake note unfolds gracefully above the open envelope */}
          <div
            className={`grid w-full transition-[grid-template-rows,opacity,margin] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? 'mb-7 grid-rows-[1fr] opacity-100 delay-200'
                : 'mb-0 grid-rows-[0fr] opacity-0'
            }`}
            aria-hidden={!isOpen}
          >
            <div className="overflow-hidden">
              <div className="relative mx-auto w-[92%] border border-[#c9a45c]/60 bg-[#faf4e8] px-6 py-8 text-center text-[#121a2d] shadow-[0_22px_55px_rgba(0,0,0,0.48)] sm:px-9 sm:py-10">
                <div
                  className="pointer-events-none absolute inset-2.5 border border-[#b9934c]/30"
                  aria-hidden="true"
                />
                <p className="font-display text-[clamp(1.25rem,3.1vw,1.52rem)] leading-[1.58] italic text-[#131c31]">
                  “Out of everything I could wish for in 2027, having you by my side is one of my favourite wishes.{' '}
                  <span aria-hidden="true">❤️</span>”
                </p>
                <div
                  className="mx-auto mt-5 h-px w-10 bg-[#b9934c]/55"
                  aria-hidden="true"
                />
                <p className="mt-3 font-sans text-xs tracking-[0.16em] text-[#6d5830]">
                  With love, Ayinde
                </p>
              </div>
            </div>
          </div>

          {/* Tactile sealed champagne-gold envelope */}
          <button
            type="button"
            onClick={handleOpen}
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? 'Golden envelope opened'
                : 'Tap to break the gold seal and open your surprise message'
            }
            className={`relative block w-full max-w-[380px] text-left transition-transform duration-500 focus-visible:outline-offset-8 ${
              isOpen
                ? 'cursor-default scale-[0.94] opacity-85'
                : 'cursor-pointer hover:scale-[1.018] active:scale-[0.99]'
            }`}
          >
            <div className="relative aspect-[16/10] w-full border border-[#d8b878]/60 bg-gradient-to-b from-[#d8b97c] via-[#c7a35f] to-[#ab8642] shadow-[0_26px_65px_rgba(0,0,0,0.58)]">
              {/* Deep satin inner lining visible once opened */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#5d461d] via-[#8c6b2d] to-[#b58f48] opacity-65"
              />

              {/* Left fold */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#e2c68a] to-[#b8914b]"
                style={{ clipPath: 'polygon(0 0, 51% 54%, 0 100%)' }}
              />

              {/* Right fold */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-bl from-[#dec080] to-[#ae8741]"
                style={{ clipPath: 'polygon(100% 0, 49% 54%, 100% 100%)' }}
              />

              {/* Bottom fold */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#c9a45d] via-[#d7b676] to-[#e4ca90]"
                style={{ clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)' }}
              />

              {/* Subtle pressed hairline seam */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 62.5"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              >
                <polyline
                  points="0,62.5 50,27.5 100,62.5"
                  fill="none"
                  stroke="#523c15"
                  strokeWidth="0.45"
                />
              </svg>

              {/* Animated triangular flap */}
              <div
                aria-hidden="true"
                className={`envelope-flap absolute inset-x-0 top-0 z-10 h-[56%] ${
                  isOpen ? 'is-open' : ''
                }`}
              >
                <div
                  className="h-full w-full bg-gradient-to-b from-[#efd8a3] via-[#d9ba7b] to-[#b9924a] shadow-[0_6px_14px_rgba(30,20,5,0.28)]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                />
              </div>

              {/* Embossed circular wax seal */}
              <div
                aria-hidden="true"
                className={`wax-seal absolute top-[54%] left-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5e3b6]/65 bg-gradient-to-br from-[#8c6b2d] via-[#6e511e] to-[#4d3812] shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_1px_2px_rgba(255,240,200,0.35)] sm:h-16 sm:w-16 ${
                  isOpen ? 'is-open' : ''
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#edd8a7]/45 font-display text-xl font-medium italic text-[#f6e5bc] sm:h-12 sm:w-12 sm:text-2xl">
                  K
                </span>
              </div>
            </div>
          </button>

          {/* Subtle prompt / seal-back action */}
          <div className="mt-7 text-center">
            {!isOpen ? (
              <button
                type="button"
                onClick={handleOpen}
                className="min-h-[44px] px-4 font-sans text-xs tracking-[0.14em] text-[#d8b878] transition-colors duration-200 hover:text-[#edd8a7]"
              >
                Tap the golden seal to open
              </button>
            ) : (
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[44px] items-center gap-2 px-4 font-sans text-xs tracking-[0.1em] text-[#c9c2b5] transition-colors duration-200 hover:text-[#edd8a7]"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>Seal it back</span>
              </button>
            )}
          </div>
        </div>
      </ChapterReveal>
    </section>
  );
}
