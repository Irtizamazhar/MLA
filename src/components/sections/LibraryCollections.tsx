"use client";

import { BookOpen, Landmark, Scale } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

const COLLECTIONS = [
  {
    title: "Legal References",
    text: "Core texts and practical reference material for navigating legal questions with care.",
    icon: BookOpen,
    index: "01",
  },
  {
    title: "Practice Insights",
    text: "Guides and explanatory resources shaped around the areas in which we advise clients.",
    icon: Scale,
    index: "02",
  },
  {
    title: "Court & Procedure",
    text: "Useful material on legal process, forums, and the preparation a matter may require.",
    icon: Landmark,
    index: "03",
  },
];

export function LibraryCollections() {
  return (
    <section className="shell !mx-auto mt-10 w-full max-w-[76rem] sm:mt-12 md:mt-14">
      <div className="mb-5 flex items-end justify-between gap-5 sm:mb-7">
        <div>
          <span className="eyebrow text-[var(--gold)]">Collection focus</span>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ink-strong sm:text-4xl">
            A considered place to begin.
          </h2>
        </div>
        <span className="hidden text-[0.7rem] uppercase tracking-[0.22em] text-muted sm:block">
          MLA Advocates
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6">
        {COLLECTIONS.map(({ title, text, icon: Icon, index }, i) => (
          <Reveal key={title} variant="depth" delay={i * 0.09} className="h-full">
            <TiltCard intensity={8} className="h-full">
              {/* Icon, index, title and body each on their own plane, so the
                  card gains interior parallax as it turns. */}
              <div className="relative flex h-full transform-3d flex-col p-3 sm:p-5 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <CardLayer z={36} hoverZ={62}>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gold)]/50 bg-[var(--halo)] text-[var(--gold)] transition-all duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)] group-hover:shadow-[0_0_32px_-10px_var(--gold)] sm:h-10 sm:w-10">
                      <Icon
                        className="h-3.5 w-3.5 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:-rotate-6 group-hover:scale-110 sm:h-[18px] sm:w-[18px]"
                        strokeWidth={1.35}
                        aria-hidden
                      />
                    </span>
                  </CardLayer>

                  <CardLayer z={12} as="span" className="hidden eyebrow text-[0.6rem] text-muted sm:inline">
                    {index}
                  </CardLayer>
                </div>

                <CardLayer z={24} hoverZ={42} className="mt-5 sm:mt-7">
                  <h3 className="font-display text-base leading-tight text-ink-strong sm:text-2xl md:text-[1.75rem]">
                    {title}
                  </h3>
                </CardLayer>

                <CardLayer z={14} hoverZ={26} className="mt-2 hidden sm:block">
                  <p className="text-sm leading-7 text-muted md:text-[0.95rem]">{text}</p>
                </CardLayer>

                <span
                  aria-hidden
                  className="absolute inset-x-3 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100 sm:inset-x-5 md:inset-x-7"
                />
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
