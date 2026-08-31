import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TeamHero } from "@/components/sections/TeamHero";
import { TeamRoster } from "@/components/sections/TeamRoster";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/content";
import { TEAM_INTRO, TEAM_MEMBERS } from "@/lib/team";

export const metadata = {
  title: `Our People — ${SITE.name}`,
  description: TEAM_INTRO.description,
};

/**
 * schema.org markup for the practice and the counsel it employs, so the page is
 * read as a firm's roster rather than as another page of copy.
 */
function teamJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: SITE.name,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    employee: TEAM_MEMBERS.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.position,
      description: member.bio[0],
    })),
  };

  // Escaping `<` keeps a stray closing tag in the copy from breaking out of the script.
  return JSON.stringify(data).replace(/</g, "\u003c");
}

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: teamJsonLd() }}
      />

      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <TeamHero />
        <TeamRoster />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}


