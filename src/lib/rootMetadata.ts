import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/env";

/** İki root layout-un (AZ və RU) ortaq metadata hissəsi. */
export const sharedRootMetadata: Pick<
  Metadata,
  "metadataBase" | "robots" | "verification"
> = {
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
  },
  // Meta Business Settings → Brand safety → Domains → destechedu.co.
  // Statik <meta> teqi kimi <head>-də render olunur (JS ilə yox) — Meta yalnız belə tapır.
  verification: {
    other: {
      "facebook-domain-verification": "hyyigf52hblpmv5hycmwx48ibwtv4f",
    },
  },
};

export const sharedViewport: Viewport = {
  themeColor: "#f4f2ee",
};
