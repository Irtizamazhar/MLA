import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TeamHero } from "@/components/sections/TeamHero";
import { TeamRoster } from "@/components/sections/TeamRoster";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/content";
import { getTeamMembers } from "@/lib/cms";
import { TEAM_INTRO, type TeamMember } from "@/lib/team";

export const metadata = {
  title: `Our People — ${SITE.name}`,
  description: TEAM_INTRO.description,
};

/**
 * schema.org markup for the practice and the counsel it employs, so the page is
 * read as a firm's roster rather than as another page of copy.
 */
function teamJsonLd(members: TeamMember[]) {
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
    employee: members.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.position,
      description: member.bio[0],
    })),
  };

  // Escaping `<` keeps a stray closing tag in the copy from breaking out of the script.
  return JSON.stringify(data).replace(/</g, "\u003c");
}

export default async function TeamPage() {
  const members = await getTeamMembers();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: teamJsonLd(members) }}
      />

      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <TeamHero published={members.length} />
        <TeamRoster members={members} />
        <FinalCTA />
      </main>

      <SiteFooter />
    </>
  );
}


