import { getFooterLinks, getSiteSettings } from "@/lib/cms";
import { SITE } from "@/lib/content";
import { Footer } from "./Footer";

/** Server half of the footer. See SiteHeader for why the split exists. */
export async function SiteFooter() {
  const [links, settings] = await Promise.all([getFooterLinks(), getSiteSettings()]);

  return <Footer links={links} site={settings ?? SITE} />;
}
