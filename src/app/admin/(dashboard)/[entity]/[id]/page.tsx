import Link from "next/link";
import { notFound } from "next/navigation";

import { saveEntity } from "@/app/admin/actions";
import {
  ENTITIES,
  findRow,
  isEntitySlug,
  listRows,
  type Field,
  type Row,
} from "@/lib/admin-entities";
import { DeleteButton } from "@/components/admin/DeleteButton";

const INPUT =
  "mt-2 w-full rounded-lg border border-line bg-[var(--bg-elev)] px-3 py-2.5 text-[0.9rem] text-ink-strong outline-none focus:border-[var(--gold)]/60";

/** Options for a select that lists another entity's rows rather than fixed strings. */
async function resolveOptions(field: Field): Promise<{ value: string; label: string }[]> {
  if (field.options) {
    return field.options.map((option) => ({ value: option, label: option }));
  }
  if (!field.optionsFrom) return [];

  const rows = await listRows(field.optionsFrom);
  const titleField = ENTITIES[field.optionsFrom].titleField;
  return rows.map((row) => ({ value: row.id, label: String(row[titleField] ?? row.id) }));
}

function FieldControl({
  field,
  row,
  options,
  fallbackSort,
}: {
  field: Field;
  row: Row | null;
  options: { value: string; label: string }[];
  fallbackSort: number;
}) {
  const current = row?.[field.name];

  if (field.type === "boolean") {
    // A new row should start visible; only an existing row's stored value wins.
    const checked = row ? Boolean(current) : true;
    return (
      <label className="flex items-center gap-3 py-1">
        <input
          type="checkbox"
          name={field.name}
          defaultChecked={checked}
          className="h-4 w-4 accent-[var(--gold)]"
        />
        <span className="text-[0.85rem] text-ink-strong">{field.label}</span>
      </label>
    );
  }

  const value =
    field.name === "sort" && !row ? String(fallbackSort) : current == null ? "" : String(current);

  return (
    <label className="block">
      <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
        {field.label}
        {!field.required && <span className="ml-2 normal-case tracking-normal">optional</span>}
      </span>

      {field.type === "file" ? (
        <input name={field.name} type="file" accept="application/pdf,.pdf" className={INPUT} />
      ) : field.type === "textarea" ? (
        <textarea name={field.name} rows={5} defaultValue={value} className={INPUT} />
      ) : field.type === "select" ? (
        <select name={field.name} defaultValue={value} className={INPUT}>
          <option value="">Choose…</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={field.name}
          type={field.type === "number" ? "number" : "text"}
          defaultValue={value}
          className={INPUT}
        />
      )}

      {field.help && <span className="mt-1.5 block text-[0.72rem] text-muted">{field.help}</span>}
    </label>
  );
}

export default async function EntityFormPage({
  params,
}: {
  params: Promise<{ entity: string; id: string }>;
}) {
  const { entity, id } = await params;
  if (!isEntitySlug(entity)) notFound();

  const config = ENTITIES[entity];
  const isNew = id === "new";

  const row = isNew ? null : await findRow(entity, id);
  if (!isNew && !row) notFound();

  const existing = await listRows(entity);
  const controls = await Promise.all(
    config.fields.map(async (field) => ({ field, options: await resolveOptions(field) })),
  );

  const save = saveEntity.bind(null, entity, isNew ? null : id);

  return (
    <>
      <Link
        href={`/admin/${entity}`}
        className="text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-[var(--gold)]"
      >
        ← {config.label}
      </Link>

      <h1 className="mt-4 font-display text-2xl leading-tight text-ink-strong sm:text-3xl">
        {isNew ? `New ${config.singular.toLowerCase()}` : config.singular}
      </h1>

      <form action={save} className="mt-8 max-w-2xl space-y-5">
        {controls.map(({ field, options }) => (
          <FieldControl
            key={field.name}
            field={field}
            row={row}
            options={options}
            fallbackSort={existing.length}
          />
        ))}

        <div className="flex flex-wrap items-center gap-3 pt-3">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center rounded-full bg-[var(--gold)] px-6 text-xs font-medium uppercase tracking-[0.18em] text-black"
          >
            Save
          </button>
          <Link
            href={`/admin/${entity}`}
            className="inline-flex min-h-11 items-center px-2 text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink-strong"
          >
            Cancel
          </Link>
        </div>
      </form>

      {!isNew && (
        <div className="mt-12 border-t border-line pt-6">
          <DeleteButton entity={entity} id={id} label={config.singular.toLowerCase()} />
        </div>
      )}
    </>
  );
}
