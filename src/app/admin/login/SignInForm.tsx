"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { signIn, type SignInState } from "@/app/admin/auth-actions";

function Submit() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-6 min-h-11 w-full rounded-full bg-[var(--gold)] px-5 text-xs font-medium uppercase tracking-[0.18em] text-black transition-opacity disabled:opacity-60"
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function SignInForm() {
  const [state, action] = useActionState<SignInState, FormData>(signIn, {});

  return (
    <form action={action} className="mt-7">
      <label className="block">
        <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="username"
          required
          className="mt-2 min-h-11 w-full rounded-lg border border-line bg-[var(--bg-elev)] px-3 text-[0.9rem] text-ink-strong outline-none focus:border-[var(--gold)]/60"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 min-h-11 w-full rounded-lg border border-line bg-[var(--bg-elev)] px-3 text-[0.9rem] text-ink-strong outline-none focus:border-[var(--gold)]/60"
        />
      </label>

      {state.error && (
        <p role="alert" className="mt-4 text-[0.8rem] leading-6 text-red-400">
          {state.error}
        </p>
      )}

      <Submit />
    </form>
  );
}
