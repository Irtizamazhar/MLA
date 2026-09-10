"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";

import {
  BOOK_CATEGORIES,
  type Book,
  type BookCategory,
} from "@/lib/library";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Filter = BookCategory | "All";

/* ── shelf geometry ───────────────────────────────────────────
   Fixed numbers, because the board is painted as a repeating gradient on the
   shelf rather than as an element under a row. That is what lets six books
   wrap onto two lines on a narrow screen and still find a board under both.
   ------------------------------------------------------------------------ */
const SPINE_H = 300; // the tallest book
const BOARD = 12;    // the timber, seen edge-on
const REST = 26;     // air beneath the board, before the next shelf
const ROW = SPINE_H + BOARD + REST;

/** Books per shelf before a new one starts underneath. */
const PER_SHELF = 6;

/** How far each shelf tips, alternating down the stack. */
const TILT = 4;

/**
 * The front edge of the board.
 *
 * Read from the top down it is: a lit upper arris where the books sit, the
 * face of the timber falling into shadow, a dark chamfer at the bottom, then
 * the shadow it throws. Warm brown rather than the page's blue-black, because
 * a shelf that shares the wall's colour stops reading as an object.
 */
const TIMBER = `
  transparent 0 ${SPINE_H}px,
  #8A6738 ${SPINE_H}px ${SPINE_H + 1}px,
  #6B4E28 ${SPINE_H + 1}px ${SPINE_H + 4}px,
  #4A3620 ${SPINE_H + 4}px ${SPINE_H + 8}px,
  #2C2013 ${SPINE_H + 8}px ${SPINE_H + 10}px,
  #150F09 ${SPINE_H + 10}px ${SPINE_H + BOARD}px,
  rgba(0,0,0,0.4) ${SPINE_H + BOARD}px ${SPINE_H + BOARD + 5}px,
  transparent ${SPINE_H + BOARD + 5}px ${ROW}px
`;

/**
 * Spine colours per practice area.
 *
 * A real shelf is not one colour, and the variation is what makes it read as a
 * shelf rather than as a chart. Unknown keys fall through to the default, so a
 * category added in the admin panel appears as a plain dark binding instead of
 * breaking the page.
 */
const BINDINGS: Record<string, { from: string; to: string; foil: string }> = {
  Constitutional: { from: "#1B2438", to: "#0D1322", foil: "#D8B565" },
  Civil:          { from: "#17262A", to: "#0A1418", foil: "#CFAE63" },
  Criminal:       { from: "#2A1A1E", to: "#150C0F", foil: "#D6A85E" },
  Family:         { from: "#231C33", to: "#110D1B", foil: "#D2B06A" },
  Corporate:      { from: "#1A2130", to: "#0B0F18", foil: "#C8A44D" },
  Procedure:      { from: "#22201A", to: "#12100B", foil: "#D3B36A" },
};

const DEFAULT_BINDING = { from: "#171E2C", to: "#0A0E17", foil: "#C8A44D" };

const bindingFor = (category: string) => BINDINGS[category] ?? DEFAULT_BINDING;

/**
 * A small stable number from the title.
 *
 * Everything that varies per book — thickness, height, lean — comes from here
 * rather than from Math.random(), because a random value differs between the
 * server render and the client one and trips a hydration warning. The shelf
 * looks incidental; it is the same on every load.
 */
function hash(text: string) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) >>> 0;
  return h;
}

/**
 * Thicker for a longer title.
 *
 * Roughly true of the real thing, and it also earns the width a long title
 * needs once it wraps onto a second line down the spine.
 */
function spineWidth(book: Book) {
  const len = book.title.length;
  if (len > 34) return 78;
  if (len > 26) return 66;
  if (len > 18) return 56;
  return 46;
}

/** Not every volume is the same height, and an even skyline looks printed on. */
const HEIGHTS = [300, 282, 294, 268, 288, 276, 300, 286];
const LEANS = [0, -2.2, 1.4, 0, 2.6, -1.2, 0.8, -2.8, 1.9, 0];

function Spine({
  book,
  onOpen,
}: {
  book: Book;
  onOpen: () => void;
}) {
  const binding = bindingFor(book.category);
  const width = spineWidth(book);
  const seed = hash(book.id + book.title);
  const height = HEIGHTS[seed % HEIGHTS.length];
  const lean = LEANS[(seed >> 3) % LEANS.length];

  return (
    <div className="relative flex h-full items-end justify-center">
      {/* The book's own contact shadow, so it sits on the board rather than
          floating a pixel above it. It stays put when the book is pulled out. */}
      <span
        aria-hidden
        className="absolute bottom-0 left-1/2 h-2 w-[120%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-[3px]"
      />

      {/*
        The button carries the lean and the lift, so the whole thing is
        reachable by keyboard — focus opens the entry exactly as hover does.

        `rotate` is set through a custom property rather than inline, because
        an inline transform cannot be overridden by the hover class. Written
        this way the book straightens as it is drawn out, which is what the
        hand would do.
      */}
      <button
        type="button"
        aria-label={`${book.title} by ${book.author}`}
        onMouseEnter={onOpen}
        onFocus={onOpen}
        style={{
          width,
          height,
          background: `linear-gradient(100deg, ${binding.from}, ${binding.to})`,
          ["--lean" as string]: `${lean}deg`,
        }}
        className="
          relative origin-bottom rounded-t-[3px] rounded-b-[2px]
          [rotate:var(--lean)]
          shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05),0_10px_18px_-8px_rgba(0,0,0,0.9)]
          transition-[translate,rotate] duration-300 ease-out
          hover:-translate-y-8 hover:[rotate:0deg]
          focus-visible:-translate-y-8 focus-visible:[rotate:0deg]
          focus-visible:outline-none
          motion-reduce:transition-none motion-reduce:hover:translate-y-0
        "
      >
        {/* Head and tail bands — the foil stamping across the binding. */}
        <span aria-hidden style={{ background: binding.foil }} className="absolute inset-x-1.5 top-6 h-px opacity-70" />
        <span aria-hidden style={{ background: binding.foil }} className="absolute inset-x-1.5 top-[1.9rem] h-px opacity-40" />
        <span aria-hidden style={{ background: binding.foil }} className="absolute inset-x-1.5 bottom-14 h-px opacity-40" />
        <span aria-hidden style={{ background: binding.foil }} className="absolute inset-x-1.5 bottom-[3.9rem] h-px opacity-70" />

        {/* The shoulders where the boards meet the pages. */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] rounded-l-[2px] bg-black/45" />
        <span aria-hidden className="absolute inset-y-0 right-0 w-[3px] rounded-r-[2px] bg-white/[0.06]" />

        {/*
          The title wraps into a second column rather than running on.

          `whitespace-nowrap` held it to one line, and a long title then ran
          straight past the foil band and printed over the year. In vertical
          writing mode a wrap starts a second line beside the first, which is
          what a real spine does with a long title anyway.
        */}
        <span className="absolute inset-x-0 top-12 bottom-[4.4rem] flex items-center justify-center overflow-hidden px-1">
          <span
            style={{ color: binding.foil }}
            className={cn(
              "[writing-mode:vertical-rl] max-h-full text-center font-display leading-[1.35] tracking-[0.02em]",
              book.title.length > 30 ? "text-[0.62rem]" : "text-[0.72rem]",
            )}
          >
            {book.title}
          </span>
        </span>

        <span
          style={{ color: binding.foil }}
          className="absolute inset-x-0 bottom-5 block text-center text-[0.5rem] uppercase tracking-[0.1em] opacity-75"
        >
          {book.year}
        </span>
      </button>
    </div>
  );
}

/** The entry itself. Rendered beside the shelf, never over it. */
function Entry({ book }: { book: Book }) {
  return (
    <div className="rounded-xl border border-[var(--gold)]/35 bg-[var(--bg-deep)]/95 p-5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.95)]">
      <span className="text-[0.55rem] uppercase tracking-[0.2em] text-[var(--gold)]/90">
        {book.category}
      </span>
      <h3 className="mt-2 font-display text-[1.05rem] leading-snug text-ink-strong">
        {book.title}
      </h3>
      <span aria-hidden className="mt-3 block h-px w-7 bg-[var(--gold)]/60" />
      <p className="mt-3 text-[0.62rem] uppercase tracking-[0.16em] text-muted">
        {book.author}
      </p>
      <p className="mt-3.5 text-[0.78rem] leading-6 text-muted">{book.description}</p>
      <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.58rem] uppercase tracking-[0.16em] text-muted/80">
        <span>{book.edition}</span>
        <span aria-hidden className="h-2.5 w-px bg-[var(--gold)]/35" />
        <span className="tabular-nums">{book.year}</span>
      </p>
      {book.pdfUrl && (
        <a
          href={book.pdfUrl}
          download
          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--gold)]/55 px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-[#07101f]"
        >
          <Download size={14} strokeWidth={1.8} aria-hidden />
          Download PDF
        </a>
      )}
    </div>
  );
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

export function LibraryBooks({ books: all }: { books: Book[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  /**
   * Which book is open, tracked here rather than left to `:hover`.
   *
   * A CSS-only panel has to live inside the book it belongs to, and from there
   * it can only ever open on top of the shelf. Holding the id one level up lets
   * the entry be rendered in its own column, where it covers nothing — and it
   * comes out of the same state whether the book was hovered or tabbed to.
   */
  const [openId, setOpenId] = useState<string | null>(null);

  const openBook = (id: string) => {
    setOpenId(id);
  };

  const books = useMemo(
    () => (filter === "All" ? all : all.filter((b) => b.category === filter)),
    [filter, all],
  );

  const shelves = useMemo(() => chunk(books, PER_SHELF), [books]);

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
              onClick={() => {
                setFilter(name);
                setOpenId(null);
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

      <div className="mt-10 sm:mt-12">
        {shelves.map((shelf, shelfIndex) => {
          // Alternating, so the stack reads as a leaning rack rather than as a
          // set of parallel rules. The last shelf sits level: a part-filled
          // shelf on a slope looks like the books are about to slide off.
          // Alternating all the way down, part-filled shelf included.
          const tilt = shelfIndex % 2 === 0 ? -TILT : TILT;

          const open = shelf.find((b) => b.id === openId) ?? null;

          return (
            <Reveal
              key={shelfIndex}
              as="div"
              delay={0.12 + shelfIndex * 0.08}
              className={shelfIndex > 0 ? "mt-12 sm:mt-14" : undefined}
            >
              {/*
                Shelf on the left, entry column on the right.

                The column is reserved whether or not anything is open, so the
                shelf never shifts sideways when a book is pointed at — and the
                tilt stays on the shelf alone, which keeps the entry level
                without having to be rotated back.
              */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
                <div style={{ rotate: `${tilt}deg` }} className="origin-center lg:shrink-0">
                  {/*
                    `w-fit` is what keeps the board the width of the books.

                    The timber is a background on this list, so the list's
                    width is the board's length — left to stretch, it ran the
                    full column and read as a rule under the page rather than
                    as a shelf the books are standing on.
                  */}
                  <ul
                    className="mx-auto flex w-fit max-w-full flex-wrap justify-center px-3 lg:mx-0"
                    style={{ backgroundImage: `repeating-linear-gradient(to bottom, ${TIMBER})` }}
                  >
                    {shelf.map((book) => (
                      <li
                        key={book.id}
                        style={{ height: ROW, paddingBottom: BOARD + REST }}
                        className="flex items-end px-[3px]"
                      >
                        <Spine
                          book={book}
                          onOpen={() => openBook(book.id)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={cn(
                    "min-w-0 flex-1 transition-opacity duration-200 lg:max-w-[19rem]",
                    open ? "opacity-100" : "pointer-events-none opacity-0",
                    // Nothing to show and nothing to reserve on a narrow
                    // screen, where the entry sits under the shelf instead.
                    open ? "block" : "hidden lg:block",
                  )}
                >
                  {open ? (
                    <Entry book={open} />
                  ) : (
                    // A placeholder of roughly the right size, so opening an
                    // entry does not push the next shelf down the page.
                    <div aria-hidden className="h-[15rem]" />
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal
        as="p"
        delay={0.15}
        className="mt-10 text-[0.7rem] uppercase tracking-[0.16em] text-muted sm:mt-12 sm:text-[0.75rem]"
      >
        {books.length} {books.length === 1 ? "title" : "titles"}
        {filter === "All" ? " in the collection" : ` under ${filter.toLowerCase()}`}
      </Reveal>
    </section>
  );
}
