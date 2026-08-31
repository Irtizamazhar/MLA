/**
 * Single source of truth for landing-page copy and navigation.
 *
 * Anything marked `ready: false` renders as a link that is visibly present but
 * flagged, so the nav does not silently 404 before those routes exist.
 */

export type NavItem = {
  label: string;
  href: string;
  ready: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", ready: true },
  { label: "Team", href: "/team", ready: true },
  { label: "Portfolio", href: "/portfolio", ready: true },
  { label: "Library", href: "/library", ready: true },
  { label: "Gallery", href: "/gallery", ready: true },
  { label: "FAQ", href: "/faq", ready: true },
  { label: "Contact", href: "/contact", ready: true },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Team", href: "/team", ready: true },
  { label: "Services", href: "#expertise", ready: true },
  { label: "Library", href: "/library", ready: true },
  { label: "Portfolio", href: "/portfolio", ready: true },
  { label: "Contact", href: "/contact", ready: true },
];

export type PracticeArea = {
  id: string;
  title: string;
  description: string;
  /** Key into the icon registry in `components/ui/PracticeIcon.tsx`. */
  icon:
    | "corporate"
    | "litigation"
    | "criminal"
    | "family"
    | "property"
    | "advisory";
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "corporate",
    title: "Corporate Law",
    description:
      "Formation, governance, contracts, and commercial transactions structured to withstand scrutiny.",
    icon: "corporate",
  },
  {
    id: "litigation",
    title: "Civil Litigation",
    description:
      "Rigorous advocacy before every forum, from first pleading through final appeal.",
    icon: "litigation",
  },
  {
    id: "criminal",
    title: "Criminal Law",
    description:
      "Measured, confidential defence built on evidence, procedure, and constitutional rights.",
    icon: "criminal",
  },
  {
    id: "family",
    title: "Family Law",
    description:
      "Sensitive counsel through matrimonial, custody, and succession matters.",
    icon: "family",
  },
  {
    id: "property",
    title: "Property Law",
    description:
      "Title diligence, transfers, tenancy, and land disputes handled with precision.",
    icon: "property",
  },
  {
    id: "advisory",
    title: "Legal Consultancy",
    description:
      "Ongoing advisory retainers that keep decisions compliant and commercially sound.",
    icon: "advisory",
  },
];

export type Value = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export const VALUES: Value[] = [
  {
    id: "experience",
    index: "01",
    title: "Experience",
    description:
      "Professional legal knowledge and strategic thinking, refined across a decade of contested matters.",
  },
  {
    id: "integrity",
    index: "02",
    title: "Integrity",
    description:
      "Transparent and ethical legal representation. Candid advice, even when it is not the easy answer.",
  },
  {
    id: "commitment",
    index: "03",
    title: "Commitment",
    description:
      "Focused on achieving the best possible outcome, with a partner accountable for every file.",
  },
  {
    id: "excellence",
    index: "04",
    title: "Excellence",
    description:
      "Professional service built around every client's needs, standards, and commercial reality.",
  },
];

export type Stat = {
  id: string;
  value: number;
  suffix: string;
  label: string;
};

export const STATS: Stat[] = [
  { id: "years", value: 10, suffix: "+", label: "Years of Experience" },
  { id: "clients", value: 500, suffix: "+", label: "Clients Served" },
  { id: "cases", value: 300, suffix: "+", label: "Cases Handled" },
  { id: "satisfaction", value: 95, suffix: "%", label: "Client Satisfaction" },
];

export const SITE = {
  name: "MLA Advocates",
  wordmark: { lead: "MLA", trail: "Advocates" },
  tagline: "Justice. Integrity. Excellence.",
  description:
    "Providing trusted legal expertise, strategic representation, and professional guidance with integrity and excellence.",
  email: "oopsy32@gmail.com",
  phone: "+923343400292",
  linkedin: "https://www.linkedin.com/in/mohsin-ali-abbasi-05017b211/",
  linkedinName: "Mohsin (Abbasi) Ali",
} as const;
