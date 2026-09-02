"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, UserPlus, X } from "lucide-react";

import { type TeamMember } from "@/lib/team";
import { Reveal } from "@/components/ui/Reveal";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";

/**
 * Counsel added to fill the three-card rail while the roster is still being
 * built. Replace or delete these as real members are published in
 * `src/lib/team.ts` — the grid reads whatever it is given.
 */
const PLACEHOLDER_MEMBERS: TeamMember[] = [
  {
    id: "associate-1",
    name: "Sarah Nadeem Qureshi",
    position: "Senior Associate",
    practice: "Corporate & Commercial",
    monogram: "SQ",
    bio: [
      "Sarah Nadeem Qureshi advises the firm's corporate clients on company formation, shareholder agreements, regulatory compliance and commercial contracts, and appears in banking and recovery matters before the High Courts and specialised tribunals.",
      "She reads a transaction the way it will be read in litigation — which is why her drafting holds when a commercial relationship turns contentious.",
    ],
    credentials: [
      "Advocate High Court, Islamabad",
      "Corporate & Regulatory Advisory",
      "Banking and Recovery Litigation",
      "Contract Drafting & Negotiation",
    ],
  },
  {
    id: "associate-2",
    name: "Hamza Tariq Malik",
    position: "Associate",
    practice: "Criminal & Family Litigation",
    monogram: "HM",
    bio: [
      "Hamza Tariq Malik handles the practice's criminal defence and family matters, appearing daily before the District and Sessions Courts in Islamabad and Rawalpindi on bail applications, trials and appeals.",
      "He carries the part of the docket that demands presence rather than paperwork — the hearings where a client needs counsel who already knows the file standing beside them.",
    ],
    credentials: [
      "Advocate, District & Sessions Courts",
      "Criminal Trials & Bail Matters",
      "Family & Guardianship Proceedings",
      "Service and Civil Appeals",
    ],
  },
];

/**
 * Portraits used on this page only, so the roster can carry chambers
 * photography without changing the images the about and portfolio pages use.
 */
const PORTRAIT_OVERRIDES: Record<string, string> = {
  founder: "/mohsin-abbasi.jpg",
};

/**
 * Copy typed into the admin panel is sometimes pasted from a document saved as
 * UTF-8 and read back as Windows-1252, so an em dash arrives mangled and would
 * print that way. Repairing it on the way in keeps the roster clean whatever
 * the source of the row.
 *
 * The patterns are written as escape sequences rather than literal characters
 * so this file survives being opened, saved or copied by an editor that does
 * not agree with us about encoding.
 */
const MOJIBAKE: Array<[RegExp, string]> = [
  [/\u00e2\u20ac\u201d/g, "\u2014"], // em dash
  [/\u00e2\u20ac\u201c/g, "\u2013"], // en dash
  [/\u00e2\u20ac\u2122/g, "\u2019"], // right single quote
  [/\u00e2\u20ac\u0153/g, "\u201c"], // left double quote
  [/\u00e2\u20ac\u00a6/g, "\u2026"], // ellipsis
  [/\u00e2\u20ac/g, "\u201d"], // right double quote (must stay last)
  [/\u00c2\u00a0/g, " "], // non-breaking space
];

const mend = (value: string) =>
  MOJIBAKE.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);

/** Always three cards: published counsel first, placeholders only to fill. */
function buildRoster(members: TeamMember[]): TeamMember[] {
  const filled =
    members.length >= 3 ? members : [...members, ...PLACEHOLDER_MEMBERS].slice(0, 3);

  return filled.map((member) => ({
    ...member,
    image: PORTRAIT_OVERRIDES[member.id] ?? member.image,
    name: mend(member.name),
    position: mend(member.position),
    practice: mend(member.practice),
    bio: member.bio.map(mend),
    credentials: member.credentials.map(mend),
  }));
}

/* ------------------------------------------------------------ gold plating */

/** The brushed-gold edge every card and the spotlight share. */
function GoldEdge({ radius = "1rem" }: { radius?: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-700 ease-[var(--ease-lux)] group-hover:opacity-100"
      style={{
        borderRadius: radius,
        padding: "1px",
        background:
          "linear-gradient(145deg, color-mix(in oklab, var(--gold-bright) 82%, transparent), color-mix(in oklab, var(--gold) 26%, transparent) 26%, transparent 48%, color-mix(in oklab, var(--gold) 24%, transparent) 72%, color-mix(in oklab, var(--gold-bright) 62%, transparent))",
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    />
  );
}

/**
 * The plate itself. A dark bevelled face with a lit top edge and a shadowed
 * bottom edge, which is what reads as physical depth rather than a flat
 * outline. Sits behind every other layer in the card.
 */
function CardPlate() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl transition-shadow duration-700 ease-[var(--ease-lux)]"
      style={{
        background:
          "linear-gradient(160deg, color-mix(in oklab, var(--gold) 7%, var(--bg-elev)) 0%, var(--bg-deep) 52%, #000 100%)",
        boxShadow: [
          "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 26%, transparent)",
          "inset 0 -1px 0 rgba(0,0,0,0.9)",
          "inset 1px 0 0 color-mix(in oklab, var(--gold) 10%, transparent)",
          "inset -1px 0 0 rgba(0,0,0,0.75)",
          "inset 0 0 48px rgba(0,0,0,0.62)",
        ].join(", "),
      }}
    />
  );
}

/**
 * The same bevelled plate as the cards, sized for the dialog. Lit top edge,
 * shadowed bottom edge and a deep inner falloff, so the panel reads as a solid
 * object sitting above the page rather than a flat sheet of colour.
 */
function DialogPlate() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl"
      style={{
        background:
          "linear-gradient(160deg, color-mix(in oklab, var(--gold) 9%, var(--bg-elev)) 0%, var(--bg-deep) 46%, #05070c 100%)",
        boxShadow: [
          "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 30%, transparent)",
          "inset 0 -1px 0 rgba(0,0,0,0.92)",
          "inset 1px 0 0 color-mix(in oklab, var(--gold) 12%, transparent)",
          "inset -1px 0 0 rgba(0,0,0,0.8)",
          "inset 0 0 90px rgba(0,0,0,0.55)",
        ].join(", "),
      }}
    />
  );
}

/**
 * A second gold hairline set in from the edge. Two concentric rules at
 * different brightnesses is the detail that makes a border read as machined
 * metal instead of a CSS outline.
 */
function InnerRule() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-[5px] rounded-[0.8rem] border border-[var(--gold)]/22 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/45"
    />
  );
}

/** Four gold corner ticks — the plate detail, not a full frame. */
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

/**
 * A narrow band of light that crosses the plate on hover. Skipped entirely for
 * anyone who has asked the system to reduce motion.
 */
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

/* -------------------------------------------------------------- card face */

function Portrait({ member }: { member: TeamMember }) {
  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--gold)]/25 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold)]/45"
      style={{
        boxShadow:
          "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 18%, transparent), 0 10px 24px -12px rgba(0,0,0,0.9)",
      }}
    >
      {member.image ? (
        <>
          <Image
            src={member.image}
            alt={`${member.name}, ${member.position}`}
            fill
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 19rem"
            className="object-cover object-[50%_16%] transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-[1.06]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, transparent 38%, color-mix(in oklab, var(--bg-deep) 92%, transparent) 92%)",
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
                "linear-gradient(155deg, color-mix(in oklab, var(--gold) 18%, var(--bg-elev)), var(--bg-deep) 74%)",
            }}
          />
          <div
            aria-hidden
            className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-125"
            style={{
              background:
                "radial-gradient(circle, color-mix(in oklab, var(--gold) 38%, transparent), transparent 70%)",
            }}
          />
          <span className="absolute inset-0 grid place-items-center font-display text-6xl tracking-[0.08em] text-ink-strong/85 transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-105">
            {member.monogram}
          </span>
        </>
      )}

      <div className="grain pointer-events-none absolute inset-0" />

      {/* Inset gold hairline: the plate around the portrait. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[7px] rounded-[0.35rem] border border-[var(--gold)]/30 transition-colors duration-700 ease-[var(--ease-lux)] group-hover:border-[var(--gold-bright)]/55"
      />
    </div>
  );
}

/**
 * The card only ever opens the profile on a deliberate action: click, tap,
 * Enter or Space. Hover and focus raise the plate and warm the gold, so the
 * card still announces that it is interactive, but nothing is revealed until
 * the visitor asks for it. That also makes the behaviour identical on touch
 * hardware, where hover does not exist.
 */
function MemberCard({ member, onOpen }: { member: TeamMember; onOpen: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`${member.name} — open full profile`}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      className="mx-auto h-full w-full max-w-[19rem] cursor-pointer rounded-2xl outline-none transition-transform duration-700 ease-[var(--ease-lux)] focus-visible:ring-2 focus-visible:ring-[var(--gold)]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-deep)] motion-safe:hover:-translate-y-1.5"
    >
      <TiltCard
        intensity={7}
        className="shadow-[0_2px_3px_rgba(0,0,0,0.6),0_14px_34px_-16px_rgba(0,0,0,0.9)] transition-shadow duration-700 ease-[var(--ease-lux)] hover:shadow-[0_3px_5px_rgba(0,0,0,0.65),0_22px_46px_-18px_rgba(0,0,0,0.95),0_34px_80px_-38px_color-mix(in_oklab,var(--gold)_62%,transparent)]"
      >
        <div className="relative flex h-full transform-3d flex-col p-3 sm:p-3.5">
          <CardPlate />
          <GoldEdge radius="1rem" />
          <InnerRule />
          <GoldCorners />
          <Sheen />

          <CardLayer z={18} hoverZ={40}>
            <Portrait member={member} />
          </CardLayer>

          <CardLayer z={32} hoverZ={58} className="flex flex-1 flex-col px-1 pb-0.5 pt-4">
            {/* Nameplate rule: draws itself in gold as the card is hovered. */}
            <span
              aria-hidden
              className="mb-3.5 block h-px w-8 origin-left bg-[var(--gold)]/45 transition-all duration-700 ease-[var(--ease-lux)] group-hover:w-14 group-hover:bg-[var(--gold-bright)]/80"
            />

            <h2 className="font-display text-[1.05rem] leading-tight text-ink-strong sm:text-[1.15rem]">
              {member.name}
            </h2>
            <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-[var(--gold)] sm:text-[0.64rem]">
              {member.position}
            </p>
            <p className="mt-1.5 text-[0.6rem] uppercase leading-4 tracking-[0.16em] text-muted sm:text-[0.63rem]">
              {member.practice}
            </p>

            <span className="mt-4 inline-flex items-center gap-2 text-[0.57rem] uppercase tracking-[0.2em] text-muted transition-colors duration-500 group-hover:text-[var(--gold)] sm:text-[0.6rem]">
              View profile
              <ArrowRight
                size={12}
                strokeWidth={1.5}
                className="transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-x-1"
              />
            </span>
          </CardLayer>
        </div>
      </TiltCard>
    </div>
  );
}

/* ---------------------------------------------------------------- popup */

function Spotlight({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  /**
   * A smooth-scroll library takes the wheel at the window, cancels it and
   * animates the page itself, which is why the panel would only move by
   * dragging its bar. Claiming the event on the way down and applying the
   * delta by hand puts the panel back in charge, whatever else is listening.
   */
  useEffect(() => {
    const region = scrollRef.current;
    if (!region) return;

    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      event.stopPropagation();

      // deltaMode: 0 pixels, 1 lines, 2 pages.
      const step =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * region.clientHeight
            : event.deltaY;

      region.scrollTop += step;
    };

    region.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => region.removeEventListener("wheel", onWheel, { capture: true });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[90] grid place-items-center p-4 sm:p-6"
    >
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-[color-mix(in_oklab,var(--bg-deep)_80%,transparent)] backdrop-blur-[6px]"
      />

      <motion.div
        role="dialog"
        aria-modal
        aria-label={`${member.name}, ${member.position}`}
        initial={{ opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex max-h-[86vh] w-full max-w-[46rem] flex-col overflow-hidden rounded-2xl"
        style={{
          boxShadow: [
            "0 2px 4px rgba(0,0,0,0.7)",
            "0 28px 60px -22px rgba(0,0,0,0.95)",
            "0 48px 120px -50px color-mix(in oklab, var(--gold) 55%, transparent)",
          ].join(", "),
        }}
      >
        <DialogPlate />
        <GoldEdge radius="1rem" />
        <InnerRule />
        <GoldCorners />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-bright)] to-transparent"
        />

        {/* Floated clear of the copy: the grid below reserves the top strip for
            it, so the control never sits on a line of text. */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-[var(--gold)]/35 bg-[color-mix(in_oklab,var(--bg-deep)_88%,transparent)] text-muted backdrop-blur-sm transition-all duration-300 hover:border-[var(--gold-bright)]/80 hover:text-[var(--gold-bright)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]/70 sm:right-5 sm:top-5"
        >
          <X size={15} strokeWidth={1.6} />
        </button>

        {/* The dialog owns its scrolling, and it covers the whole interior, so a
            wheel gesture anywhere over the panel moves this and not the page.
            `overscroll-contain` keeps the wheel from handing off at either end. */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="grid gap-6 px-5 pb-6 pt-16 sm:px-7 sm:pb-7 sm:pt-16 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-8">
            <div>
              <div
                className="relative mx-auto aspect-[4/5] w-full max-w-[13rem] overflow-hidden rounded-xl border border-[var(--gold)]/25 lg:mx-0"
                style={{
                  boxShadow:
                    "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 20%, transparent), 0 12px 28px -14px rgba(0,0,0,0.9)",
                }}
              >
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.position}`}
                    fill
                    sizes="(max-width: 1024px) 60vw, 13rem"
                    className="object-cover object-[50%_12%]"
                  />
                ) : (
                  <>
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(155deg, color-mix(in oklab, var(--gold) 18%, var(--bg-elev)), var(--bg-deep) 74%)",
                      }}
                    />
                    <span className="absolute inset-0 grid place-items-center font-display text-5xl tracking-[0.08em] text-ink-strong/85">
                      {member.monogram}
                    </span>
                  </>
                )}
                <div className="grain pointer-events-none absolute inset-0" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-[6px] rounded-[0.4rem] border border-[var(--gold)]/25"
                />
                <span className="absolute inset-x-4 bottom-4 h-px bg-[var(--gold)]/45" />
              </div>

              <h3 className="mt-4 font-display text-xl leading-tight text-ink-strong">
                {member.name}
              </h3>
              <p className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-[var(--gold)]">
                {member.position}
              </p>
              <p className="mt-1.5 text-[0.62rem] uppercase leading-4 tracking-[0.16em] text-muted">
                {member.practice}
              </p>
            </div>

            <div className="flex flex-col">
              <div className="space-y-3.5">
                {member.bio.map((para, i) => (
                  <p
                    key={i}
                    className="text-[0.85rem] leading-6 text-muted sm:text-[0.88rem] sm:leading-[1.6rem]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-6">
                <p className="eyebrow text-[var(--gold)]">Standing</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-2.5">
                  {member.credentials.map((credential) => (
                    <li
                      key={credential}
                      className="flex items-start gap-2 text-[0.78rem] leading-5 text-muted sm:text-[0.8rem]"
                    >
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 border border-[var(--gold)]/70"
                      />
                      {credential}
                    </li>
                  ))}
                </ul>
              </div>

              {member.profileHref && (
                <Link
                  href={member.profileHref}
                  className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.2em] text-ink-strong transition-colors duration-300 hover:text-[var(--gold)]"
                >
                  Full profile
                  <ArrowRight
                    size={14}
                    strokeWidth={1.5}
                    className="text-[var(--gold)] transition-transform duration-500 ease-[var(--ease-lux)] group-hover/link:translate-x-1"
                  />
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------------------------------------- section */

export function TeamRoster({ members }: { members: TeamMember[] }) {
  const roster = useMemo(() => buildRoster(members), [members]);
  const [active, setActive] = useState<TeamMember | null>(null);

  const close = () => setActive(null);

  useEffect(() => {
    if (!active) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);

    /**
     * Only the overflow is pinned. Taking the body out of flow with
     * `position: fixed` also works, but it drops the scroll offset, and with
     * `scroll-behavior: smooth` on the root the restore animates instead of
     * landing — which is what sent the page back to the top on close. Leaving
     * the body in flow means there is nothing to restore.
     */
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const previous = {
      rootOverflow: root.style.overflow,
      bodyOverflow: document.body.style.overflow,
      bodyPadding: document.body.style.paddingRight,
    };

    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;

    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previous.rootOverflow;
      document.body.style.overflow = previous.bodyOverflow;
      document.body.style.paddingRight = previous.bodyPadding;
    };
  }, [active]);

  return (
    <section className="shell !mx-auto mt-16 w-full max-w-[76rem] sm:mt-20 md:mt-24">
      <div className="mx-auto grid max-w-[62rem] gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {roster.map((member, i) => (
          <Reveal key={member.id} variant="depth" delay={i * 0.1} className="h-full">
            <MemberCard member={member} onOpen={() => setActive(member)} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && <Spotlight key={active.id} member={active} onClose={close} />}
      </AnimatePresence>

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
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--gold)]/55 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[#07101f] sm:px-6 sm:tracking-[0.22em]"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
