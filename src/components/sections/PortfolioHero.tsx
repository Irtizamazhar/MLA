"use client";

import Image from "next/image";
import { useRef } from "react";
import { useInView } from "motion/react";
import { MapPin } from "lucide-react";

import {
  PORTFOLIO_FORUMS,
  PORTFOLIO_PRACTICE,
  PORTFOLIO_PROFILE,
} from "@/lib/portfolio";
import { useCountUp } from "@/hooks/useCountUp";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { SectionVisual } from "@/components/three/SectionVisual";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GoldDust } from "@/components/ui/GoldDust";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { OrbitalRings } from "@/components/ui/OrbitalRings";
import { Reveal } from "@/components/ui/Reveal";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

/**
 * Counts are derived from the lists themselves rather than typed twice, so the
 * figures on the band cannot drift from the sections they summarise.
 */
const FIGURES = [
  { id: "years", value: PORTFOLIO_PROFILE.years, suffix: "", label: "Years of Practice" },
  { id: "areas", value: PORTFOLIO_PRACTICE.length, suffix: "", label: "Areas of Practice" },
  { id: "forums", value: PORTFOLIO_FORUMS.length, suffix: "", label: "Courts & Forums" },
];

function Figure({
  figure,
  active,
  delay,
}: {
  figure: (typeof FIGURES)[number];
  active: boolean;
  delay: number;
}) {
  const reduced = usePrefersReducedMotion();
  const value = useCountUp(figure.value, { active, reduced, duration: 1800 });

  return (
    <Reveal variant="depth" delay={delay} className="group">
      <div className="flex transform-3d flex-col items-center px-2 py-7 text-center transition-transform duration-700 ease-[var(--ease-lux)] group-hover:[transform:rotateX(8deg)_translateZ(28px)] sm:py-9">
        <span className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none">
          <span className="gold-text tabular-nums">{Math.round(value)}</span>
          <span className="text-[var(--gold)]">{figure.suffix}</span>
        </span>
        <span className="mt-4 h-px w-8 bg-[var(--gold)]/60" />
        <span className="mt-4 text-[0.58rem] uppercase leading-tight tracking-[0.16em] text-muted sm:text-[0.66rem] sm:tracking-[0.2em]">
          {figure.label}
        </span>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------ gold plating */

/**
 * The plate the card is cut from. A dark bevelled face with a lit top edge and
 * a shadowed bottom edge — that pairing is what reads as machined metal rather
 * than a flat panel with a border drawn on it.
 */
function CardPlate() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl"
      style={{
        background:
          "linear-gradient(160deg, color-mix(in oklab, var(--gold) 8%, var(--bg-elev)) 0%, var(--bg-deep) 50%, #04060b 100%)",
        boxShadow: [
          "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 30%, transparent)",
          "inset 0 -1px 0 rgba(0,0,0,0.92)",
          "inset 1px 0 0 color-mix(in oklab, var(--gold) 12%, transparent)",
          "inset -1px 0 0 rgba(0,0,0,0.8)",
          "inset 0 0 60px rgba(0,0,0,0.6)",
        ].join(", "),
      }}
    />
  );
}

/** The brushed-gold edge, uneven so it catches light like real metal. */
function GoldEdge({ radius = "1rem" }: { radius?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-700 ease-[var(--ease-lux)] group-hover:opacity-100"
      style={{
        borderRadius: radius,
        padding: "1px",
        background:
          "linear-gradient(145deg, color-mix(in oklab, var(--gold-bright) 85%, transparent), color-mix(in oklab, var(--gold) 26%, transparent) 26%, transparent 48%, color-mix(in oklab, var(--gold) 24%, transparent) 72%, color-mix(in oklab, var(--gold-bright) 65%, transparent))",
        WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    />
  );
}

/** A second hairline set in from the edge: two rules is what makes it read as a plate. */
function InnerRule() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-[5px] rounded-[0.8rem] border border-[var(--gold)]/22 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/45"
    />
  );
}

/** Corner ticks rather than a full frame — the detail, not the enclosure. */
function GoldCorners() {
  const outer =
    "pointer-events-none absolute h-5 w-5 border-[var(--gold)]/60 transition-all duration-700 ease-[var(--ease-lux)] group-hover:h-6 group-hover:w-6 group-hover:border-[var(--gold-bright)]/95";
  const inner =
    "pointer-events-none absolute h-2 w-2 border-[var(--gold-bright)]/0 transition-all duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/55";
  return (
    <span aria-hidden>
      <span className={`${outer} left-2 top-2 border-l border-t`} />
      <span className={`${outer} right-2 top-2 border-r border-t`} />
      <span className={`${outer} bottom-2 left-2 border-b border-l`} />
      <span className={`${outer} bottom-2 right-2 border-b border-r`} />

      <span className={`${inner} left-3.5 top-3.5 border-l border-t`} />
      <span className={`${inner} right-3.5 top-3.5 border-r border-t`} />
      <span className={`${inner} bottom-3.5 left-3.5 border-b border-l`} />
      <span className={`${inner} bottom-3.5 right-3.5 border-b border-r`} />
    </span>
  );
}

/** A band of light crossing the plate on hover. Skipped under reduced motion. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl motion-reduce:hidden"
    >
      <span
        className="absolute -inset-y-8 -left-1/3 w-1/3 -translate-x-full rotate-12 opacity-0 transition-all duration-[1100ms] ease-[var(--ease-lux)] group-hover:translate-x-[420%] group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--gold-bright) 16%, transparent), transparent)",
        }}
      />
    </span>
  );
}

/**
 * Portrait plate. The photograph, the monogram and the credential each sit on
 * their own depth plane, so the card gains interior parallax as it turns rather
 * than reading as one flat image that merely rotates. The plate, the two gold
 * rules and the corner ticks sit behind all of it, giving the card an edge that
 * has thickness instead of a single drawn line.
 */
function PortraitCard() {
  return (
    <TiltCard
      intensity={9}
      className="shadow-[0_2px_4px_rgba(0,0,0,0.62),0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-shadow duration-700 ease-[var(--ease-lux)] hover:shadow-[0_3px_6px_rgba(0,0,0,0.68),0_26px_54px_-20px_rgba(0,0,0,0.95),0_40px_92px_-42px_color-mix(in_oklab,var(--gold)_62%,transparent)]"
    >
      <div className="relative transform-3d p-3 sm:p-4">
        <CardPlate />
        <GoldEdge radius="1rem" />
        <InnerRule />
        <GoldCorners />
        <Sheen />

        <CardLayer z={14} hoverZ={30}>
          <div
            className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--gold)]/25 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)]/45"
            style={{
              boxShadow:
                "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 20%, transparent), 0 12px 30px -14px rgba(0,0,0,0.92)",
            }}
          >
            <Image
              src="/portfolio-portrait.jpg"
              alt={PORTFOLIO_PROFILE.name + ", " + PORTFOLIO_PROFILE.title}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 24rem"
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
            <div className="grain pointer-events-none absolute inset-0" />

            {/* Inset hairline: the plate around the photograph itself. */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-[7px] rounded-[0.4rem] border border-[var(--gold)]/28 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/50"
            />
            <span className="absolute inset-x-5 bottom-5 h-px bg-[var(--gold)]/45" />
          </div>
        </CardLayer>

        <CardLayer
          z={44}
          hoverZ={78}
          className="absolute left-0 top-7 rounded-r-full border border-[var(--gold)]/45 bg-[var(--bg-deep)]/90 px-4 py-2 backdrop-blur-sm transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/80"
          as="span"
        >
          <span className="font-display text-sm tracking-[0.22em] text-[var(--gold)]">
            {PORTFOLIO_PROFILE.monogram}
          </span>
        </CardLayer>

        <CardLayer z={30} hoverZ={54} className="relative px-1 pb-1 pt-4 sm:px-2 sm:pt-5">
          {/* Nameplate rule: draws itself out in gold as the card is hovered. */}
          <span
            aria-hidden
            className="mb-3 block h-px w-8 origin-left bg-[var(--gold)]/45 transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-14 group-hover:bg-[var(--gold-bright)]/80"
          />
          <p className="font-display text-lg leading-tight text-ink-strong sm:text-xl">
            {PORTFOLIO_PROFILE.title}
          </p>
          <p className="mt-2 text-[0.62rem] uppercase leading-4 tracking-[0.18em] text-muted sm:text-[0.7rem]">
            {PORTFOLIO_PROFILE.experience}
          </p>
        </CardLayer>
      </div>
    </TiltCard>
  );
}

export function PortfolioHero() {
  const band = useRef<HTMLDivElement>(null);
  const inView = useInView(band, { once: true, margin: "-18% 0px" });

  return (
    <section className="relative overflow-hidden pb-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--gold)]/8 blur-[120px]" />
      </div>

      {/* Held well back and behind the copy: depth, not a second focal point. */}
      <SectionVisual
        scene="why"
        className="pointer-events-none absolute -right-24 top-4 hidden h-[32rem] w-[32rem] opacity-35 lg:block"
        fallback={
          <div className="grid h-full w-full place-items-center opacity-55">
            <OrbitalRings size={420} />
          </div>
        }
      />
      <GoldDust density={0.7} />

      <div className="shell !mx-auto relative w-full max-w-[76rem]">
        <div className="mb-6 sm:mb-8">
          <div className="inline-block">
            <span className="eyebrow text-[var(--gold)]">The Advocate</span>
            <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] lg:gap-16">
          <div className="max-w-[46rem]">
            <AnimatedText
              as="h1"
              variant="char"
              mode="mount"
              text={PORTFOLIO_PROFILE.name}
              accent={["Abbasi"]}
              className="display-lg text-ink-strong"
            />

            <Reveal delay={0.25} className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-[var(--gold)] sm:text-[0.78rem]">
                {PORTFOLIO_PROFILE.title}
              </span>
              <span aria-hidden className="h-3 w-px bg-[var(--gold)]/40" />
              <span className="text-[0.7rem] uppercase tracking-[0.22em] text-muted sm:text-[0.78rem]">
                {PORTFOLIO_PROFILE.role}
              </span>
              <span aria-hidden className="h-3 w-px bg-[var(--gold)]/40" />
              <span className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.22em] text-muted sm:text-[0.78rem]">
                <MapPin size={13} strokeWidth={1.5} className="text-[var(--gold)]" />
                {PORTFOLIO_PROFILE.location}
              </span>
            </Reveal>

            <div className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
              {PORTFOLIO_PROFILE.intro.map((para, i) => (
                <Reveal
                  key={i}
                  as="p"
                  delay={0.35 + i * 0.1}
                  className="text-[0.9375rem] leading-7 text-muted sm:text-base sm:leading-8"
                >
                  {para}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.6} className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton href="/contact" strength={0.24}>
                Book a Consultation
              </MagneticButton>
              <MagneticButton href="/about" variant="outline" strength={0.2}>
                About the Practice
              </MagneticButton>
            </Reveal>
          </div>

          <div className="mx-auto w-full max-w-[20rem] lg:max-w-[22rem] lg:justify-self-end">
            <Reveal variant="depth" delay={0.2}>
              <PortraitCard />
            </Reveal>
          </div>
        </div>

        <div
          ref={band}
          className="perspective-[1000px] mt-14 grid grid-cols-3 rounded-3xl border border-line bg-[color-mix(in_oklab,var(--bg-elev)_70%,transparent)] px-2 backdrop-blur-[2px] sm:mt-16 sm:px-4"
        >
          {FIGURES.map((figure, i) => (
            <div key={figure.id} className="border-r border-line last:border-r-0">
              <Figure figure={figure} active={inView} delay={i * 0.09} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
