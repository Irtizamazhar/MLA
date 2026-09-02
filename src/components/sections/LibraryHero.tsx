"use client";

import { BOOK_CATEGORIES } from "@/lib/library";
import { SectionVisual } from "@/components/three/SectionVisual";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GoldDust } from "@/components/ui/GoldDust";
import { OrbitalRings } from "@/components/ui/OrbitalRings";
import { Reveal } from "@/components/ui/Reveal";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

/**
 * Counted from the collection itself rather than typed out, so the note cannot
 * claim a shelf size the grid below does not actually hold.
 */
function factsFor(bookCount: number) {
  return [
    { id: "titles", value: bookCount, label: "Titles held" },
    { id: "areas", value: BOOK_CATEGORIES.length, label: "Areas covered" },
  ];
}

export function LibraryHero({ bookCount }: { bookCount: number }) {
  const facts = factsFor(bookCount);

  return (
    <section className="relative overflow-hidden pb-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[140px]" />
        <div className="absolute bottom-24 left-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      {/* Set back behind the copy: depth, not a second focal point. */}
      <SectionVisual
        scene="intro"
        className="pointer-events-none absolute -right-28 -top-10 hidden h-[30rem] w-[30rem] opacity-30 lg:block"
        fallback={
          <div className="grid h-full w-full place-items-center opacity-55">
            <OrbitalRings size={400} />
          </div>
        }
      />
      <GoldDust density={0.6} />

      <div className="shell !mx-auto relative w-full max-w-[76rem]">
        <div className="mb-6 sm:mb-8">
          <div className="inline-block">
            <span className="eyebrow text-[var(--gold)]">The Library</span>
            <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
          </div>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(17rem,0.7fr)] lg:gap-16">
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

          <Reveal variant="depth" delay={0.2}>
            <TiltCard intensity={8}>
              <div className="transform-3d p-5 sm:p-6">
                <CardLayer z={30} hoverZ={52}>
                  <p className="eyebrow text-[var(--gold)]">A growing collection</p>
                </CardLayer>

                <CardLayer z={18} hoverZ={34} className="mt-3">
                  <p className="text-sm leading-7 text-muted sm:text-[0.95rem]">
                    New resources are introduced here as they are selected for the collection.
                  </p>
                </CardLayer>

                <CardLayer z={40} hoverZ={68} className="mt-6 flex gap-8">
                  {facts.map((fact) => (
                    <span key={fact.id} className="flex flex-col">
                      <span className="gold-text font-display text-2xl leading-none tabular-nums sm:text-3xl">
                        {fact.value}
                      </span>
                      <span className="mt-2 text-[0.58rem] uppercase leading-tight tracking-[0.16em] text-muted sm:text-[0.62rem]">
                        {fact.label}
                      </span>
                    </span>
                  ))}
                </CardLayer>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}



