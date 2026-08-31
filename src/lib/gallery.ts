/**
 * The gallery's plates.
 *
 * Every entry is placeholder data. No photographs have been supplied yet, so
 * each item renders as a typeset plate until `image` is filled in from the admin
 * panel â€” at which point the same card shows the photograph instead. The shape
 * mirrors the `GalleryItem` model in `prisma/schema.prisma`.
 */

export type GalleryCategory = "Chambers" | "Courts" | "Institutional" | "Engagements";

/** Controls how much of the grid a plate occupies, so the wall has rhythm. */
export type GalleryShape = "tall" | "wide" | "square";

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  /** Displayed as written; no date parsing is done on it. */
  date: string;
  shape: GalleryShape;
  /** Path in /public. Absent items fall back to the typeset plate. */
  image?: string;
};

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "Chambers",
  "Courts",
  "Institutional",
  "Engagements",
];

export const GALLERY_INTRO = {
  eyebrow: "The Record",
  title: "The practice, as it is worked",
  accent: ["worked"],
  description:
    "Chambers, courts, and the institutional work that sits alongside private practice. Plates are added as they are photographed and cleared for publication.",
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "chambers-reading",
    title: "The reading room",
    caption:
      "Where files are read end to end before an opinion is written. Most of the work on a matter happens here, long before it reaches a courtroom.",
    category: "Chambers",
    date: "2026",
    shape: "tall",
  },
  {
    id: "chambers-conference",
    title: "Client conference",
    caption:
      "A first conference sets the shape of everything that follows: the facts as the client knows them, the documents that exist, and the remedy actually worth pursuing.",
    category: "Chambers",
    date: "2026",
    shape: "wide",
  },
  {
    id: "chambers-drafting",
    title: "Drafting a petition",
    caption:
      "Grounds are drafted, cut, and drafted again. A petition that survives scrutiny is usually the shortest one that still says everything it must.",
    category: "Chambers",
    date: "2025",
    shape: "square",
  },
  {
    id: "courts-islamabad-high",
    title: "Islamabad High Court",
    caption:
      "Constitutional petitions and writ matters are argued here, alongside appeals arising from the courts below.",
    category: "Courts",
    date: "2025",
    shape: "tall",
  },
  {
    id: "courts-district",
    title: "District and Sessions Courts",
    caption:
      "Civil suits, criminal trials, and the interlocutory applications that fill the working week of a litigation practice.",
    category: "Courts",
    date: "2025",
    shape: "square",
  },
  {
    id: "courts-tribunal",
    title: "Service tribunal",
    caption:
      "Service and employment matters, where the record and the limitation point often decide the case before the merits are reached.",
    category: "Courts",
    date: "2024",
    shape: "wide",
  },
  {
    id: "courts-family",
    title: "Family Court",
    caption:
      "Dissolution, maintenance, custody, and guardianship â€” matters that call for pace and discretion in equal measure.",
    category: "Courts",
    date: "2024",
    shape: "square",
  },
  {
    id: "institutional-nha",
    title: "National Highway Authority",
    caption:
      "Panel advocacy on litigation involving the country's highway network, from land acquisition disputes to contractual claims.",
    category: "Institutional",
    date: "2025",
    shape: "wide",
  },
  {
    id: "institutional-pha",
    title: "Pakistan Housing Authority",
    caption:
      "Representation in matters connected to housing development, allotment, and administration.",
    category: "Institutional",
    date: "2025",
    shape: "square",
  },
  {
    id: "institutional-cts",
    title: "Candidate Testing Services",
    caption:
      "Panel advocacy on institutional legal matters, including challenges to selection and testing processes.",
    category: "Institutional",
    date: "2024",
    shape: "tall",
  },
  {
    id: "engagements-seminar",
    title: "Bar seminar",
    caption:
      "Sessions with the bar on procedure and recent judgments â€” the reading that keeps a practice current is rarely done alone.",
    category: "Engagements",
    date: "2025",
    shape: "square",
  },
  {
    id: "engagements-consultation",
    title: "Legal aid consultation",
    caption:
      "Advice offered without charge to those who would otherwise go unrepresented, arranged through the bar's legal aid roster.",
    category: "Engagements",
    date: "2024",
    shape: "wide",
  },
];

