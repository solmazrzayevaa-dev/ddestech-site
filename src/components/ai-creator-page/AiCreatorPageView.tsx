import type { Metadata } from "next";
import { AiCreatorContent } from "@/components/ai-creator-page/AiCreatorContent";
import {
  AiCreatorFaq,
  getAiCreatorFaqItems,
} from "@/components/ai-creator-page/AiCreatorFaq";
import { AiCreatorHero } from "@/components/ai-creator-page/AiCreatorHero";
import {
  AiCreatorRegistration,
  type RegistrationCopy,
} from "@/components/ai-creator-page/AiCreatorRegistration";
import { OtherPrograms } from "@/components/course/OtherPrograms";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { headerPropsFor } from "@/components/layout/localeChrome";
import { getContent, type Locale } from "@/content/locale";
import { hero } from "@/content/site";
import { fillAiCreatorTemplate } from "@/lib/aiCreatorText";
import { courseAlternates, coursePathFor } from "@/lib/localeRoutes";
import {
  breadcrumbSchema,
  courseSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

/**
 * /ai-creator (AZ) və /ru/ai-creator (RU) üçün ortaq səhifə gövdəsi.
 * Hər dilin öz statik route faylı var: `(az)/ai-creator/page.tsx`, `ru/ai-creator/page.tsx`.
 */

export function aiCreatorMetadata(locale: Locale): Metadata {
  const c = getContent(locale);
  const { aiCreatorPage } = c;
  const description = fillAiCreatorTemplate(
    aiCreatorPage.metaDescription,
    c.contact.address,
  );
  const alternates = courseAlternates("ai-creator", locale);
  const path = alternates.canonical as string;

  return {
    title: aiCreatorPage.metaTitle,
    description,
    alternates,
    openGraph: {
      type: "website",
      locale: c.ogLocale,
      url: path,
      title: aiCreatorPage.metaTitle,
      description,
      images: [
        { url: hero.image, width: 2304, height: 1536, alt: c.heroImageAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: aiCreatorPage.metaTitle,
      description,
      images: [hero.image],
    },
  };
}

export function AiCreatorPageView({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const isRu = locale === "ru";
  const path = coursePathFor("ai-creator", locale);

  const schemas = [
    courseSchema("ai-creator", locale),
    breadcrumbSchema(c.aiCreator.title, path, locale),
    faqPageSchema(getAiCreatorFaqItems(locale)),
  ];

  const registrationCopy: RegistrationCopy | undefined = isRu
    ? {
        registerId: c.aiCreator.registerId,
        title: c.aiCreator.title,
        form: c.aiCreator.form,
        errors: c.aiCreator.errors,
        summary: c.aiCreator.summary,
        success: c.aiCreator.success,
        leadSource: c.leadSource,
        homeLink: c.aiCreatorPage.homeLink,
        phoneLabel: c.contact.phoneLabel,
        phoneHref: c.contact.phoneHref,
        perMonth: c.pageChrome.perMonth,
      }
    : undefined;

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {c.pageChrome.skipLink}
      </a>

      <Header
        {...headerPropsFor(locale, "ai-creator", `#${c.aiCreator.registerId}`)}
      />

      <main id="main" className="gap-web-frame flex flex-col">
        <AiCreatorHero locale={locale} />
        <AiCreatorContent locale={locale} />
        <AiCreatorFaq locale={locale} />
        {/* Bələdçi yazıları yalnız Azərbaycan dilindədir. */}
        {!isRu && <RelatedGuides course="ai-creator" />}
        <OtherPrograms current="ai-creator" locale={locale} />
        <AiCreatorRegistration copy={registrationCopy} />
      </main>

      <Footer locale={locale} />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Məzmun statikdir və site.ts / site.ru.ts-dən gəlir — istifadəçi girişi yoxdur.
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
    </div>
  );
}
