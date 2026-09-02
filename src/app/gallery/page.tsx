import { getGalleryItems } from "@/lib/cms";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { GalleryHero } from "@/components/sections/GalleryHero";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SITE } from "@/lib/content";
import { GALLERY_INTRO } from "@/lib/gallery";

export const metadata = {
  title: `Gallery — ${SITE.name}`,
  description: GALLERY_INTRO.description,
};

export default async function GalleryPage() {
  const plates = await getGalleryItems();

  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <SiteHeader />

      <main id="main" className="relative overflow-hidden pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pt-24">
        <GalleryHero plateCount={plates.length} />
        <GalleryGrid plates={plates} />
      </main>

      <SiteFooter />
    </>
  );
}


