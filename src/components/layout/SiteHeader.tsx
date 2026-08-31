import { getNavItems, getSiteSettings } from "@/lib/cms";
import { SITE } from "@/lib/content";
import { Navbar } from "./Navbar";

/**
 * Server half of the header.
 *
 * The navbar is a client component and every page renders it, so rather than
 * thread the nav links through nine pages, the read happens here and the pages
 * import this instead.
 */
export async function SiteHeader() {
  const [items, settings] = await Promise.all([getNavItems(), getSiteSettings()]);

  // A missing settings row means the seed has not run. Falling back to the
  // bundled constant keeps the site up rather than taking every page down.
  return <Navbar items={items} siteName={settings?.name ?? SITE.name} />;
}
