import type { Metadata } from "next";
import { AiCreatorContent } from "@/components/ai-creator-page/AiCreatorContent";
import {
  AiCreatorFaq,
  aiCreatorFaqItems,
} from "@/components/ai-creator-page/AiCreatorFaq";
import { AiCreatorHero } from "@/components/ai-creator-page/AiCreatorHero";
import { OtherPrograms } from "@/components/course/OtherPrograms";
import { AiCreatorRegistration } from "@/components/ai-creator-page/AiCreatorRegistration";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { aiCreator, aiCreatorPage, hero, pageChrome } from "@/content/site";
import { fillAiCreatorTemplate } from "@/lib/aiCreatorText";
import { aiCreatorPath } from "@/lib/routes";
import {
  breadcrumbSchema,
  courseSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

const description = fillAiCreatorTemplate(aiCreatorPage.metaDescription);

export const metadata: Metadata = {
  title: aiCreatorPage.metaTitle,
  description,
  alternates: { canonical: aiCreatorPath },
  openGraph: {
    type: "website",
    locale: "az_AZ",
    url: aiCreatorPath,
    title: aiCreatorPage.metaTitle,
    description,
    images: [
      { url: hero.image, width: 2304, height: 1536, alt: hero.imageAlt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: aiCreatorPage.metaTitle,
    description,
    images: [hero.image],
  },
};

export default function AiCreatorPage() {
  const schemas = [
    courseSchema("ai-creator"),
    breadcrumbSchema(aiCreator.title, aiCreatorPath),
    faqPageSchema(aiCreatorFaqItems),
  ];

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {pageChrome.skipLink}
      </a>

      <Header ctaHref={`#${aiCreator.registerId}`} />

      <main id="main" className="gap-web-frame flex flex-col">
        <AiCreatorHero />
        <AiCreatorContent />
        <AiCreatorFaq />
        <RelatedGuides course={aiCreator.id} />
        <OtherPrograms current={aiCreator.id} />
        <AiCreatorRegistration />
      </main>

      <Footer />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Məzmun statikdir və site.ts-dən gəlir — istifadəçi girişi yoxdur.
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
    </div>
  );
}
