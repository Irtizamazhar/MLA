"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UserPlus } from "lucide-react";

import { type TeamMember } from "@/lib/team";
import { Reveal } from "@/components/ui/Reveal";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

/**
 * A portrait if one has been supplied, a monogram plate if not — so a member
 * added from the admin panel without a photograph still reads as finished
 * rather than as a broken image.
 */
function Portrait({ member }: { member: TeamMember }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-line">
      {member.image ? (
        <>
          <Image
            src={member.image}
            alt={`${member.name}, ${member.position}`}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 22rem"
            className="object-cover object-[50%_12%] transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-[1.04]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 45%, color-mix(in oklab, var(--bg-deep) 80%, transparent))",
            }}
          />
        </>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(155deg, color-mix(in oklab, var(--gold) 16%, var(--bg-elev)), var(--bg-deep) 72%)",
            }}
          />
          <span className="absolute inset-0 grid place-items-center font-display text-6xl tracking-[0.08em] text-ink-strong/85 transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-105">
            {member.monogram}
          </span>
        </>
      )}

      <div className="grain pointer-events-none absolute inset-0" />
      <span className="absolute inset-x-5 bottom-5 h-px bg-[var(--gold)]/45" />
    </div>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <TiltCard intensity={6}>
      <div className="relative transform-3d p-4 sm:p-6 lg:p-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div>
            <CardLayer z={16} hoverZ={34}>
              <Portrait member={member} />
            </CardLayer>

            <CardLayer z={30} hoverZ={52} className="pt-5">
              <h2 className="font-display text-2xl leading-tight text-ink-strong sm:text-[1.75rem]">
                {member.name}
              </h2>
              <p className="mt-2.5 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--gold)] sm:text-[0.74rem]">
                {member.position}
              </p>
              <p className="mt-2 text-[0.68rem] uppercase leading-5 tracking-[0.16em] text-muted sm:text-[0.72rem]">
                {member.practice}
              </p>
            </CardLayer>
          </div>

          <CardLayer z={12} hoverZ={26} className="flex flex-col">
            <div className="space-y-4 sm:space-y-5">
              {member.bio.map((para, i) => (
                <p
                  key={i}
                  className="text-[0.9rem] leading-7 text-muted sm:text-[0.975rem] sm:leading-8"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <p className="eyebrow text-[var(--gold)]">Standing</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {member.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start gap-2.5 text-[0.82rem] leading-6 text-muted sm:text-[0.88rem]"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 h-2 w-2 shrink-0 rotate-45 border border-[var(--gold)]/70"
                    />
                    {credential}
                  </li>
                ))}
              </ul>
            </div>

            {member.profileHref && (
              <Link
                href={member.profileHref}
                className="group/link mt-8 inline-flex min-h-11 w-fit items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.2em] text-ink-strong transition-colors duration-300 hover:text-[var(--gold)] motion-reduce:transition-none"
              >
                Full profile
                <ArrowRight
                  size={14}
                  strokeWidth={1.5}
                  className="text-[var(--gold)] transition-transform duration-500 ease-[var(--ease-lux)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            )}
          </CardLayer>
        </div>

        <span
          aria-hidden
          className="absolute inset-x-4 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100 sm:inset-x-6 lg:inset-x-8"
        />
      </div>
    </TiltCard>
  );
}

export function TeamRoster({ members }: { members: TeamMember[] }) {
  return (
    <section className="shell !mx-auto mt-16 w-full max-w-[76rem] sm:mt-20 md:mt-24">
      <div className="space-y-6 sm:space-y-8">
        {members.map((member, i) => (
          <Reveal key={member.id} variant="depth" delay={i * 0.08}>
            <MemberCard member={member} />
          </Reveal>
        ))}
      </div>

      <Reveal variant="depth" delay={0.12} className="mt-6 sm:mt-8">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-dashed border-line px-5 py-8 sm:flex-row sm:items-center sm:gap-7 sm:px-8 sm:py-10">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-[var(--gold)] sm:h-13 sm:w-13">
            <UserPlus size={19} strokeWidth={1.3} aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl leading-tight text-ink-strong sm:text-2xl">
              The practice is growing.
            </h2>
            <p className="mt-2.5 max-w-2xl text-[0.875rem] leading-7 text-muted sm:text-[0.95rem] sm:leading-8">
              Further counsel and associates will be listed here as they join. For a matter that
              needs attention now, speak to us directly.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--gold)]/55 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[#07101f] sm:px-6 sm:tracking-[0.22em] motion-reduce:transition-none"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
