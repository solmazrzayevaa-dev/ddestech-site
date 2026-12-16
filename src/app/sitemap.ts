import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";
import { guides } from "@/content/guides";
import { newestDateModified } from "@/lib/guides";
import { teachers } from "@/content/site";
import { courseTwins } from "@/lib/localeRoutes";
import { guidePath, guidesPath, teacherPath } from "@/lib/routes";

/**
 * Ana səhifənin məzmununun sonuncu dəfə yeniləndiyi tarix.
 * Proqram, qiymət və ya mətn dəyişəndə əl ilə yenilə. Google yalnız düzgün
 * lastmod-a etibar edir, ona görə dəyişməyən səhifəyə tarix qoyma.
 */
const HOME_LAST_UPDATED = "2026-12-16";

/** Kurs səhifələrinin məzmununun sonuncu dəfə yeniləndiyi tarix. */
const COURSES_LAST_UPDATED = "2026-12-16";

/**
 * Yalnız ayrıca URL-i olan səhifələr. Ana səhifədəki bölmələr (#proqramlar,
 * #faq və s.) sitemap-ə düşmür — Google `#` hissəsini nəzərə almır.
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
    // Kurs səhifələri (Faza 2) — ana səhifədən sonra ən vacib URL-lər.
    // Hər kursun AZ və RU əkizi: hər iki giriş eyni hreflang dəstini (öz-özünə daxil) göstərir.
    ...courseTwins.flatMap(({ az, ru }) => {
      const languages = {
        az: `${siteUrl}${az}`,
        ru: `${siteUrl}${ru}`,
        "x-default": `${siteUrl}${az}`,
      };
      return [az, ru].map((path) => ({
        url: `${siteUrl}${path}`,
        lastModified: COURSES_LAST_UPDATED,
        changeFrequency: "monthly" as const,
        priority: 0.9,
        alternates: { languages },
      }));
    }),
    // Müəllim səhifələri (Faza 3).
    ...teachers.map((teacher) => ({
      url: `${siteUrl}${teacherPath(teacher)}`,
      lastModified: COURSES_LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Bələdçi (Faza 3): index ən yeni yazının tarixini, hər yazı öz dateModified-ni göstərir.
    {
      url: `${siteUrl}${guidesPath}`,
      lastModified: newestDateModified() ?? HOME_LAST_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...guides.map((guide) => ({
      url: `${siteUrl}${guidePath(guide)}`,
      lastModified: guide.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/ai-plan`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
