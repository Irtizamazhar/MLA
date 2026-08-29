/**
 * Mohsin Ali Abbasi's professional portfolio.
 *
 * Kept apart from `content.ts` because this is one advocate's record rather
 * than firm-wide copy, and the portfolio page is the only consumer.
 */

export const PORTFOLIO_PROFILE = {
  name: "Mohsin Ali Abbasi",
  title: "Advocate High Court",
  role: "Legal Practitioner",
  location: "Islamabad, Pakistan",
  experience: "Nearly 15 Years of Professional Legal Practice",
  years: 15,
  monogram: "MA",
  /** Meta description: kept short enough to survive SERP truncation. */
  summary:
    "Professional portfolio of Mohsin Ali Abbasi, Advocate High Court in Islamabad, with nearly 15 years of practice across constitutional, civil, criminal, family, and commercial matters.",
  intro: [
    "Mohsin Ali Abbasi is an experienced Advocate High Court with nearly 15 years of professional legal practice in Islamabad. Over the course of his legal career, he has developed extensive experience in handling a diverse range of legal matters before various courts, tribunals, and other legal forums.",
    "With a commitment to justice, professional integrity, and effective legal representation, he provides dedicated legal services to individuals, organizations, and other clients requiring professional legal assistance.",
  ],
} as const;

export const PORTFOLIO_EXPERIENCE = {
  position: "Advocate High Court",
  place: "Islamabad, Pakistan",
  span: "Professional Legal Practice: Nearly 15 Years",
  body: [
    "Mohsin Ali Abbasi has been actively engaged in legal practice in Islamabad for almost fifteen years. His professional experience includes legal research, drafting, litigation, representation before courts and legal forums, and providing legal advice to clients.",
    "Throughout his practice, he has remained committed to protecting the legal and constitutional rights of his clients and pursuing their cases with professionalism, diligence, and integrity.",
  ],
} as const;

/** Areas of legal practice, as listed in the portfolio. */
export const PORTFOLIO_PRACTICE: readonly string[] = [
  "Constitutional Law",
  "Civil Litigation",
  "Criminal Law",
  "Family Law",
  "Service and Employment Matters",
  "Administrative Law",
  "Corporate and Commercial Matters",
  "Property and Real Estate Matters",
  "Banking and Financial Matters",
  "Legal Notices and Opinions",
  "Constitutional Petitions",
  "Writ Petitions",
  "Appeals and Revisions",
  "Legal Drafting and Documentation",
  "Representation before Courts, Tribunals, and Government Authorities",
];

/** Forums before which matters are argued. */
export const PORTFOLIO_FORUMS: readonly string[] = [
  "High Courts",
  "District Courts",
  "Civil Courts",
  "Criminal Courts",
  "Family Courts",
  "Special Courts and Tribunals",
  "Federal and Government Authorities",
  "Other Competent Legal Forums",
];

export type ExpertiseIcon =
  | "litigation"
  | "constitutional"
  | "research"
  | "drafting"
  | "advisory";

export type Expertise = {
  id: string;
  title: string;
  description: string;
  icon: ExpertiseIcon;
};

export const PORTFOLIO_EXPERTISE: Expertise[] = [
  {
    id: "litigation",
    title: "Litigation & Advocacy",
    description:
      "Representing clients and effectively presenting legal arguments before competent courts and forums.",
    icon: "litigation",
  },
  {
    id: "constitutional",
    title: "Constitutional & Public Law Matters",
    description:
      "Handling matters involving constitutional rights, administrative decisions, public authorities, and legal remedies.",
    icon: "constitutional",
  },
  {
    id: "research",
    title: "Legal Research & Analysis",
    description:
      "Conducting detailed legal research and developing effective legal strategies based on applicable laws and judicial precedents.",
    icon: "research",
  },
  {
    id: "drafting",
    title: "Legal Drafting",
    description:
      "Drafting petitions, appeals, complaints, applications, legal notices, agreements, replies, representations, and other legal documents.",
    icon: "drafting",
  },
  {
    id: "advisory",
    title: "Client Advisory Services",
    description:
      "Providing professional legal advice and practical solutions based on the individual circumstances and legal requirements of clients.",
    icon: "advisory",
  },
];

export const PORTFOLIO_VALUES: readonly string[] = [
  "Integrity and Professional Ethics",
  "Commitment to Justice",
  "Confidentiality",
  "Client-Focused Legal Representation",
  "Thorough Legal Research",
  "Strategic Case Preparation",
  "Professional Advocacy",
  "Timely and Effective Legal Assistance",
];

export const PORTFOLIO_OBJECTIVE = {
  lead: "To provide competent, ethical, and effective legal representation while upholding the rule of law and protecting the legal and constitutional rights of clients.",
  body: "With nearly fifteen years of professional legal practice in Islamabad, Mohsin Ali Abbasi continues to provide dedicated legal services based on knowledge, experience, integrity, and a strong commitment to justice.",
} as const;
