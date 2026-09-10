"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/gallery";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

type Filter = GalleryCategory | "All";

function GalleryLoader() {
  return (
    <span
      aria-hidden
      className="relative block h-6 w-6 animate-[spin_1.2s_linear_infinite] rounded-full shadow-[0_0_8px_#C8A44D,0_0_18px_rgba(255,210,90,0.85)] [will-change:transform]"
      style={{
        background:
          "conic-gradient(from 218deg, transparent 0deg 28deg, #C8A44D 28deg 36deg, transparent 36deg 44deg, #C8A44D 44deg 52deg, transparent 52deg 60deg, #C8A44D 60deg 68deg, transparent 68deg 76deg, #C8A44D 76deg 84deg, transparent 84deg 92deg, #FFF1A8 92deg 142deg, #C8A44D 142deg 218deg)",
        mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
        WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))",
      }}
    >
      <span className="absolute inset-[6px] rounded-full border border-[var(--gold)]/90 shadow-[inset_0_0_5px_rgba(255,241,168,0.7)]" />
    </span>
  );
}

/** Spans that give the wall rhythm; the grid packs densely so none leave a hole. */
const SPANS: Record<GalleryItem["shape"], string> = {
  square: "row-span-2",
  tall: "row-span-3",
  wide: "col-span-2 row-span-2",
};

/**
 * A photograph if one has been supplied, a typeset plate if not. The plate is
 * deliberate rather than apologetic: a wall of grey boxes reads as broken, where
 * a wall of numbered plates reads as a collection still being printed.
 */
function Plate({ item, index }: { item: GalleryItem; index: number }) {
  const image = item.image?.trim();
  const hasValidImage = Boolean(image?.startsWith("/") && !image.startsWith("//"));

  return (
    <div className="absolute inset-0 overflow-hidden rounded-xl border border-line">
      {hasValidImage ? (
        <Image
          src={image as string}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-1000 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            // The angle walks with the index so neighbouring plates never match.
            background: `linear-gradient(${120 + index * 24}deg, color-mix(in oklab, var(--gold) 14%, var(--bg-elev)), var(--bg-deep) 74%)`,
          }}
        />
      )}

      <div className="grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--bg-deep) 88%, transparent))",
        }}
      />

      <span aria-hidden className="absolute left-0 top-0 h-10 w-px bg-[var(--gold)]/45" />
      <span aria-hidden className="absolute left-0 top-0 h-px w-10 bg-[var(--gold)]/45" />

      <span className="absolute right-3 top-3 font-display text-[0.7rem] tabular-nums text-[var(--gold)]/70 sm:right-4 sm:top-4">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
        <span className="block text-[0.52rem] uppercase tracking-[0.18em] text-[var(--gold)]/90 sm:text-[0.58rem]">
          {item.category} · {item.date}
        </span>
        <h3 className="mt-1.5 font-display text-[0.9rem] leading-snug text-ink-strong sm:text-[1.05rem]">
          {item.title}
        </h3>
      </div>
    </div>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onStep,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const item = items[index];

  // Escape closes, arrows step, and the page behind is held still.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === "ArrowRight") onStep(1);
    }

    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onStep]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/85 px-3 py-5 backdrop-blur-sm sm:px-5 sm:py-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative max-h-[calc(100dvh-2.5rem)] w-[92vw] max-w-[44rem] overflow-y-auto sm:max-h-[calc(100dvh-4rem)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-11 right-0 grid h-9 w-9 place-items-center rounded-full border border-line bg-[var(--bg-elev)] text-muted transition-colors duration-300 hover:border-[var(--gold)]/60 hover:text-[var(--gold)]"
        >
          <X size={16} strokeWidth={1.5} aria-hidden />
        </button>

        <div className="overflow-hidden rounded-2xl border border-line bg-[var(--bg-elev)]">
          <div className="relative aspect-[16/10] max-h-[46vh] w-full">
            <Plate item={item} index={index} />
          </div>

          <div className="p-5 sm:p-7">
            <span className="text-[0.58rem] uppercase tracking-[0.2em] text-[var(--gold)]">
              {item.category} · {item.date}
            </span>
            <h2 className="mt-2.5 font-display text-xl leading-tight text-ink-strong sm:text-2xl">
              {item.title}
            </h2>
            <p className="mt-3 max-w-2xl text-[0.875rem] leading-7 text-muted sm:text-[0.95rem] sm:leading-8">
              {item.caption}
            </p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted tabular-nums">
                {index + 1} / {items.length}
              </span>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous plate"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-[var(--gold)]/60 hover:text-[var(--gold)]"
                >
                  <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next plate"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-[var(--gold)]/60 hover:text-[var(--gold)]"
                >
                  <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GalleryGrid({ plates }: { plates: GalleryItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);

  const items = useMemo(
    () =>
      filter === "All"
        ? plates
        : plates.filter((item) => item.category === filter),
    [filter, plates],
  );

  // Wraps at both ends, so the arrows never dead-end mid-collection.
  const step = useCallback(
    (delta: number) =>
      setOpen((current) =>
        current === null ? current : (current + delta + items.length) % items.length,
      ),
    [items.length],
  );

  const close = useCallback(() => setOpen(null), []);

  const filters: Filter[] = ["All", ...GALLERY_CATEGORIES];

  return (
    <section className="shell !mx-auto mt-16 w-full max-w-[76rem] sm:mt-20 md:mt-24">
      <SectionHeading
        eyebrow="The wall"
        title="Plates from the practice"
        accent={["Plates"]}
        variant="slide"
      />

      <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-2 sm:mt-11 sm:gap-2.5">
        {filters.map((name) => {
          const active = filter === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => {
                setFilter(name);
                setOpen(null);
              }}
              aria-pressed={active}
              className={cn(
                "min-h-9 rounded-full border px-3.5 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] transition-colors duration-300 sm:px-4 sm:text-[0.7rem]",
                "motion-reduce:transition-none",
                active
                  ? "border-[var(--gold)]/70 bg-[var(--halo)] text-[var(--gold)]"
                  : "border-line text-muted hover:border-[var(--gold)]/45 hover:text-ink-strong",
              )}
            >
              {name}
            </button>
          );
        })}
      </Reveal>

      <ul className="mt-8 grid auto-rows-[5.5rem] grid-flow-dense grid-cols-2 gap-2.5 sm:mt-10 sm:auto-rows-[6.5rem] sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal
            key={item.id}
            as="li"
            variant="depth"
            delay={(i % 4) * 0.06}
            className={cn("h-full", SPANS[item.shape])}
          >
            <TiltCard intensity={7} className="h-full">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="relative block h-full w-full transform-3d text-left"
                aria-label={`Open ${item.title}`}
              >
                <CardLayer z={14} hoverZ={30} className="absolute inset-1.5 sm:inset-2">
                  <Plate item={item} index={i} />
                </CardLayer>

                <CardLayer
                  z={44}
                  hoverZ={70}
                  as="span"
                  className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-[var(--gold)]/45 bg-[var(--bg-deep)]/80 text-[var(--gold)] opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 sm:right-5 sm:top-5"
                >
                  <GalleryLoader />
                </CardLayer>
              </button>
            </TiltCard>
          </Reveal>
        ))}
      </ul>

      <Reveal
        as="p"
        delay={0.15}
        className="mt-8 text-[0.7rem] uppercase tracking-[0.16em] text-muted sm:mt-10 sm:text-[0.75rem]"
      >
        {items.length} {items.length === 1 ? "plate" : "plates"}
        {filter === "All" ? " on the wall" : ` under ${filter.toLowerCase()}`}
      </Reveal>

      {open !== null && (
        <Lightbox items={items} index={open} onClose={close} onStep={step} />
      )}
    </section>
  );
}
