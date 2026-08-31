"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { getAdmin, logActivity } from "@/lib/admin-auth";
import { TAGS } from "@/lib/cms";
import { db } from "@/lib/db";

const FIELDS = [
  "name",
  "wordmarkLead",
  "wordmarkTrail",
  "tagline",
  "description",
  "email",
  "phone",
  "linkedin",
  "linkedinName",
] as const;

export async function saveSiteSettings(form: FormData): Promise<void> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  const data: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = String(form.get(field) ?? "").trim();
    if (!value) throw new Error(`${field} is required.`);
    data[field] = value;
  }

  await db.siteSetting.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...(data as Record<(typeof FIELDS)[number], string>) },
  });

  await logActivity(admin.id, "updated", "Site settings", "Updated site settings");

  updateTag(TAGS.site);
  // The name, email and phone sit in the footer of every page.
  revalidatePath("/", "layout");

  redirect("/admin/site");
}
