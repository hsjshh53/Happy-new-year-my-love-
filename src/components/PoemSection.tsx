import { ChapterReveal } from './ChapterReveal';

export function PoemSection() {
  return (
    <section
      id="poem"
      aria-labelledby="poem-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <ChapterReveal>
        <div className="mx-auto max-w-xl border-y border-[#d8b878]/25 py-16 text-center sm:py-24">
          <p className="font-sans text-xs tracking-[0.2em] text-[#d8b878]/90">
            A poem for 2027
          </p>

          <h2
            id="poem-heading"
            className="mt-4 font-display text-[clamp(2.15rem,5vw,3.25rem)] font-normal italic text-[#edd8a7]"
          >
            Another Year With You
          </h2>

          <div
            className="mx-auto my-9 h-px w-12 bg-[#d8b878]/45"
            aria-hidden="true"
          />

          <div className="space-y-8 font-display text-[clamp(1.28rem,2.9vw,1.62rem)] leading-[1.72] font-normal text-[#f7f3eb]/95">
            <p>
              A thousand wishes I could make,
              <br />
              A thousand roads that I could take,
              <br />
              But as another year begins,
              <br />
              You’re still the one my heart believes in.
            </p>

            <p>
              More smiles, more laughter, more time with you,
              <br />
              More little dreams we can make come true.
              <br />
              And if you ask what I wish this year,
              <br />
              It’s happiness for you, my dear.
            </p>

            <p className="pt-2 italic text-[#edd8a7]">
              Happy New Year, my love.
            </p>
          </div>
        </div>
      </ChapterReveal>
    </section>
  );
}
