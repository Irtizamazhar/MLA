import { unstable_cache, unstable_noStore } from "next/cache";

import { db } from "@/lib/db";
import type { NavItem, PracticeArea, Stat, Value } from "@/lib/content";
import type { Book, BookCategory } from "@/lib/library";
import type { GalleryCategory, GalleryItem, GalleryShape } from "@/lib/gallery";
import type { TeamMember } from "@/lib/team";
import type { FaqGroup } from "@/lib/faq";

/**
 * Every read the public pages make, cached and tagged.
 *
 * Pages stay as fast as the static build was, because a tagged cache entry is
 * served until something invalidates it. The admin calls `revalidate()` after a
 * write, which drops only the tags it touched, so saving a book does not
 * rebuild the team page.
 *
 * Each reader returns the shape the components already expect — the same types
 * the old TypeScript modules exported — so nothing downstream has to change to
 * read from the database instead of a file.
 */

export const TAGS = {
  site: "cms:site",
  nav: "cms:nav",
  practiceAreas: "cms:practice-areas",
  values: "cms:values",
  statistics: "cms:statistics",
  libraryCollections: "cms:library-collections",
  books: "cms:books",
  team: "cms:team",
  gallery: "cms:gallery",
  faq: "cms:faq",
} as const;

export type CmsTag = (typeof TAGS)[keyof typeof TAGS];

export type SiteSettings = {
  name: string;
  wordmark: { lead: string; trail: string };
  tagline: string;
  description: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinName: string;
};

export type LibraryCollection = {
  id: string;
  indexLabel: string;
  title: string;
  text: string;
  icon: string;
};

/** Wraps a reader so each one is cached under its own key and tag. */
function cached<T>(key: string, tag: string, read: () => Promise<T>) {
  return unstable_cache(read, [key], { tags: [tag] });
}

export const getSiteSettings = cached<SiteSettings | null>(
  "site-settings",
  TAGS.site,
  async () => {
    const row = await db.siteSetting.findUnique({ where: { id: 1 } });
    if (!row) return null;

    return {
      name: row.name,
      wordmark: { lead: row.wordmarkLead, trail: row.wordmarkTrail },
      tagline: row.tagline,
      description: row.description,
      email: row.email,
      phone: row.phone,
      linkedin: row.linkedin,
      linkedinName: row.linkedinName,
    };
  },
);

export const getNavItems = cached<NavItem[]>("nav-items", TAGS.nav, async () => {
  const rows = await db.navItem.findMany({
    where: { placement: "nav" },
    orderBy: { sort: "asc" },
  });
  return rows.map((row) => ({ label: row.label, href: row.href, ready: row.isReady }));
});

export const getFooterLinks = cached<NavItem[]>("footer-links", TAGS.nav, async () => {
  const rows = await db.navItem.findMany({
    where: { placement: "footer" },
    orderBy: { sort: "asc" },
  });
  return rows.map((row) => ({ label: row.label, href: row.href, ready: row.isReady }));
});

export const getPracticeAreas = cached<PracticeArea[]>(
  "practice-areas",
  TAGS.practiceAreas,
  async () => {
    const rows = await db.practiceArea.findMany({
      where: { isVisible: true },
      orderBy: { sort: "asc" },
    });
    return rows.map((row) => ({
      id: row.slug,
      title: row.title,
      description: row.description,
      icon: row.icon as PracticeArea["icon"],
    }));
  },
);

export const getValues = cached<Value[]>("values", TAGS.values, async () => {
  const rows = await db.value.findMany({ orderBy: { sort: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    index: row.indexLabel,
    title: row.title,
    description: row.description,
  }));
});

export const getStatistics = cached<Stat[]>("statistics", TAGS.statistics, async () => {
  const rows = await db.statistic.findMany({
    where: { scope: "home" },
    orderBy: { sort: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    value: row.value,
    suffix: row.suffix,
    label: row.label,
  }));
});

export const getLibraryCollections = cached<LibraryCollection[]>(
  "library-collections",
  TAGS.libraryCollections,
  async () => {
    const rows = await db.libraryCollection.findMany({ orderBy: { sort: "asc" } });
    return rows.map((row) => ({
      id: row.id,
      indexLabel: row.indexLabel,
      title: row.title,
      text: row.text,
      icon: row.icon,
    }));
  },
);

export async function getBooks(): Promise<Book[]> {
  unstable_noStore();
  const rows = await db.book.findMany({ orderBy: { sort: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    author: row.author,
    category: row.category as BookCategory,
    year: row.year,
    edition: row.edition,
    description: row.description,
    pdfUrl: row.pdfUrl ?? undefined,
  }));
}

export const getTeamMembers = cached<TeamMember[]>("team-members", TAGS.team, async () => {
  const rows = await db.teamMember.findMany({ orderBy: { sort: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    position: row.position,
    practice: row.practice,
    monogram: row.monogram,
    image: row.image ?? undefined,
    // Stored as one field each so the admin can edit them in a textarea.
    bio: splitLines(row.bio),
    credentials: splitLines(row.credentials),
    profileHref: row.profileHref ?? undefined,
  }));
});

export const getGalleryItems = cached<GalleryItem[]>("gallery-items", TAGS.gallery, async () => {
  const rows = await db.galleryItem.findMany({ orderBy: { sort: "asc" } });
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    caption: row.caption,
    category: row.category as GalleryCategory,
    date: row.date,
    shape: row.shape as GalleryShape,
    image: validPublicImage(row.image),
  }));
});

export const getFaqGroups = cached<FaqGroup[]>("faq-groups", TAGS.faq, async () => {
  const rows = await db.faqGroup.findMany({
    orderBy: { sort: "asc" },
    include: {
      items: { where: { isPublished: true }, orderBy: { sort: "asc" } },
    },
  });

  return rows.map((row) => ({
    id: row.slug,
    title: row.title,
    items: row.items.map((item) => ({
      id: item.id,
      question: item.question,
      answer: item.answer,
    })),
  }));
});

/** Blank lines are dropped so a stray newline in the editor cannot add an empty paragraph. */
function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function validPublicImage(value: string | null): string | undefined {
  if (!value) return undefined;
  const image = value.trim();
  return image.startsWith("/") && !image.startsWith("//") ? image : undefined;
}
