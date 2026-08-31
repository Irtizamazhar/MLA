"use client";

import { TEAM_INTRO, TEAM_MEMBERS } from "@/lib/team";
import { SectionVisual } from "@/components/three/SectionVisual";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GoldDust } from "@/components/ui/GoldDust";
import { OrbitalRings } from "@/components/ui/OrbitalRings";
import { Reveal } from "@/components/ui/Reveal";

export function TeamHero() {
  const published = TEAM_MEMBERS.length;

  return (
    <section className="relative overflow-hidden pb-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      <SectionVisual
        scene="why"
        className="pointer-events-none absolute -right-24 top-0 hidden h-[30rem] w-[30rem] opacity-30 lg:block"
        fallback={
          <div className="grid h-full w-full place-items-center opacity-55">
            <OrbitalRings size={400} />
          </div>
        }
      />
      <GoldDust density={0.6} />

      <div className="shell !mx-auto relative w-full max-w-[76rem]">
        <div className="mb-5 flex items-center gap-4 sm:mb-6">
          <div className="inline-block">
            <span className="eyebrow text-[var(--gold)]">{TEAM_INTRO.eyebrow}</span>
            <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
          </div>
        </div>

        <div className="max-w-[48rem]">
          <AnimatedText
            as="h1"
            variant="char"
            mode="mount"
            text={TEAM_INTRO.title}
            accent={[...TEAM_INTRO.accent]}
            className="display-lg text-ink-strong"
          />

          <Reveal
            as="p"
            delay={0.3}
            className="mt-5 max-w-[44rem] text-[0.9375rem] leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8 md:text-lg"
          >
            {TEAM_INTRO.description}
          </Reveal>

          <Reveal delay={0.45} className="mt-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[var(--gold)]/60" />
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted sm:text-[0.7rem]">
              {published} counsel listed
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}



