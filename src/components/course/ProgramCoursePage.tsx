import type { Metadata } from "next";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { headerPropsFor } from "@/components/layout/localeChrome";
import { Breadcrumb } from "@/components/course/Breadcrumb";
import { AnswerBlock, CourseDetails } from "@/components/course/CourseDetails";
import { CourseHero } from "@/components/course/CourseHero";
import { OtherPrograms } from "@/components/course/OtherPrograms";
import { Apply } from "@/components/sections/Apply";
import { Faq } from "@/components/sections/Faq";
import { Teachers } from "@/components/sections/Teachers";
import { getContent, type Locale } from "@/content/locale";
import { hero, type ProgramId } from "@/content/site";
import { courseAlternates, coursePathFor } from "@/lib/localeRoutes";
import {
  breadcrumbSchema,
  courseSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

/**
 * Proqram kurs səhifəsi (Faza 2). Hər proqramın öz statik route qovluğu var:
 * src/app/(az)/qrafik-dizayn-kursu, motion-dizayn-kursu, ux-ui-dizayn-kursu (AZ) və
 * src/app/ru/kurs-graficheskogo-dizajna, kurs-motion-dizajna, kurs-ux-ui-dizajna (RU, `locale="ru"`).
 * Dinamik `[program]` route-u qəsdən yoxdur: cacheComponents ilə `dynamicParams = false`
 * işləmir və naməlum slug 404 əvəzinə 200 qaytarırdı (soft 404).
 */

export function programCourseMetadata(
  id: ProgramId,
  locale: Locale = "az",
): Metadata {
  const c = getContent(locale);
  const program = c.programs.find((p) => p.id === id);
  if (!program) throw new Error(`Proqram tapılmadı: ${id}`);

  const title = c.programPage.metaTitle(program);
  const description = c.programPage.metaDescription(program);
  const alternates = courseAlternates(id, locale);
  const path = alternates.canonical as string;

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "website",
      locale: c.ogLocale,
      url: path,
      siteName: c.site.name,
      title,
      description,
      images: [{ url: hero.image, width: 2304, height: 1536, alt: c.heroImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [hero.image],
    },
  };
}

export function ProgramCoursePage({
  id,
  locale = "az",
}: {
  id: ProgramId;
  locale?: Locale;
}) {
  const c = getContent(locale);
  const program = c.programs.find((p) => p.id === id);
  if (!program) throw new Error(`Proqram tapılmadı: ${id}`);
  const isRu = locale === "ru";

  const path = coursePathFor(id, locale);
  const heading = c.courseHeading(program);
  const faqItems = c.courseFaq(program);
  const schemas = [
    courseSchema(program.id, locale),
    breadcrumbSchema(heading, path, locale),
    faqPageSchema(faqItems),
  ];

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {c.pageChrome.skipLink}
      </a>

      <Header {...headerPropsFor(locale, id, "#muraciet")} />

      <main id="main" className="gap-web-frame flex flex-col">
        <Breadcrumb heading={heading} locale={locale} />
        <CourseHero program={program} locale={locale} />
        <AnswerBlock program={program} locale={locale} />
        <CourseDetails program={program} locale={locale} />
        <Teachers
          program={program.id}
          {...(isRu && {
            copy: {
              teachers: c.teachers,
              section: c.teachersSection,
              links: c.teacherLinks,
            },
          })}
        />
        <Faq
          id="faq"
          items={faqItems}
          label={c.courseFaqSection.label}
          labelNumber=""
          headingSoft={c.courseFaqSection.headingSoft}
          heading={c.courseFaqSection.heading}
          {...(isRu && {
            helpText: c.faqSection.helpText,
            helpLabel: c.faqSection.helpCta.label,
          })}
        />
        <OtherPrograms current={program} locale={locale} />
        {/* Bələdçi yazıları yalnız Azərbaycan dilindədir. */}
        {!isRu && <RelatedGuides course={program.id} />}
        <Apply
          defaultProgram={program.id}
          locale={locale}
          {...(isRu && {
            copy: { apply: c.apply, leadSource: c.leadSource, ui: c.applyUi },
          })}
        />
      </main>

      <Footer locale={locale} />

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
