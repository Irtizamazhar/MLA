import { redirect } from "next/navigation";

import { getAdmin } from "@/lib/admin-auth";
import { SignInForm } from "./SignInForm";

export default async function AdminLoginPage() {
  // Already signed in: send them on rather than showing a form they do not need.
  if (await getAdmin()) redirect("/admin");

  return (
    <div className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-[22rem]">
        <div className="mb-8">
          <p className="font-display text-sm uppercase tracking-[0.22em]">
            <span className="gold-text">MLA</span> <span className="text-muted">Admin</span>
          </p>
          <div className="mt-3 h-px w-10 bg-[var(--gold)]/50" />
        </div>

        <h1 className="font-display text-2xl leading-tight text-ink-strong">Sign in</h1>
        <p className="mt-2 text-[0.85rem] leading-6 text-muted">
          This panel edits what the public site says.
        </p>

        <SignInForm />
      </div>
    </div>
  );
}
