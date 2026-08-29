"use client";

import { Landmark, PenLine, Scale, Search, Users } from "lucide-react";

import {
  PORTFOLIO_EXPERTISE,
  PORTFOLIO_OBJECTIVE,
  PORTFOLIO_PROFILE,
  PORTFOLIO_VALUES,
  type ExpertiseIcon,
} from "@/lib/portfolio";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { OrbitalRings } from "@/components/ui/OrbitalRings";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

const ICONS: Record<ExpertiseIcon, typeof Scale> = {
  litigation: Scale,
  constitutional: Landmark,
  research: Search,
  drafting: PenLine,
  advisory: Users,
};

export function PortfolioExpertise() {
  return (
    <>
      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Professional Expertise"
          title="Five disciplines carried through every file"
          accent={["Five"]}
          variant="word"
        />

        <div className="mt-12 grid gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {PORTFOLIO_EXPERTISE.map((item, i) => {
            const Icon = ICONS[item.icon];

            return (
              <Reveal
                key={item.id}
                variant="depth"
                delay={(i % 3) * 0.09}
                className="h-full"
              >
                <TiltCard className="h-full">
                  {/* Icon, index, title and body each on their own plane. */}
                  <div className="relative flex h-full transform-3d flex-col p-4 sm:p-6 lg:p-8">
                    <CardLayer
                      z={12}
                      as="span"
                      className="absolute right-4 top-4 font-display text-sm text-muted/50 sm:right-6 sm:top-6"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </CardLayer>

                    <CardLayer z={36} hoverZ={60}>
                      <span className="grid h-10 w-10 place-items-center rounded-lg border border-line text-[var(--gold)] transition-all duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)]/60 group-hover:shadow-[0_0_36px_-10px_var(--gold)] sm:h-12 sm:w-12 sm:rounded-xl">
                        <Icon
                          size={19}
                          strokeWidth={1.3}
                          className="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-rotate-6 group-hover:scale-110"
                        />
                      </span>
                    </CardLayer>

                    <CardLayer z={24} className="mt-5 sm:mt-7">
                      <h3 className="font-display text-base leading-tight text-ink-strong sm:text-[1.2rem]">
                        {item.title}
                      </h3>
                    </CardLayer>

                    <CardLayer z={14} className="mt-3 flex-1">
                      <p className="text-[0.78rem] leading-6 text-muted sm:text-[0.9rem] sm:leading-[1.8]">
                        {item.description}
                      </p>
                    </CardLayer>

                    <span
                      aria-hidden
                      className="absolute inset-x-4 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100 sm:inset-x-6 lg:inset-x-8"
                    />
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Professional Values"
          title="The standards the practice is held to"
          accent={["standards"]}
          variant="tracking"
        />

        <ul className="perspective-[1100px] mt-12 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {PORTFOLIO_VALUES.map((value, i) => (
            <Reveal
              key={value}
              as="li"
              variant="depth"
              delay={(i % 4) * 0.07}
              className="h-full"
            >
              <div className="group h-full transform-3d rounded-2xl border border-line bg-[color-mix(in_oklab,var(--bg-elev)_72%,transparent)] p-4 transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-lux)] hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-soft)] hover:[transform:rotateX(6deg)_translateZ(24px)] sm:p-5">
                <span
                  aria-hidden
                  className="block h-2.5 w-2.5 rotate-45 border border-[var(--gold)]/70 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:rotate-[135deg]"
                />
                <h3 className="mt-4 font-display text-[0.9rem] leading-snug text-ink-strong sm:text-base">
                  {value}
                </h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-line px-5 py-14 sm:rounded-[2rem] sm:px-8 sm:py-20 lg:px-16">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 120% at 50% 0%, color-mix(in oklab, var(--gold) 11%, var(--bg-elev)), var(--bg-deep) 74%)",
            }}
          />
          <div className="grain pointer-events-none absolute inset-0" />

          {/* CSS 3D rather than a third WebGL context on one page. */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-40 sm:block">
            <OrbitalRings size={420} />
          </div>

          <div className="relative mx-auto max-w-3xl text-center">
            <Reveal className="flex items-center justify-center gap-3">
              <span className="h-px w-9 bg-[var(--gold)]/70" />
              <span className="eyebrow text-[var(--gold)]">Professional Objective</span>
              <span className="h-px w-9 bg-[var(--gold)]/70" />
            </Reveal>

            <AnimatedText
              as="p"
              variant="blur"
              text={PORTFOLIO_OBJECTIVE.lead}
              accent={["rule", "of", "law"]}
              className="mt-7 font-display text-xl leading-[1.5] text-ink-strong sm:text-2xl md:text-[1.75rem]"
            />

            <Reveal as="p" delay={0.15} className="mt-6 text-[0.9rem] leading-7 text-muted sm:text-base sm:leading-8">
              {PORTFOLIO_OBJECTIVE.body}
            </Reveal>

            <Reveal delay={0.3} className="mt-10">
              <p className="font-display text-lg tracking-[0.14em] text-ink-strong sm:text-xl sm:tracking-[0.2em]">
                {PORTFOLIO_PROFILE.name}
              </p>
              <p className="mt-3 text-[0.62rem] uppercase leading-5 tracking-[0.2em] text-muted sm:text-[0.7rem]">
                {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.role} ·{" "}
                {PORTFOLIO_PROFILE.location}
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
