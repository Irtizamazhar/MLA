import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { GalleryHero } from "@/components/sections/GalleryHero";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/content";
import { GALLERY_INTRO } from "@/lib/gallery";

export const metadata = {
  title: `Gallery â€” ${SITE.name}`,
  description: GALLERY_INTRO.description,
};

export default function GalleryPage() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <GalleryHero />
        <GalleryGrid />
      </main>

      <Footer />
    </>
  );
}


