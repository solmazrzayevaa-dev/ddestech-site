import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  programPage,
  programs,
  site,
} from "@/content/site";
import { programBySlug, programPath } from "@/lib/routes";
import {
  breadcrumbSchema,
  courseSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

/**
 * Yalnız site.ts-dəki proqramlar əvvəlcədən qurulur. `dynamicParams` burada işləmir
 * (cacheComponents ilə uyğun deyil); naməlum slug `notFound()` ilə 404 verir.
 */
export function generateStaticParams() {
  return programs.map((p) => ({ program: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[program]">): Promise<Metadata> {
  const { program: slug } = await params;
  const program = programBySlug(slug);
  if (!program) return {};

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

export default async function ProgramPage({ params }: PageProps<"/[program]">) {
  const { program: slug } = await params;
  const program = programBySlug(slug);
  if (!program) notFound();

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
        Əsas məzmuna keç
      </a>

      <Header ctaHref="#muraciet" />

      <main id="main" className="gap-web-frame flex flex-col">
        <Breadcrumb title={program.title} />
        <CourseHero program={program} />
        <AnswerBlock program={program} />
        <CourseDetails program={program} />
        <Teachers />
        <Faq
          id="faq"
          items={faqItems}
          label={courseFaqSection.label}
          labelNumber=""
          headingSoft={courseFaqSection.headingSoft}
          heading={courseFaqSection.heading}
        />
        <OtherPrograms current={program} />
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
