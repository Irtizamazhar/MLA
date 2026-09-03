"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { BookOpen } from "lucide-react";

import { useIsCompact, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useMounted } from "@/hooks/useMounted";
import { useWebGL } from "@/hooks/useWebGL";
import { cn } from "@/lib/utils";

const Scene = dynamic(
  () => import("./LibraryBookScene").then((m) => m.LibraryBookScene),
  { ssr: false, loading: () => null },
);

/**
 * Shown wherever the model cannot be: no WebGL, reduced motion, or a narrow
 * screen where a second canvas is not worth the battery. A gold plate with the
 * book glyph, so the column is never simply empty.
 */
function BookFallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div
        className="grid h-28 w-28 place-items-center rounded-2xl border border-[var(--gold)]/35 text-[var(--gold)]"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in oklab, var(--gold) 10%, var(--bg-elev)), var(--bg-deep) 70%)",
          boxShadow: "inset 0 1px 0 color-mix(in oklab, var(--gold-bright) 25%, transparent)",
        }}
      >
        <BookOpen size={38} strokeWidth={1.1} aria-hidden />
      </div>
    </div>
  );
}

/**
 * Host for the library's book model. The scene chunk is not requested until the
 * section is within a screen of the viewport, so the page's initial cost is
 * unchanged. Pointer entry pauses the turn, which lets a visitor stop the book
 * on a page they want to look at.
 */
export function LibraryBook({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const reduced = usePrefersReducedMotion();
  const compact = useIsCompact();
  const webgl = useWebGL();

  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const use3D = mounted && !reduced && !compact && webgl === true;

  return (
    <div
      ref={wrap}
      className={cn("relative", className)}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* A pool of light under the book, so it sits on the page rather than floating on it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--gold) 26%, transparent), transparent 70%)",
        }}
      />

      <div className="relative h-full w-full">
        {use3D && near ? <Scene paused={paused} /> : <BookFallback />}
      </div>
    </div>
  );
}

export default LibraryBook;
