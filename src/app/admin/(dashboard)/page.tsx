import Link from "next/link";

import { db } from "@/lib/db";
import { ENTITIES, ENTITY_SLUGS, countRows } from "@/lib/admin-entities";

export default async function AdminOverviewPage() {
  const counts = await Promise.all(
    ENTITY_SLUGS.map(async (slug) => ({ slug, count: await countRows(slug) })),
  );

  const recent = await db.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 8,
    include: { user: true },
  });

  return (
    <>
      <h1 className="font-display text-2xl leading-tight text-ink-strong sm:text-3xl">Overview</h1>
      <p className="mt-2 max-w-2xl text-[0.85rem] leading-6 text-muted">
        Everything here is what the public site reads. A save takes effect on the affected pages
        straight away.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {counts.map(({ slug, count }) => (
          <Link
            key={slug}
            href={`/admin/${slug}`}
            className="rounded-xl border border-line bg-[var(--bg-elev)] p-4 transition-colors hover:border-[var(--gold)]/45"
          >
            <span className="gold-text font-display text-2xl tabular-nums">{count}</span>
            <span className="mt-1.5 block text-[0.7rem] uppercase tracking-[0.14em] text-muted">
              {ENTITIES[slug].label}
            </span>
          </Link>
        ))}
      </div>

      <h2 className="mt-12 font-display text-lg text-ink-strong">Recent changes</h2>

      {recent.length === 0 ? (
        <p className="mt-3 text-[0.85rem] text-muted">Nothing has been edited yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--line)] border-y border-line">
          {recent.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3">
              <span className="text-[0.85rem] text-ink-strong">{entry.summary}</span>
              <span className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                {entry.entity}
              </span>
              <span className="ml-auto text-[0.7rem] text-muted">
                {entry.user?.name ?? "Unknown"} · {entry.createdAt.toLocaleString("en-GB")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
