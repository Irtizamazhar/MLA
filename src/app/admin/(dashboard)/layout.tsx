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
      <aside className="border-b border-line lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r">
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

        <div className="mt-auto border-t border-line px-5 py-4">
          <p className="text-[0.7rem] text-ink-strong">{admin.name}</p>
          <p className="mt-0.5 text-[0.65rem] text-muted">{admin.email}</p>
          <form action={signOut}>
            <button
              type="submit"
              className="mt-3 text-[0.7rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-[var(--gold)]"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8">{children}</main>
    </div>
  );
}
