"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Split out of the landing page so that page can be a server component and read
 * its copy from the database — a client component cannot render one.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 80);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!shown) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-[var(--gold)] bg-[var(--bg-elev)] text-[var(--ink-strong)] shadow-[var(--shadow-soft)] transition-transform duration-300 hover:scale-105"
    >
      <ArrowUp size={18} />
    </button>
  );
}
