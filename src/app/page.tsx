import { getPracticeAreas, getSiteSettings, getStatistics, getValues } from "@/lib/cms";
import { SITE } from "@/lib/content";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Preloader } from "@/components/layout/Preloader";
import { Hero } from "@/components/sections/Hero";
import { IntroSection } from "@/components/sections/IntroSection";
import { PracticeAreas } from "@/components/sections/PracticeAreas";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { BackToTop } from "@/components/ui/BackToTop";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

/**
 * Landing page only. Every section below is self-contained, so the Team and
 * Gallery routes can be added later without touching this composition.
 */
export default async function HomePage() {
  const [areas, stats, values, settings] = await Promise.all([
    getPracticeAreas(),
    getStatistics(),
    getValues(),
    getSiteSettings(),
  ]);

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative">
        <Hero site={settings ?? SITE} stats={stats} />
        <IntroSection />
        <PracticeAreas areas={areas} />
        <WhyChooseUs values={values} />
      </main>

      <BackToTop />

      <SiteFooter />
    </>
  );
}

