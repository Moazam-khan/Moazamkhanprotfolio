import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";
import {
  SiteDocument,
  metadata as siteMetadata,
} from "@/components/SiteDocument";
export { viewport } from "@/components/SiteDocument";

// The site has one root layout per language and no shared root, so unmatched
// URLs render here (enabled by experimental.globalNotFound). It reuses the full
// site shell so visitors keep the navigation, footer and WhatsApp button.
export const metadata: Metadata = {
  ...siteMetadata,
  title: "Page not found — Moazam Khan",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en">
      <NotFoundContent />
    </SiteDocument>
  );
}
