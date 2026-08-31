import { db } from "@/lib/db";
import { saveSiteSettings } from "./actions";

const INPUT =
  "mt-2 w-full rounded-lg border border-line bg-[var(--bg-elev)] px-3 py-2.5 text-[0.9rem] text-ink-strong outline-none focus:border-[var(--gold)]/60";

const FIELDS: { name: string; label: string; type?: "textarea"; help?: string }[] = [
  { name: "name", label: "Firm name" },
  { name: "wordmarkLead", label: "Wordmark — lead", help: "The gold half, e.g. MLA." },
  { name: "wordmarkTrail", label: "Wordmark — trail", help: "The muted half, e.g. Advocates." },
  { name: "tagline", label: "Tagline" },
  { name: "description", label: "Description", type: "textarea", help: "Used as the site's meta description." },
  { name: "email", label: "Email", help: "Published on the site and in structured data." },
  { name: "phone", label: "Phone" },
  { name: "linkedin", label: "LinkedIn URL" },
  { name: "linkedinName", label: "LinkedIn display name" },
];

export default async function SiteSettingsPage() {
  const settings = await db.siteSetting.findUnique({ where: { id: 1 } });
  const values = settings as unknown as Record<string, string> | null;

  return (
    <>
      <h1 className="font-display text-2xl leading-tight text-ink-strong sm:text-3xl">
        Site settings
      </h1>
      <p className="mt-2 max-w-2xl text-[0.85rem] leading-6 text-muted">
        These appear across every page — in the header, the footer, and the structured data search
        engines read.
      </p>

      <form action={saveSiteSettings} className="mt-8 max-w-2xl space-y-5">
        {FIELDS.map((field) => (
          <label key={field.name} className="block">
            <span className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              {field.label}
            </span>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                rows={3}
                defaultValue={values?.[field.name] ?? ""}
                className={INPUT}
              />
            ) : (
              <input
                name={field.name}
                type="text"
                defaultValue={values?.[field.name] ?? ""}
                className={INPUT}
              />
            )}
            {field.help && (
              <span className="mt-1.5 block text-[0.72rem] text-muted">{field.help}</span>
            )}
          </label>
        ))}

        <button
          type="submit"
          className="mt-3 inline-flex min-h-11 items-center rounded-full bg-[var(--gold)] px-6 text-xs font-medium uppercase tracking-[0.18em] text-black"
        >
          Save
        </button>
      </form>
    </>
  );
}
