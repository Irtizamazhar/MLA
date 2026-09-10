import Link from "next/link";
import { FileText } from "lucide-react";

import { getBooks, getLibraryCollections } from "@/lib/cms";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LibraryBooks } from "@/components/sections/LibraryBooks";
import { LibraryCollections } from "@/components/sections/LibraryCollections";
import { LibraryHero } from "@/components/sections/LibraryHero";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { OrbitalRings } from "@/components/ui/OrbitalRings";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const dynamic = "force-dynamic";

export default async function LibraryPage() {
  const [books, collections] = await Promise.all([getBooks(), getLibraryCollections()]);

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <LibraryHero bookCount={books.length} />
        <LibraryCollections collections={collections} />
        <LibraryBooks books={books} />

        <section className="shell !mx-auto mt-20 w-full max-w-[76rem] sm:mt-24 md:mt-32">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--gold)]/25 bg-[var(--bg-deep)] px-5 py-9 sm:rounded-[2rem] sm:px-8 sm:py-11 md:px-10 md:py-12">
            <div aria-hidden className="absolute -right-20 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[var(--gold)]/10 blur-[90px]" />

            {/* CSS 3D rather than a second WebGL context on one page. */}
            <div className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 opacity-35 md:block">
              <OrbitalRings size={360} />
            </div>

            <div className="relative grid gap-7 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--gold)]/45 bg-[var(--halo)] text-[var(--gold)] sm:h-14 sm:w-14">
                <FileText size={23} strokeWidth={1.3} aria-hidden />
              </div>
              <div>
                <p className="eyebrow text-[var(--gold)]">A growing shelf</p>
                <h2 className="mt-3 font-display text-3xl leading-tight text-ink-strong sm:text-4xl">
                  More titles are added as they are selected.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  The collection grows as new editions are read and shelved. For advice on a
                  specific matter in the meantime, our team is available to help.
                </p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--gold)]/55 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--gold)] transition-colors duration-300 hover:bg-[var(--gold)] hover:text-[#07101f] sm:px-6 sm:tracking-[0.22em] motion-reduce:transition-none"
                >
                  Speak with our team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}



