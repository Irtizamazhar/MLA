import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdmin } from "@/lib/admin-auth";
import { ENTITIES, ENTITY_SLUGS } from "@/lib/admin-entities";
import { signOut } from "@/app/admin/auth-actions";

/**
 * Everything inside this group is behind the session check. The sign-in page
 * sits outside it, which is why the group exists at all — a single layout would
 * have to redirect away from the page a signed-out visitor is trying to reach.
 */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[86rem] flex-col lg:flex-row">
      {/*
        The rail holds its position while the page moves.

        `self-start` is the load-bearing class here: a flex child stretches to
        the row's height by default, and `position: sticky` has nothing to stick
        against once an element is already as tall as its container. Without it
        the sidebar scrolls away with the content and the other classes look
        like they did nothing.

        `h-screen` plus `overflow-y-auto` keeps a long entity list usable — the
        rail scrolls inside itself rather than pushing past the viewport.
      */}
      <aside className="border-b border-line lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:self-start lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="px-5 py-6">
          <Link href="/admin" className="font-display text-sm uppercase tracking-[0.22em]">
            <span className="gold-text">MLA</span>{" "}
            <span className="text-muted">Admin</span>
          </Link>
        </div>

        <nav className="flex flex-wrap gap-1 px-3 pb-4 lg:flex-col lg:gap-0.5">
          <Link
            href="/admin"
            className="rounded-lg px-3 py-2 text-[0.8rem] text-muted transition-colors hover:bg-[var(--bg-elev)] hover:text-ink-strong"
          >
            Overview
          </Link>
          <Link
            href="/admin/site"
            className="rounded-lg px-3 py-2 text-[0.8rem] text-muted transition-colors hover:bg-[var(--bg-elev)] hover:text-ink-strong"
          >
            Site settings
          </Link>

          {ENTITY_SLUGS.map((slug) => (
            <Link
              key={slug}
              href={`/admin/${slug}`}
              className="rounded-lg px-3 py-2 text-[0.8rem] text-muted transition-colors hover:bg-[var(--bg-elev)] hover:text-ink-strong"
            >
              {ENTITIES[slug].label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        {/*
          Who is signed in, and the way out, sit at the top right of the working
          area rather than at the foot of the rail — where the eye already goes
          for account controls, and it leaves the rail as one uninterrupted list
          of destinations.
        */}
        <header className="flex items-center justify-end gap-4 border-b border-line px-5 py-3 sm:px-8">
          <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">{admin.name}</p>

          {/*
            A physical button rather than a flat one.

            The depth is a second shadow sitting directly beneath the face — no
            blur, no offset sideways — which reads as the side of a key rather
            than as a glow. Pressing moves the face down by exactly the height
            of that shadow and shrinks the shadow to nothing, so the travel
            looks like the key bottoming out instead of the whole control
            sliding. A third, blurred shadow grounds it against the panel.

            Deliberately CSS and not a WebGL control: the rest of the site
            carries real 3D where it earns the download, and a sign-out button
            does not.
          */}
          <form action={signOut}>
            <button
              type="submit"
              className="
                relative inline-flex items-center rounded-lg
                bg-gradient-to-b from-[#EBCD86] via-[#C8A44D] to-[#A8842F]
                px-4 py-2
                text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#1B1408]
                shadow-[0_4px_0_0_#6B5320,0_7px_12px_rgba(0,0,0,0.45)]
                transition-[transform,box-shadow,filter] duration-100 ease-out
                hover:brightness-110
                active:translate-y-[4px]
                active:shadow-[0_0_0_0_#6B5320,0_2px_5px_rgba(0,0,0,0.4)]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]
                motion-reduce:transition-none motion-reduce:active:translate-y-0
              "
            >
              Sign out
            </button>
          </form>
        </header>

        {/*
          `admin-headings` is the hook for the gold rule under every heading in
          the panel — the rule itself lives in globals.css.

          Applied once here rather than as a class on each heading because the
          headings are spread across a dozen page files, and the entity pages
          generate theirs from a config, so there is no single component to
          edit. One wrapper covers every page this layout renders, including any
          added later.
        */}
        <div className="admin-headings flex-1 px-5 py-8 sm:px-8">{children}</div>
      </main>
    </div>
  );
}
