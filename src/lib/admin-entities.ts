import "server-only";

import { db } from "@/lib/db";
import { TAGS, type CmsTag } from "@/lib/cms";

/**
 * What the admin can manage, described once.
 *
 * Ten entities with bespoke list pages and forms would be ten near-identical
 * files drifting apart. Instead each one declares its fields here, and one
 * generic list and one generic form render all of them — so adding a column
 * later is a line in this file, not a new page.
 */

export type FieldType = "text" | "textarea" | "number" | "boolean" | "select" | "file";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  /** Fixed choices for a select. */
  options?: readonly string[];
  /** Choices pulled from another entity's rows at render time. */
  optionsFrom?: EntitySlug;
  help?: string;
};

export type EntitySlug =
  | "books"
  | "team"
  | "gallery"
  | "practice-areas"
  | "values"
  | "statistics"
  | "nav"
  | "library-collections"
  | "faq-groups"
  | "faq-items";

export type EntityConfig = {
  label: string;
  singular: string;
  /** Cache tags dropped after a write here. */
  tags: CmsTag[];
  /** Field rendered as the row's heading in the list. */
  titleField: string;
  /** Rendered under the heading, joined with a dot. */
  metaFields?: string[];
  fields: Field[];
  note?: string;
};

const SORT_FIELD: Field = {
  name: "sort",
  label: "Order",
  type: "number",
  required: true,
  help: "Lower numbers come first on the page.",
};

export const ENTITIES: Record<EntitySlug, EntityConfig> = {
  books: {
    label: "Books",
    singular: "Book",
    tags: [TAGS.books],
    titleField: "title",
    metaFields: ["author", "category", "year"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "author", label: "Author", type: "text", required: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        required: true,
        options: ["Constitutional", "Civil", "Criminal", "Family", "Corporate", "Procedure"],
      },
      { name: "year", label: "Year", type: "number", required: true },
      { name: "edition", label: "Edition", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      {
        name: "pdfUrl",
        label: "Book PDF",
        type: "file",
        help: "Choose this book's PDF file. PDF upload will be connected in the next step.",
      },
      SORT_FIELD,
    ],
  },

  team: {
    label: "Team",
    singular: "Counsel",
    tags: [TAGS.team],
    titleField: "name",
    metaFields: ["position", "practice"],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "position", label: "Position", type: "text", required: true },
      { name: "practice", label: "Practice", type: "text", required: true },
      {
        name: "monogram",
        label: "Monogram",
        type: "text",
        required: true,
        help: "Two letters, shown when no photograph is set.",
      },
      {
        name: "image",
        label: "Photograph",
        type: "text",
        help: "Path under /public, e.g. /personal-image.jpg. Leave empty to use the monogram.",
      },
      {
        name: "bio",
        label: "Biography",
        type: "textarea",
        required: true,
        help: "One paragraph per line.",
      },
      {
        name: "credentials",
        label: "Standing",
        type: "textarea",
        required: true,
        help: "One credential per line.",
      },
      { name: "profileHref", label: "Profile link", type: "text", help: "e.g. /portfolio" },
      SORT_FIELD,
    ],
  },

  gallery: {
    label: "Gallery",
    singular: "Plate",
    tags: [TAGS.gallery],
    titleField: "title",
    metaFields: ["category", "date", "shape"],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "caption", label: "Caption", type: "textarea", required: true },
      {
        name: "category",
        label: "Set",
        type: "select",
        required: true,
        options: ["Chambers", "Courts", "Institutional", "Engagements"],
      },
      { name: "date", label: "Date", type: "text", required: true, help: "Shown as written." },
      {
        name: "shape",
        label: "Shape",
        type: "select",
        required: true,
        options: ["tall", "wide", "square"],
      },
      {
        name: "image",
        label: "Photograph",
        type: "text",
        help: "Path under /public. Leave empty for the typeset plate.",
      },
      SORT_FIELD,
    ],
  },

  "practice-areas": {
    label: "Practice areas",
    singular: "Practice area",
    tags: [TAGS.practiceAreas],
    titleField: "title",
    metaFields: ["slug", "icon"],
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, help: "Must be unique." },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      {
        name: "icon",
        label: "Icon",
        type: "select",
        required: true,
        options: ["corporate", "litigation", "criminal", "family", "property", "advisory"],
      },
      { name: "isVisible", label: "Visible", type: "boolean" },
      SORT_FIELD,
    ],
  },

  values: {
    label: "Values",
    singular: "Value",
    tags: [TAGS.values],
    titleField: "title",
    metaFields: ["indexLabel"],
    fields: [
      { name: "indexLabel", label: "Number", type: "text", required: true, help: "e.g. 01" },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", required: true },
      SORT_FIELD,
    ],
  },

  statistics: {
    label: "Statistics",
    singular: "Statistic",
    tags: [TAGS.statistics],
    titleField: "label",
    metaFields: ["scope", "value", "suffix"],
    fields: [
      {
        name: "scope",
        label: "Shown on",
        type: "select",
        required: true,
        options: ["home", "about"],
      },
      { name: "value", label: "Figure", type: "number", required: true },
      { name: "suffix", label: "Suffix", type: "text", help: "e.g. + or %" },
      { name: "label", label: "Label", type: "text", required: true },
      SORT_FIELD,
    ],
  },

  nav: {
    label: "Navigation",
    singular: "Link",
    tags: [TAGS.nav],
    titleField: "label",
    metaFields: ["href", "placement"],
    note: "Turning a link off leaves it visible but flagged, rather than removing it.",
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "href", label: "Href", type: "text", required: true },
      {
        name: "placement",
        label: "Placement",
        type: "select",
        required: true,
        options: ["nav", "footer"],
      },
      { name: "isReady", label: "Live", type: "boolean" },
      SORT_FIELD,
    ],
  },

  "library-collections": {
    label: "Library collections",
    singular: "Collection card",
    tags: [TAGS.libraryCollections],
    titleField: "title",
    metaFields: ["indexLabel", "icon"],
    fields: [
      { name: "indexLabel", label: "Number", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "text", label: "Text", type: "textarea", required: true },
      {
        name: "icon",
        label: "Icon",
        type: "select",
        required: true,
        options: ["BookOpen", "Scale", "Landmark"],
      },
      SORT_FIELD,
    ],
  },

  "faq-groups": {
    label: "FAQ groups",
    singular: "FAQ group",
    tags: [TAGS.faq],
    titleField: "title",
    metaFields: ["slug"],
    note: "Deleting a group deletes the questions inside it.",
    fields: [
      { name: "slug", label: "Slug", type: "text", required: true, help: "Must be unique." },
      { name: "title", label: "Title", type: "text", required: true },
      SORT_FIELD,
    ],
  },

  "faq-items": {
    label: "FAQ questions",
    singular: "Question",
    tags: [TAGS.faq],
    titleField: "question",
    metaFields: ["isPublished"],
    fields: [
      {
        name: "groupId",
        label: "Group",
        type: "select",
        required: true,
        optionsFrom: "faq-groups",
      },
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
      { name: "isPublished", label: "Published", type: "boolean" },
      SORT_FIELD,
    ],
  },
};

export const ENTITY_SLUGS = Object.keys(ENTITIES) as EntitySlug[];

export function isEntitySlug(value: string): value is EntitySlug {
  return value in ENTITIES;
}

/**
 * The narrow slice of a Prisma delegate the generic pages use. The delegates
 * differ by model, so they are reached through this shape rather than a union
 * that would need narrowing at every call site.
 */
export type Row = Record<string, unknown> & { id: string };

type Delegate = {
  findMany(args?: { orderBy?: { sort: "asc" } }): Promise<Row[]>;
  findUnique(args: { where: { id: string } }): Promise<Row | null>;
  create(args: { data: Record<string, unknown> }): Promise<Row>;
  update(args: { where: { id: string }; data: Record<string, unknown> }): Promise<Row>;
  delete(args: { where: { id: string } }): Promise<Row>;
  count(): Promise<number>;
};

const DELEGATES: Record<EntitySlug, Delegate> = {
  books: db.book as unknown as Delegate,
  team: db.teamMember as unknown as Delegate,
  gallery: db.galleryItem as unknown as Delegate,
  "practice-areas": db.practiceArea as unknown as Delegate,
  values: db.value as unknown as Delegate,
  statistics: db.statistic as unknown as Delegate,
  nav: db.navItem as unknown as Delegate,
  "library-collections": db.libraryCollection as unknown as Delegate,
  "faq-groups": db.faqGroup as unknown as Delegate,
  "faq-items": db.faqItem as unknown as Delegate,
};

export function delegateFor(slug: EntitySlug): Delegate {
  return DELEGATES[slug];
}

export function listRows(slug: EntitySlug): Promise<Row[]> {
  return delegateFor(slug).findMany({ orderBy: { sort: "asc" } });
}

export function findRow(slug: EntitySlug, id: string): Promise<Row | null> {
  return delegateFor(slug).findUnique({ where: { id } });
}

export function countRows(slug: EntitySlug): Promise<number> {
  return delegateFor(slug).count();
}

/**
 * Turns submitted form values into the types the column expects. Everything
 * arrives as a string, so numbers and booleans have to be recovered here rather
 * than trusted, and blank optional fields become null instead of "".
 */
export function coerce(fields: Field[], form: FormData): Record<string, unknown> {
  const data: Record<string, unknown> = {};

  for (const field of fields) {
    const raw = form.get(field.name);

    if (field.type === "boolean") {
      data[field.name] = raw === "on" || raw === "true";
      continue;
    }

    const value = typeof raw === "string" ? raw.trim() : "";

    if (field.type === "number") {
      const parsed = Number(value);
      if (!Number.isFinite(parsed)) {
        throw new Error(`${field.label} must be a number.`);
      }
      data[field.name] = parsed;
      continue;
    }

    if (!value) {
      if (field.required) throw new Error(`${field.label} is required.`);
      data[field.name] = null;
      continue;
    }

    data[field.name] = value;
  }

  return data;
}

/** A short, human description of a row, used in the activity log. */
export function describeRow(slug: EntitySlug, row: Row): string {
  const title = row[ENTITIES[slug].titleField];
  return typeof title === "string" && title ? title : row.id;
}
