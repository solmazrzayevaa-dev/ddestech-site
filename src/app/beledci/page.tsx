import type { Metadata } from "next";
import { GuidesIndexPage } from "@/components/guides/GuidesIndexPage";
import { guidesPage, hero, site } from "@/content/site";
import { guidesPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: guidesPage.metaTitle,
  description: guidesPage.metaDescription,
  alternates: { canonical: guidesPath },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: guidesPath,
    siteName: site.name,
    title: guidesPage.metaTitle,
    description: guidesPage.metaDescription,
    images: [{ url: hero.image, width: 2304, height: 1536, alt: hero.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: guidesPage.metaTitle,
    description: guidesPage.metaDescription,
    images: [hero.image],
  },
};

export default function Page() {
  return <GuidesIndexPage />;
}
