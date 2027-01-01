import { useState } from 'react';
import { Star } from 'lucide-react';
import { ChapterReveal } from './ChapterReveal';

interface WishesSectionProps {
  onWishReveal?: (index: number) => void;
}

const WISHES = [
  { numeral: 'I', text: 'May 2027 bring you genuine happiness.' },
  {
    numeral: 'II',
    text: 'May everything you’ve been working towards become a reality.',
  },
  {
    numeral: 'III',
    text: 'May you never doubt how beautiful and special you are.',
  },
  { numeral: 'IV', text: 'May we have more reasons to laugh together.' },
  {
    numeral: 'V',
    text: 'May our love grow stronger throughout the year.',
  },
];

export function WishesSection({ onWishReveal }: WishesSectionProps) {
  const [revealed, setRevealed] = useState<number[]>([]);

  const allRevealed = revealed.length === WISHES.length;

  const toggleWish = (index: number) => {
    setRevealed((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index);
      }
      onWishReveal?.(index);
      return [...prev, index];
    });
  };

  const handleToggleAll = () => {
    if (allRevealed) {
      setRevealed([]);
    } else {
      setRevealed(WISHES.map((_, idx) => idx));
      onWishReveal?.(2);
    }
  };

  return (
    <section
      id="wishes"
      aria-labelledby="wishes-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <ChapterReveal>
        <div className="mb-12 text-center sm:mb-16">
          <p className="font-sans text-xs tracking-[0.2em] text-[#d8b878]/90">
            Five quiet hopes for 2027
          </p>
          <h2
            id="wishes-heading"
            className="mt-3 font-display text-[clamp(2rem,4.8vw,3rem)] font-normal tracking-[0.01em] text-[#f7f3eb]"
          >
            My Wishes for You
          </h2>
          <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-[#c9c2b5]">
            Tap each line below to uncover a wish I’m holding for you this year.
          </p>
        </div>

        {/* Hairline constellation ledger — clean rows, zero card clutter */}
        <div className="mx-auto max-w-2xl border-t border-[#d8b878]/25">
          {WISHES.map((wish, index) => {
            const isOpen = revealed.includes(index);
            return (
              <div
                key={wish.numeral}
                className="border-b border-[#d8b878]/25"
              >
                <button
                  type="button"
                  onClick={() => toggleWish(index)}
                  aria-expanded={isOpen}
                  className="group flex min-h-[68px] w-full items-center justify-between gap-5 py-5 text-left transition-colors duration-200 hover:bg-[#d8b878]/[0.04]"
                >
                  <div className="flex items-baseline gap-5 sm:gap-7">
                    <span
                      className={`w-7 shrink-0 font-display text-lg tabular-nums transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#edd8a7]'
                          : 'text-[#d8b878]/65 group-hover:text-[#edd8a7]'
                      }`}
                    >
                      {wish.numeral}
                    </span>
                    <span
                      className={`font-sans text-xs tracking-[0.12em] transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#edd8a7]'
                          : 'text-[#c9c2b5] group-hover:text-[#f7f3eb]'
                      }`}
                    >
                      {isOpen ? `Wish ${wish.numeral}` : 'Tap to reveal wish'}
                    </span>
                  </div>

                  <Star
                    className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'scale-110 fill-[#edd8a7] text-[#edd8a7]'
                        : 'text-[#d8b878]/55 group-hover:text-[#edd8a7]'
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <div className={`wish-body ${isOpen ? 'is-open' : ''}`}>
                  <div>
                    <p className="pb-7 pl-12 font-display text-[clamp(1.38rem,3.2vw,1.8rem)] leading-[1.45] italic text-[#f7f3eb] sm:pl-14">
                      {wish.text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Unboxed quiet status & reveal-all affordance */}
        <div className="mx-auto mt-8 flex max-w-2xl items-center justify-between gap-4 font-sans text-xs text-[#c9c2b5]">
          <span className="tabular-nums">
            {revealed.length} of {WISHES.length} wishes revealed
          </span>
          <button
            type="button"
            onClick={handleToggleAll}
            className="min-h-[44px] border-b border-transparent px-1 font-medium text-[#d8b878] transition-colors duration-200 hover:border-[#edd8a7] hover:text-[#edd8a7]"
          >
            {allRevealed ? 'Hide all' : 'Reveal all'}
          </button>
        </div>
      </ChapterReveal>
    </section>
  );
}
