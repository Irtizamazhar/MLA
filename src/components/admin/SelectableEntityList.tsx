"use client";

import Link from "next/link";
import { useState } from "react";

import { deleteEntities } from "@/app/admin/actions";

type ListRow = {
  id: string;
  title: string;
  meta: string;
};

export function SelectableEntityList({ rows }: { rows: ListRow[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [armed, setArmed] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const allSelected = selected.length === rows.length;

  function toggle(id: string) {
    setArmed(false);
    setSelected((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  function toggleAll() {
    setArmed(false);
    if (selectionMode) {
      setSelectionMode(false);
      setSelected([]);
    } else {
      setSelectionMode(true);
      setSelected([]);
    }
  }

  function selectAllBooks(checked: boolean) {
    setArmed(false);
    setSelected(checked ? rows.map((row) => row.id) : []);
  }

  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
        <div className="ml-auto flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.16em] text-muted">
          {selectionMode && (
            <input
              type="checkbox"
              aria-label="Select all books"
              checked={allSelected}
              onChange={(event) => selectAllBooks(event.target.checked)}
              className="h-4 w-4 rounded-full accent-[var(--gold)]"
            />
          )}
          <button type="button" onClick={toggleAll} className="hover:text-ink-strong">
            Select all
          </button>
        </div>

        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[0.72rem] text-muted">{selected.length} selected</span>
            {!armed ? (
              <button
                type="button"
                onClick={() => setArmed(true)}
                className="text-[0.72rem] uppercase tracking-[0.16em] text-red-400 transition-colors hover:text-red-300"
              >
                Delete ({selected.length})
              </button>
            ) : (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5">
                <div className="w-full max-w-md rounded-xl border border-red-400/70 bg-[#210d0d] p-6 shadow-2xl">
                  <p className="text-sm font-medium text-red-200">
                    Delete {selected.length} {selected.length === 1 ? "book" : "books"}?
                  </p>
                  <p className="mt-2 text-xs leading-5 text-red-200/70">
                    This action cannot be undone.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <form action={deleteEntities.bind(null, "books")}>
                      {selected.map((id) => (
                        <input key={id} type="hidden" name="selectedIds" value={id} />
                      ))}
                      <button
                        type="submit"
                        className="inline-flex min-h-10 items-center rounded-full bg-red-500 px-4 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white hover:bg-red-400"
                      >
                        Confirm
                      </button>
                    </form>
                    <button
                      type="button"
                      onClick={() => setArmed(false)}
                      className="text-[0.72rem] uppercase tracking-[0.16em] text-[var(--gold)] hover:text-[#EBCD86]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <ul className="divide-y divide-[var(--line)] border-b border-line">
        {rows.map((row) => {
          const checked = selected.includes(row.id);
          return (
            <li key={row.id} className="flex items-center gap-4 py-3.5">
              <Link
                href={`/admin/books/${row.id}`}
                className="min-w-0 flex-1 transition-colors hover:text-[var(--gold)]"
              >
                <span className="block truncate text-[0.9rem] text-ink-strong">{row.title}</span>
                <span className="mt-1 block truncate text-[0.72rem] text-muted">{row.meta}</span>
              </Link>
              <Link
                href={`/admin/books/${row.id}`}
                className="shrink-0 text-[0.7rem] uppercase tracking-[0.14em] text-muted hover:text-[var(--gold)]"
              >
                Edit
              </Link>
              {selectionMode && (
                <input
                  type="checkbox"
                  aria-label={`Select ${row.title}`}
                  checked={checked}
                  onChange={() => toggle(row.id)}
                  className="h-4 w-4 shrink-0 rounded-full accent-[var(--gold)]"
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
