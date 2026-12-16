import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/components/layout/RootDocument";
import { hero, site } from "@/content/site";
import { azFontClassName } from "@/lib/fonts";
import { sharedRootMetadata, sharedViewport } from "@/lib/rootMetadata";
import "../globals.css";

/**
 * AZ root layout (`(az)` route qrupu): ana səhifə, kurs səhifələri, /ai-plan, bələdçi, müəllimlər.
 * Rus səhifələri `src/app/ru/layout.tsx`-in öz root layout-udur (`<html lang="ru">`).
 */

export const metadata: Metadata = {
  ...sharedRootMetadata,
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: hero.image,
        // hero-banner.jpg-nin real ölçüsü (2304×1536, 3:2).
        // Sosial platformalar özü kəsir — yanlış ölçü verilsə kadr pozulur.
        width: 2304,
        height: 1536,
        alt: hero.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [hero.image],
  },
};

export const viewport: Viewport = sharedViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootDocument lang={site.locale} className={azFontClassName}>
      {children}
    </RootDocument>
  );
}
