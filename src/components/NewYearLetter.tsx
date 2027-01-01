import { ChapterReveal } from './ChapterReveal';

export function NewYearLetter() {
  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative z-10 mx-auto w-full max-w-4xl px-6 py-24 sm:px-10 sm:py-32"
    >
      <ChapterReveal>
        <div className="mb-10 text-center sm:mb-14">
          <p className="font-sans text-xs tracking-[0.2em] text-[#d8b878]/90">
            A note for the year ahead
          </p>
          <h2
            id="letter-heading"
            className="mt-3 font-display text-[clamp(2rem,4.8vw,3rem)] font-normal tracking-[0.01em] text-[#f7f3eb]"
          >
            For My Ayoka
          </h2>
          <div
            className="mx-auto mt-5 h-px w-16 bg-[#d8b878]/45"
            aria-hidden="true"
          />
        </div>

        {/* Fine stationery surface with architectural corner hairline marks */}
        <article className="relative mx-auto max-w-[64ch] bg-[#0a1226]/72 px-6 py-12 backdrop-blur-sm sm:px-12 sm:py-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-6 w-6 border-t border-l border-[#d8b878]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-6 w-6 border-t border-r border-[#d8b878]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b border-l border-[#d8b878]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-6 w-6 border-r border-b border-[#d8b878]/45"
          />

          <div className="space-y-6 font-display text-[clamp(1.22rem,2.6vw,1.46rem)] leading-[1.78] font-normal text-[#f7f3eb]/95 sm:space-y-7">
            <p className="text-[clamp(1.4rem,3vw,1.7rem)] font-medium text-[#edd8a7]">
              Happy New Year, baby. <span aria-hidden="true">❤️</span>
            </p>

            <p className="letter-dropcap">
              I’m really happy that I get to enter another year with you in my life. Having you as my girl means so much to me.
            </p>

            <p>
              This year, I want to see you smile more, achieve your dreams and become everything you’ve always wanted to be.
            </p>

            <p>
              I hope we create beautiful memories together, understand each other better and grow even closer.
            </p>

            <p>
              Whatever this year brings, I want you to always remember how special you are to me.
            </p>

            <p className="pt-2 italic text-[#f7f3eb]">
              I love you so much, my beautiful Ayoka.
            </p>
          </div>

          <div className="mt-10 flex items-center justify-end gap-4 border-t border-[#d8b878]/20 pt-7">
            <span className="h-px w-8 bg-[#d8b878]/40" aria-hidden="true" />
            <p className="font-display text-xl italic text-[#edd8a7]">
              Always, Ayinde
            </p>
          </div>
        </article>
      </ChapterReveal>
    </section>
  );
}
