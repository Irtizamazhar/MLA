/**
 * The library's book collection.
 *
 * Every entry below is placeholder data, written to exercise the layout at a
 * realistic length — titles, authors and years are invented and are meant to be
 * replaced wholesale from the admin panel. The shape mirrors the `Book` model in
 * `prisma/schema.prisma`, so swapping this array for a query is a change to the
 * data source and nothing else.
 */

export type BookCategory =
  | "Constitutional"
  | "Civil"
  | "Criminal"
  | "Family"
  | "Corporate"
  | "Procedure";

export type Book = {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  year: number;
  /** Printed on the cover plate; keep it to a few words. */
  edition: string;
  description: string;
  pdfUrl?: string;
};

/**
 * Category order for the filter rail. Declared rather than derived so a new
 * book cannot reorder the rail by accident.
 */
export const BOOK_CATEGORIES: readonly BookCategory[] = [
  "Constitutional",
  "Civil",
  "Criminal",
  "Family",
  "Corporate",
  "Procedure",
];

export const LIBRARY_BOOKS: Book[] = [
  {
    id: "constitutional-commentary",
    title: "The Constitution: An Annotated Commentary",
    author: "S. R. Qureshi",
    category: "Constitutional",
    year: 2023,
    edition: "Fourth Edition",
    description:
      "Article-by-article commentary with the leading judgments noted against each provision, and a chapter on the writ jurisdiction as it is exercised in practice.",
  },
  {
    id: "fundamental-rights",
    title: "Fundamental Rights and the Writ Jurisdiction",
    author: "A. Nadeem",
    category: "Constitutional",
    year: 2021,
    edition: "Second Edition",
    description:
      "How petitions under Article 199 are framed, pleaded, and argued, with attention to maintainability objections and the limits of the remedy.",
  },
  {
    id: "administrative-law",
    title: "Principles of Administrative Law",
    author: "H. Farooq",
    category: "Constitutional",
    year: 2020,
    edition: "Revised",
    description:
      "Judicial review of administrative action: jurisdictional error, natural justice, proportionality, and the treatment of statutory discretion.",
  },
  {
    id: "civil-procedure",
    title: "The Code of Civil Procedure in Practice",
    author: "M. Iqbal",
    category: "Civil",
    year: 2024,
    edition: "Fifth Edition",
    description:
      "A working guide to pleadings, interlocutory applications, framing of issues, and execution, arranged in the order a suit actually moves.",
  },
  {
    id: "contract-law",
    title: "The Law of Contract",
    author: "R. Shafiq",
    category: "Civil",
    year: 2022,
    edition: "Third Edition",
    description:
      "Formation, consideration, breach, and remedies, with a long treatment of specific performance and the discretion that governs it.",
  },
  {
    id: "property-transfer",
    title: "Transfer of Property and Title",
    author: "K. Mahmood",
    category: "Civil",
    year: 2019,
    edition: "Second Edition",
    description:
      "Sale, mortgage, lease, and gift under the Transfer of Property Act, with chapters on registration, mutation, and defective title.",
  },
  {
    id: "criminal-procedure",
    title: "Criminal Procedure and Trial Practice",
    author: "T. Aslam",
    category: "Criminal",
    year: 2023,
    edition: "Fourth Edition",
    description:
      "From registration of an FIR through investigation, bail, framing of charge, and trial, with the applications that arise at each stage.",
  },
  {
    id: "evidence",
    title: "The Law of Evidence",
    author: "N. Baig",
    category: "Criminal",
    year: 2021,
    edition: "Third Edition",
    description:
      "Relevance, admissibility, burden of proof, and the treatment of confessions, dying declarations, and expert testimony.",
  },
  {
    id: "bail-jurisprudence",
    title: "Bail: Principles and Precedent",
    author: "F. Yousaf",
    category: "Criminal",
    year: 2022,
    edition: "First Edition",
    description:
      "The settled grounds for grant and refusal of bail, further inquiry, and the considerations that apply to non-bailable offences.",
  },
  {
    id: "family-law",
    title: "Family Law and the Family Courts",
    author: "Z. Sultana",
    category: "Family",
    year: 2024,
    edition: "Third Edition",
    description:
      "Dissolution, dower, maintenance, custody, and guardianship, with the procedure of the Family Courts set out alongside the substantive law.",
  },
  {
    id: "succession",
    title: "Succession, Inheritance and Wills",
    author: "U. Kamal",
    category: "Family",
    year: 2020,
    edition: "Second Edition",
    description:
      "Distribution of estates, letters of administration, succession certificates, and the disputes that most often follow them.",
  },
  {
    id: "company-law",
    title: "Company Law and Corporate Governance",
    author: "D. Rehman",
    category: "Corporate",
    year: 2023,
    edition: "Fourth Edition",
    description:
      "Incorporation, directors' duties, shareholder remedies, and the regulatory filings a company is expected to keep current.",
  },
  {
    id: "banking-law",
    title: "Banking and Financial Recovery",
    author: "S. Anwar",
    category: "Corporate",
    year: 2021,
    edition: "Second Edition",
    description:
      "Recovery suits, securities and charges, and the special procedure of the Banking Courts, with the defences commonly raised.",
  },
  {
    id: "arbitration",
    title: "Arbitration and Alternative Dispute Resolution",
    author: "L. Haider",
    category: "Corporate",
    year: 2022,
    edition: "First Edition",
    description:
      "Drafting an arbitration clause, appointment of arbitrators, conduct of proceedings, and enforcement or setting aside of an award.",
  },
  {
    id: "legal-drafting",
    title: "Legal Drafting and Conveyancing",
    author: "P. Javed",
    category: "Procedure",
    year: 2024,
    edition: "Fifth Edition",
    description:
      "Precedents for petitions, plaints, replies, notices, agreements, and deeds, each annotated with the clauses that carry the weight.",
  },
  {
    id: "appeals-revisions",
    title: "Appeals, Revisions and References",
    author: "G. Mustafa",
    category: "Procedure",
    year: 2019,
    edition: "Second Edition",
    description:
      "Limitation, grounds, and the scope of interference at each appellate tier, with guidance on framing grounds that survive scrutiny.",
  },
];
