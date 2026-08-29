"use client";

import { Briefcase, Landmark } from "lucide-react";

import {
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_FORUMS,
  PORTFOLIO_PRACTICE,
} from "@/lib/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

/** The single long-form role, given the weight of a full plate rather than a row. */
function ExperienceCard() {
  return (
    <Reveal variant="depth">
      <TiltCard intensity={5}>
        <div className="relative transform-3d p-5 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
            <div>
              <CardLayer z={38} hoverZ={62}>
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line text-[var(--gold)] transition-all duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)]/60 group-hover:shadow-[0_0_36px_-10px_var(--gold)] sm:h-13 sm:w-13">
                  <Briefcase size={20} strokeWidth={1.3} />
                </span>
              </CardLayer>

              <CardLayer z={26} className="mt-5 sm:mt-6">
                <h3 className="font-display text-2xl leading-tight text-ink-strong sm:text-3xl">
                  {PORTFOLIO_EXPERIENCE.position}
                </h3>
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--gold)]">
                  {PORTFOLIO_EXPERIENCE.place}
                </p>
                <p className="mt-2 text-[0.7rem] uppercase leading-5 tracking-[0.16em] text-muted">
                  {PORTFOLIO_EXPERIENCE.span}
                </p>
              </CardLayer>
            </div>

            <CardLayer z={16} className="space-y-4 sm:space-y-5">
              {PORTFOLIO_EXPERIENCE.body.map((para, i) => (
                <p
                  key={i}
                  className="text-[0.9rem] leading-7 text-muted sm:text-[0.975rem] sm:leading-8"
                >
                  {para}
                </p>
              ))}
            </CardLayer>
          </div>

          <span
            aria-hidden
            className="absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100 sm:inset-x-8 lg:inset-x-10"
          />
        </div>
      </TiltCard>
    </Reveal>
  );
}

export function PortfolioPractice() {
  return (
    <>
      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Fifteen years at the bar in Islamabad"
          accent={["Islamabad"]}
          variant="mask"
        />
        <div className="mt-10 sm:mt-12">
          <ExperienceCard />
        </div>
      </section>

      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Areas of Legal Practice"
          title="Matters handled across the statute book"
          accent={["statute", "book"]}
          variant="slide"
          description="From constitutional petitions to commercial documentation, each area is worked with the same preparation and the same standard of advocacy."
        />

        <ol className="mt-12 grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
          {PORTFOLIO_PRACTICE.map((area, i) => (
            <Reveal
              key={area}
              as="li"
              variant="depth"
              delay={(i % 3) * 0.07}
              className="h-full"
            >
              <TiltCard intensity={7} className="h-full">
                <div className="relative flex h-full transform-3d items-start gap-3 p-4 sm:gap-4 sm:p-5">
                  <CardLayer
                    z={30}
                    hoverZ={52}
                    as="span"
                    className="shrink-0 font-display text-[0.7rem] tabular-nums text-[var(--gold)]/80 transition-colors duration-500 group-hover:text-[var(--gold)]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </CardLayer>

                  <CardLayer z={16} hoverZ={30} className="flex-1">
                    <h3 className="font-display text-[0.95rem] leading-snug text-ink-strong sm:text-[1.05rem]">
                      {area}
                    </h3>
                  </CardLayer>

                  <span
                    aria-hidden
                    className="absolute bottom-0 left-4 h-px w-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-[width] duration-700 ease-[var(--ease-lux)] group-hover:w-1/2 sm:left-5"
                  />
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Court Practice & Representation"
          title="Forums where matters are argued"
          accent={["argued"]}
          variant="slide"
        />

        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {PORTFOLIO_FORUMS.map((forum, i) => (
            <Reveal
              key={forum}
              variant="depth"
              delay={(i % 4) * 0.07}
              className="h-full"
            >
              <TiltCard intensity={8} className="h-full">
                <div className="flex h-full transform-3d flex-col p-4 sm:p-5 lg:p-6">
                  <CardLayer z={34} hoverZ={58}>
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line text-[var(--gold)] transition-all duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)]/60 group-hover:shadow-[0_0_30px_-10px_var(--gold)] sm:h-11 sm:w-11 sm:rounded-xl">
                      <Landmark
                        size={16}
                        strokeWidth={1.3}
                        className="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-110 sm:h-5 sm:w-5"
                      />
                    </span>
                  </CardLayer>

                  <CardLayer z={18} hoverZ={34} className="mt-4 flex-1 sm:mt-6">
                    <h3 className="font-display text-[0.9rem] leading-snug text-ink-strong sm:text-[1.05rem]">
                      {forum}
                    </h3>
                  </CardLayer>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
