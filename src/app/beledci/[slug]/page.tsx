import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticlePage } from "@/components/guides/GuideArticlePage";
import { guides } from "@/content/guides";
import { hero, site } from "@/content/site";
import { getGuide } from "@/lib/guides";
import { guidePath } from "@/lib/routes";

/**
 * /beledci/<slug>. Bütün yazılar build vaxtı statik prerender olunur (generateStaticParams).
 *
 * 404: cacheComponents ilə `dynamicParams = false` build-i sındırır, `notFound()` isə
 * prerender olunmayan slug üçün 200 (soft 404) qaytarırdı. Ona görə naməlum slug-ları
 * `src/proxy.ts` HTTP 404 ilə kəsir (siyahı `guides.ts`-dən). `notFound()` aşağıda yalnız ehtiyat.
 */
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const TITLE_SUFFIX = ` | ${site.name}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = guidePath(guide);
  // Başlıq + " | DesTech" ≤ 60 simvol olmalıdır; sığmasa şəkilçi düşür.
  const title =
    guide.title.length + TITLE_SUFFIX.length <= 60
      ? `${guide.title}${TITLE_SUFFIX}`
      : guide.title;

  return {
    title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "az_AZ",
      url: path,
      siteName: site.name,
      title,
      description: guide.description,
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      images: [{ url: hero.image, width: 2304, height: 1536, alt: hero.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: guide.description,
      images: [hero.image],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <GuideArticlePage guide={guide} />;
}
