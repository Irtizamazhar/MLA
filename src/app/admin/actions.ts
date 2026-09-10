"use server";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { getAdmin, logActivity } from "@/lib/admin-auth";
import {
  ENTITIES,
  coerce,
  delegateFor,
  describeRow,
  findRow,
  isEntitySlug,
  type EntitySlug,
} from "@/lib/admin-entities";

/**
 * Which public routes show each entity.
 *
 * Dropping a cache tag frees the data, but a route rendered earlier is still
 * held whole, so the paths are refreshed too. Only the affected ones: saving a
 * book should not rebuild the team page.
 */
const AFFECTED_PATHS: Record<EntitySlug, string[]> = {
  books: ["/library"],
  "library-collections": ["/library"],
  team: ["/team", "/"],
  gallery: ["/gallery"],
  "practice-areas": ["/", "/about"],
  values: ["/", "/about"],
  statistics: ["/"],
  "faq-groups": ["/faq"],
  "faq-items": ["/faq"],
  // Navigation is in the header and footer of every page.
  nav: [],
};

function refresh(slug: EntitySlug) {
  for (const tag of ENTITIES[slug].tags) updateTag(tag);

  if (slug === "nav") {
    revalidatePath("/", "layout");
    return;
  }
  for (const path of AFFECTED_PATHS[slug]) revalidatePath(path);
}

async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

async function saveBookPdf(file: FormDataEntryValue, bookId: string): Promise<string> {
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Please choose a PDF file.");
  }
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("The book file must be a PDF.");
  }
  if (file.size > 25 * 1024 * 1024) {
    throw new Error("The book PDF must be 25 MB or smaller.");
  }

  const folder = path.join(process.cwd(), "public", "resources", "books");
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, `${bookId}.pdf`), Buffer.from(await file.arrayBuffer()));
  return `/resources/books/${bookId}.pdf`;
}

export async function saveEntity(
  slug: string,
  id: string | null,
  form: FormData,
): Promise<void> {
  const admin = await requireAdmin();
  if (!isEntitySlug(slug)) throw new Error(`Unknown section: ${slug}`);

  const config = ENTITIES[slug];
  const data = coerce(config.fields, form);
  const delegate = delegateFor(slug);
  const bookId = id ?? crypto.randomUUID();

  if (slug === "books") {
    const pdf = form.get("pdfUrl");
    if (pdf instanceof File && pdf.size > 0) {
      data.pdfUrl = await saveBookPdf(pdf, bookId);
    } else {
      delete data.pdfUrl;
    }
  }

  if (id) {
    await delegate.update({ where: { id }, data });
  } else {
    await delegate.create({ data: { ...data, id: bookId } });
  }

  const title = typeof data[config.titleField] === "string" ? data[config.titleField] : id;
  await logActivity(
    admin.id,
    id ? "updated" : "created",
    config.singular,
    `${id ? "Updated" : "Created"} ${String(title)}`,
  );

  refresh(slug);
  redirect(`/admin/${slug}`);
}

export async function deleteEntity(slug: string, id: string): Promise<void> {
  const admin = await requireAdmin();
  if (!isEntitySlug(slug)) throw new Error(`Unknown section: ${slug}`);

  // Read before deleting: afterwards there is nothing left to name in the log.
  const row = await findRow(slug, id);
  const summary = row ? describeRow(slug, row) : id;

  await delegateFor(slug).delete({ where: { id } });
  await logActivity(admin.id, "deleted", ENTITIES[slug].singular, `Deleted ${summary}`);

  refresh(slug);
  redirect(`/admin/${slug}`);
}

export async function deleteEntities(slug: string, form: FormData): Promise<void> {
  const admin = await requireAdmin();
  if (!isEntitySlug(slug)) throw new Error(`Unknown section: ${slug}`);

  const ids = [...new Set(form.getAll("selectedIds").filter((value): value is string => typeof value === "string"))];
  if (ids.length === 0) throw new Error("Select at least one item to delete.");

  const delegate = delegateFor(slug);
  await Promise.all(ids.map((id) => delegate.delete({ where: { id } })));
  await logActivity(
    admin.id,
    "deleted",
    ENTITIES[slug].label,
    `Deleted ${ids.length} ${ENTITIES[slug].label.toLowerCase()}`,
  );

  refresh(slug);
  redirect(`/admin/${slug}`);
}
