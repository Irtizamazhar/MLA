/**
 * The practice's people.
 *
 * Only the founder is published today; the rest are added from the admin panel,
 * which is why every consumer reads the length of this array rather than
 * assuming three cards. The shape mirrors the `TeamMember` model in
 * `prisma/schema.prisma`, so swapping the array for a query changes nothing else.
 */

export type TeamMember = {
  id: string;
  name: string;
  position: string;
  /** One line, shown on the compact preview card. */
  practice: string;
  /** Two-letter monogram, used when no portrait is supplied. */
  monogram: string;
  /** Portrait in /public. Absent members fall back to the monogram plate. */
  image?: string;
  /** Long-form biography, one string per paragraph. */
  bio: string[];
  credentials: string[];
  /** Set when the member has a full profile page of their own. */
  profileHref?: string;
};

export const TEAM_INTRO = {
  eyebrow: "The Chambers",
  title: "The counsel behind the practice",
  accent: ["counsel"],
  description:
    "MLA Advocates is a small practice by design. Every matter is handled by counsel who has read the file, not passed down a chain â€” and the people responsible for that work are named here.",
} as const;

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "founder",
    name: "Mohsin Ali Abbasi",
    position: "Founder",
    practice: "Constitutional, Civil & Criminal",
    monogram: "MA",
    image: "/personal-image.jpg",
    bio: [
      "Mohsin Ali Abbasi founded MLA Advocates and leads its practice as an Advocate High Court in Islamabad. His work spans constitutional petitions, civil and criminal litigation, family and service matters, and commercial disputes, argued before the High Courts, District and Sessions Courts, and specialised tribunals.",
      "Alongside private practice, he is entrusted with panel advocacy for government and institutional bodies â€” work that calls for consistency in preparation and a settled standing in institutional litigation.",
    ],
    credentials: [
      "Advocate High Court, Islamabad",
      "Panel Advocate â€” National Highway Authority",
      "Panel Advocate â€” Pakistan Housing Authority",
      "Panel Advocate â€” Candidate Testing Services",
    ],
    profileHref: "/portfolio",
  },
];

