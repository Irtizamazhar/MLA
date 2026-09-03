"use client";

import { TEAM_INTRO } from "@/lib/team";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { TeamMark } from "@/components/ui/TeamMark";
import { GoldDust } from "@/components/ui/GoldDust";
import { Reveal } from "@/components/ui/Reveal";

export function TeamHero({ published }: { published: number }) {
  return (
    <section className="relative overflow-hidden pb-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      {/* Set back behind the copy: depth, not a second focal point. */}
      <TeamMark className="pointer-events-none absolute -right-6 top-6 hidden h-[22rem] w-[22rem] opacity-90 lg:block xl:-right-2 xl:h-[26rem] xl:w-[26rem]" />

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
