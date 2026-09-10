import Link from "next/link";
import { notFound } from "next/navigation";

import { SelectableEntityList } from "@/components/admin/SelectableEntityList";
import { ENTITIES, isEntitySlug, listRows } from "@/lib/admin-entities";

function display(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

export default async function EntityListPage({
  params,
}: {
  params: Promise<{ entity: string }>;
}) {
  const { entity } = await params;
  if (!isEntitySlug(entity)) notFound();

  const config = ENTITIES[entity];
  const rows = await listRows(entity);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl leading-tight text-ink-strong sm:text-3xl">
            {config.label}
          </h1>
          <p className="mt-2 text-[0.8rem] text-muted">
            {rows.length} {rows.length === 1 ? "entry" : "entries"}
          </p>
        </div>

        <Link
          href={`/admin/${entity}/new`}
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--gold)] px-5 text-xs font-medium uppercase tracking-[0.18em] text-black"
        >
          Add {config.singular.toLowerCase()}
        </Link>
      </div>

      {config.note && (
        <p className="mt-5 rounded-lg border border-line bg-[var(--bg-elev)] px-4 py-3 text-[0.8rem] leading-6 text-muted">
          {config.note}
        </p>
      )}

      {rows.length === 0 ? (
        <p className="mt-8 text-[0.85rem] text-muted">
          Nothing here yet. Add the first one to see it on the site.
        </p>
      ) : entity === "books" ? (
        <SelectableEntityList
          rows={rows.map((row) => ({
            id: row.id,
            title: display(row[config.titleField]),
            meta: config.metaFields?.map((field) => display(row[field])).join(" · ") ?? "",
          }))}
        />
      ) : (
        <ul className="mt-7 divide-y divide-[var(--line)] border-y border-line">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={`/admin/${entity}/${row.id}`}
                className="flex items-center gap-4 py-3.5 transition-colors hover:text-[var(--gold)]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.9rem] text-ink-strong">
                    {display(row[config.titleField])}
                  </span>
                  {config.metaFields && (
                    <span className="mt-1 block truncate text-[0.72rem] text-muted">
                      {config.metaFields.map((field) => display(row[field])).join(" · ")}
                    </span>
                  )}
                </span>
                <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  Edit
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
