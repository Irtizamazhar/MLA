import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { PortfolioExpertise } from "@/components/sections/PortfolioExpertise";
import { PortfolioHero } from "@/components/sections/PortfolioHero";
import { PortfolioPractice } from "@/components/sections/PortfolioPractice";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/content";
import {
  PORTFOLIO_PRACTICE,
  PORTFOLIO_PROFILE,
  PORTFOLIO_EXPERIENCE,
} from "@/lib/portfolio";

export const metadata = {
  title: `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.title}`,
  description: PORTFOLIO_PROFILE.summary,
};

/**
 * schema.org Person markup, so search engines read the page as a practitioner
 * profile rather than as another page of firm copy.
 */
function profileJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_PROFILE.name,
    jobTitle: PORTFOLIO_PROFILE.title,
    description: PORTFOLIO_PROFILE.intro[0],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    sameAs: [SITE.linkedin],
    worksFor: { "@type": "LegalService", name: SITE.name },
    knowsAbout: [...PORTFOLIO_PRACTICE],
    hasOccupation: {
      "@type": "Occupation",
      name: PORTFOLIO_EXPERIENCE.position,
      occupationLocation: { "@type": "City", name: "Islamabad" },
    },
  };

  // Escaping `<` keeps a stray closing tag in the copy from breaking out of the script.
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: profileJsonLd() }}
      />

      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <PortfolioHero />
        <PortfolioPractice />
        <PortfolioExpertise />
        <FinalCTA />
      </main>

      <SiteFooter />
    </>
  );
}


