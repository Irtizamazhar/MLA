"use client";

import { LibraryBook } from "@/components/three/LibraryBook";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GoldDust } from "@/components/ui/GoldDust";
import { Reveal } from "@/components/ui/Reveal";

/**
 * `bookCount` is still accepted so the page does not have to change, and so the
 * shelf figure is on hand for whatever fills the right-hand column next.
 */
export function LibraryHero({ bookCount }: { bookCount: number }) {
  void bookCount;

  return (
    <section className="relative overflow-hidden pb-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[140px]" />
        <div className="absolute bottom-24 left-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      <GoldDust density={0.6} />

      <div className="shell !mx-auto relative w-full max-w-[76rem]">
        <div className="mb-3 sm:mb-4">
          <div className="inline-block">
            <span className="eyebrow text-[var(--gold)]">The Library</span>
            <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
          </div>
        </div>

        {/* Aligned to the top rather than the bottom of the row. The book beside
            it is the taller column, and ending both together was pushing the
            heading down the page away from the rule above it. */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(17rem,0.7fr)] lg:gap-16">
          <div className="max-w-[48rem]">
            <AnimatedText
              as="h1"
              variant="char"
              mode="mount"
              text="Legal knowledge, gathered for clearer decisions."
              accent={["clearer", "decisions"]}
              className="display-lg text-ink-strong"
            />

            <Reveal
              as="p"
              delay={0.3}
              className="mt-5 max-w-[43rem] text-[0.9375rem] leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 md:text-lg"
            >
              Our library brings together selected books, practical guides, and legal resources
              relevant to the matters we handle. It is kept deliberately small, so that what is on
              the shelf stays useful, clear, and current.
            </Reveal>
          </div>

          <LibraryBook className="mx-auto h-[19rem] w-full max-w-[23rem] sm:h-[22rem] lg:h-[24rem]" />
        </div>
      </div>
    </section>
  );
}
