"use client";

import { useState } from "react";

import { deleteEntity } from "@/app/admin/actions";

/**
 * Two steps rather than a browser confirm(): the first click reveals the real
 * one, so a delete cannot happen on a single stray click, and the warning names
 * what is about to go.
 */
export function DeleteButton({
  entity,
  id,
  label,
}: {
  entity: string;
  id: string;
  label: string;
}) {
  const [armed, setArmed] = useState(false);

  if (!armed) {
    return (
      <button
        type="button"
        onClick={() => setArmed(true)}
        className="text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-red-400"
      >
        Delete this {label}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <p className="text-[0.8rem] text-ink-strong">
        Delete this {label}? It comes off the site immediately.
      </p>
      <form action={deleteEntity.bind(null, entity, id)}>
        <button
          type="submit"
          className="inline-flex min-h-10 items-center rounded-full border border-red-400/60 px-4 text-[0.7rem] uppercase tracking-[0.16em] text-red-400 transition-colors hover:bg-red-400 hover:text-black"
        >
          Delete
        </button>
      </form>
      <button
        type="button"
        onClick={() => setArmed(false)}
        className="text-[0.72rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink-strong"
      >
        Keep it
      </button>
    </div>
  );
}
