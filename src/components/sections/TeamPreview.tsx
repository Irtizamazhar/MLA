"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { type TeamMember } from "@/lib/team";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

/**
 * Portrait placeholder: a monogram plate rather than a grey box, so the card
 * looks finished until real photography is supplied.
 */
function Portrait({ member }: { member: TeamMember }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-line">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(155deg, color-mix(in oklab, var(--gold) 16%, var(--bg-elev)), var(--bg-deep) 72%)",
        }}
      />
      <div className="grain absolute inset-0" />
      <div
        aria-hidden
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-125"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--gold) 40%, transparent), transparent 70%)",
        }}
      />
      <span className="absolute inset-0 grid place-items-center font-display text-6xl tracking-[0.08em] text-ink-strong/85 transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-105">
        {member.monogram}
      </span>
      <span className="absolute inset-x-5 bottom-5 h-px bg-[var(--gold)]/40" />
    </div>
  );
}

export function TeamPreview({ members }: { members: TeamMember[] }) {
  // The grid is sized to what is published: one card should not sit at a
  // third of the width waiting for colleagues that have not been added yet.
  const single = members.length === 1;

  return (
    <section id="team" className="relative py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Counsel"
            title="Meet Our Legal Experts"
            accent={["Experts"]}
            variant="slide"
            className="lg:max-w-xl"
          />
          <Reveal delay={0.1} className="shrink-0">
            <p className="text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Counsel named in full on the
              <Link href="/team" className="ml-2 text-[var(--gold)] underline-offset-4 hover:underline">
                team page
              </Link>
            </p>
          </Reveal>
        </div>

        <div
          className={cn(
            "mt-16 grid gap-2.5 sm:gap-5 md:gap-6",
            single ? "max-w-[17rem] grid-cols-1" : "grid-cols-3",
          )}
        >
          {members.map((member, i) => (
            <Reveal key={member.id} variant="depth" delay={i * 0.1}>
              <TiltCard intensity={8}>
                <div className="transform-3d p-2.5 sm:p-4 md:p-5">
                  <CardLayer z={18} hoverZ={34}>
                    <Portrait member={member} />
                  </CardLayer>
                  <CardLayer z={32} hoverZ={52} className="px-0.5 pb-0.5 pt-3 sm:px-1 sm:pt-4 md:px-2 md:pb-2 md:pt-6">
                    <h3 className="font-display text-sm leading-tight text-ink-strong sm:text-lg md:text-[1.3rem]">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 text-[0.55rem] uppercase leading-tight tracking-[0.1em] text-gold sm:text-[0.72rem] sm:tracking-[0.2em]">
                      {member.position}
                    </p>
                    <p className="mt-2 text-[0.62rem] leading-4 text-muted sm:mt-3 sm:text-[0.875rem]">{member.practice}</p>
                  </CardLayer>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-12">
          <Link
            href="/team"
            className="group/link inline-flex min-h-11 items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ink-strong motion-reduce:transition-none"
          >
            View Our Team
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="text-[var(--gold)] transition-transform duration-500 ease-[var(--ease-lux)] group-hover/link:translate-x-1 motion-reduce:transition-none"
            />
            <span className="h-px w-10 bg-[var(--gold)]/50" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
