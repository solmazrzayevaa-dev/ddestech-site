import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

/**
 * Ana səhifənin məzmununun sonuncu dəfə yeniləndiyi tarix.
 * Proqram, qiymət və ya mətn dəyişəndə əl ilə yenilə. Google yalnız düzgün
 * lastmod-a etibar edir, ona görə dəyişməyən səhifəyə tarix qoyma.
 */
const HOME_LAST_UPDATED = "2026-12-16";

/**
 * Yalnız ayrıca URL-i olan səhifələr. Ana səhifədəki bölmələr (#proqramlar,
 * #faq və s.) sitemap-ə düşmür — Google `#` hissəsini nəzərə almır.
 * Kurs səhifələri açılanda bura əlavə et.
 *
 * `lastModified` sabit tarixdir (`HOME_LAST_UPDATED`), `new Date()` YOX: o, route-u
 * dinamik edərdi (cacheComponents), halbuki sayt tam statik olmalıdır.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: HOME_LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/ai-plan`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
