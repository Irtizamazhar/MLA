"use client";

import { useMemo, useState } from "react";

import {
  BOOK_CATEGORIES,
  type Book,
  type BookCategory,
} from "@/lib/library";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CardLayer, TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

type Filter = BookCategory | "All";

/**
 * A typeset cover plate rather than a scanned jacket: the collection has no
 * artwork yet, and a set of consistent plates reads as a shelf where a grid of
 * grey placeholders would read as missing images.
 */
function Cover({ book }: { book: Book }) {
  return (
    <CardLayer z={16} hoverZ={34}>
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-line">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 12% 0%, color-mix(in oklab, var(--gold) 13%, var(--bg-elev)), var(--bg-deep) 72%)",
          }}
        />
        {/* The binding edge, so the plate reads as a spine-on-shelf. */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-[var(--gold)]/45" />
        <span aria-hidden className="absolute inset-y-0 left-2.5 w-px bg-[var(--gold)]/20" />

        <div className="relative flex h-full flex-col justify-between p-4 pl-6 sm:p-5 sm:pl-7">
          <span className="text-[0.55rem] uppercase tracking-[0.2em] text-[var(--gold)]/90 sm:text-[0.6rem]">
            {book.category}
          </span>

          <div>
            <h3 className="font-display text-[0.95rem] leading-snug text-ink-strong sm:text-[1.1rem]">
              {book.title}
            </h3>
            <span className="mt-3 block h-px w-7 bg-[var(--gold)]/60" />
            <p className="mt-3 text-[0.62rem] uppercase leading-4 tracking-[0.16em] text-muted sm:text-[0.68rem]">
              {book.author}
            </p>
          </div>
        </div>
      </div>
    </CardLayer>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <TiltCard intensity={7} className="h-full">
      <div className="flex h-full transform-3d flex-col p-3 sm:p-4">
        <Cover book={book} />

        <CardLayer z={10} hoverZ={22} className="mt-4 flex flex-1 flex-col">
          <p className="text-[0.78rem] leading-6 text-muted sm:text-[0.85rem] sm:leading-7">
            {book.description}
          </p>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.6rem] uppercase tracking-[0.16em] text-muted/80 sm:text-[0.65rem]">
            <span>{book.edition}</span>
            <span aria-hidden className="h-2.5 w-px bg-[var(--gold)]/35" />
            <span className="tabular-nums">{book.year}</span>
          </p>
        </CardLayer>
      </div>
    </TiltCard>
  );
}

export function LibraryBooks({ books: all }: { books: Book[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const books = useMemo(
    () => (filter === "All" ? all : all.filter((b) => b.category === filter)),
    [filter, all],
  );

  const filters: Filter[] = ["All", ...BOOK_CATEGORIES];

  return (
    <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
      <SectionHeading
        eyebrow="On the shelves"
        title="Titles held in the collection"
        accent={["collection"]}
        variant="slide"
        description="Reference works and practitioner texts across the areas in which we advise. Each entry notes the edition held, so you know which printing an opinion was drawn from."
      />

      <Reveal
        as="div"
        delay={0.1}
        className="mt-9 flex flex-wrap gap-2 sm:mt-11 sm:gap-2.5"
      >
        {filters.map((name) => {
          const active = filter === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => setFilter(name)}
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

      <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {books.map((book, i) => (
          <Reveal
            key={book.id}
            as="li"
            variant="depth"
            delay={(i % 4) * 0.07}
            className="h-full"
          >
            <BookCard book={book} />
          </Reveal>
        ))}
      </ul>

      <Reveal
        as="p"
        delay={0.15}
        className="mt-8 text-[0.7rem] uppercase tracking-[0.16em] text-muted sm:mt-10 sm:text-[0.75rem]"
      >
        {books.length} {books.length === 1 ? "title" : "titles"}
        {filter === "All" ? " in the collection" : ` under ${filter.toLowerCase()}`}
      </Reveal>
    </section>
  );
}
