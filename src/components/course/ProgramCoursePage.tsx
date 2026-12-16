import type { Metadata } from "next";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Breadcrumb } from "@/components/course/Breadcrumb";
import { AnswerBlock, CourseDetails } from "@/components/course/CourseDetails";
import { CourseHero } from "@/components/course/CourseHero";
import { OtherPrograms } from "@/components/course/OtherPrograms";
import { Apply } from "@/components/sections/Apply";
import { Faq } from "@/components/sections/Faq";
import { Teachers } from "@/components/sections/Teachers";
import {
  courseFaq,
  courseFaqSection,
  hero,
  pageChrome,
  type ProgramId,
  programPage,
  site,
} from "@/content/site";
import { programById, programPath } from "@/lib/routes";
import {
  breadcrumbSchema,
  courseSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

/**
 * Proqram kurs səhifəsi (Faza 2). Hər proqramın öz statik route qovluğu var:
 * src/app/qrafik-dizayn-kursu, motion-dizayn-kursu, ux-ui-dizayn-kursu.
 * Dinamik `[program]` route-u qəsdən yoxdur: cacheComponents ilə `dynamicParams = false`
 * işləmir və naməlum slug 404 əvəzinə 200 qaytarırdı (soft 404).
 */

export function programCourseMetadata(id: ProgramId): Metadata {
  const program = programById(id);

  const title = programPage.metaTitle(program);
  const description = programPage.metaDescription(program);
  const path = programPath(program);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "az_AZ",
      url: path,
      siteName: site.name,
      title,
      description,
      images: [{ url: hero.image, width: 2304, height: 1536, alt: hero.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [hero.image],
    },
  };
}

export function ProgramCoursePage({ id }: { id: ProgramId }) {
  const program = programById(id);

  const path = programPath(program);
  const faqItems = courseFaq(program);
  const schemas = [
    courseSchema(program.id),
    breadcrumbSchema(`${program.title} ${programPage.titleSuffix}`, path),
    faqPageSchema(faqItems),
  ];

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {pageChrome.skipLink}
      </a>

      <Header ctaHref="#muraciet" />

      <main id="main" className="gap-web-frame flex flex-col">
        <Breadcrumb title={program.title} />
        <CourseHero program={program} />
        <AnswerBlock program={program} />
        <CourseDetails program={program} />
        <Teachers program={program.id} />
        <Faq
          id="faq"
          items={faqItems}
          label={courseFaqSection.label}
          labelNumber=""
          headingSoft={courseFaqSection.headingSoft}
          heading={courseFaqSection.heading}
        />
        <OtherPrograms current={program} />
        <RelatedGuides course={program.id} />
        <Apply defaultProgram={program.id} />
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
