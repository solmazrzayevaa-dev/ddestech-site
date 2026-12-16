import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { GuideMeta } from "@/components/guides/GuideMeta";
import { GuidesBreadcrumb } from "@/components/guides/GuidesBreadcrumb";
import { linkCardClass } from "@/components/guides/linkCardClass";
import { Faq } from "@/components/sections/Faq";
import { Button, Container, Panel, SectionLabel } from "@/components/ui";
import type { Guide } from "@/content/guides";
import { guidesPage, pageChrome } from "@/content/site";
import { courseApplyHref, courseRefLink, otherGuides } from "@/lib/guides";
import { guidePath, guidesPath } from "@/lib/routes";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
  toJsonLd,
} from "@/lib/structuredData";

export function GuideArticlePage({ guide }: { guide: Guide }) {
  const others = otherGuides(guide);
  const courseLinks = guide.relatedCourses.map(courseRefLink);
  const faqItems = (guide.faq ?? []).map((item, i) => ({
    number: String(i + 1).padStart(2, "0"),
    ...item,
  }));
  const firstCourse = guide.relatedCourses[0];
  const ctaHref = firstCourse ? courseApplyHref(firstCourse) : guidesPage.cta.fallbackHref;

  const schemas = [
    articleSchema(guide),
    breadcrumbSchema([
      { name: guidesPage.breadcrumbLabel, path: guidesPath },
      { name: guide.title, path: guidePath(guide) },
    ]),
    ...(faqItems.length > 0 ? [faqPageSchema(faqItems)] : []),
  ];

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {pageChrome.skipLink}
      </a>

      <Header ctaHref="/#muraciet" />

      <main id="main" className="gap-web-frame flex flex-col">
        <GuidesBreadcrumb title={guide.title} />

        <Panel tone="bg" className="py-[clamp(32px,5vw,72px)]">
          <Container>
            <article className="max-w-web-prose mx-auto flex flex-col gap-10">
              <header className="flex flex-col gap-5">
                <GuideMeta guide={guide} />
                <h1 className="text-web-display-m lg:text-web-h2 m-0">
                  {guide.title}
                </h1>
                {/* Birbaşa cavab bloku: AI köməkçilərin sitat gətirəcəyi yer. */}
                <p className="bg-lime text-ink rounded-mosaic m-0 p-5 text-[clamp(18px,1.8vw,21px)] leading-[1.55] font-semibold">
                  {guide.lead}
                </p>
              </header>

              {guide.sections.map((section) => (
                <section key={section.heading} className="flex flex-col gap-4">
                  <h2 className="text-web-h3 m-0 text-[clamp(24px,3vw,30px)]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((text, i) => (
                    <p key={i} className="m-0 text-[18px] leading-[1.7] font-medium">
                      {text}
                    </p>
                  ))}
                  {section.list &&
                    (section.listOrdered ? (
                      <ol className="m-0 flex list-decimal flex-col gap-2 pl-6 text-[18px] leading-[1.6] font-medium">
                        {section.list.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="m-0 flex list-disc flex-col gap-2 pl-6 text-[18px] leading-[1.6] font-medium">
                        {section.list.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ))}
                  {section.link && (
                    <p className="m-0 text-[18px] font-semibold">
                      <Link
                        href={courseRefLink(section.link.course).href}
                        className="text-ink underline underline-offset-4 hover:no-underline"
                      >
                        {section.link.label} <span aria-hidden="true">→</span>
                      </Link>
                    </p>
                  )}
                </section>
              ))}
            </article>
          </Container>
        </Panel>

        {faqItems.length > 0 && (
          <Faq
            id="faq"
            items={faqItems}
            label={guidesPage.faqSection.label}
            labelNumber=""
            headingSoft={guidesPage.faqSection.headingSoft}
            heading={guidesPage.faqSection.heading}
            helpHref="/#muraciet"
          />
        )}

        {courseLinks.length > 0 && (
          <Panel tone="alt" className="py-[clamp(40px,5vw,72px)]">
            <Container className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <SectionLabel>{guidesPage.coursesSection.label}</SectionLabel>
                <h2 className="text-web-h2-m lg:text-web-h2 m-0">
                  {guidesPage.coursesSection.heading}
                </h2>
              </div>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3 p-0">
                {courseLinks.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className={linkCardClass}>
                      <span>{c.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </Panel>
        )}

        {others.length > 0 && (
          <Panel tone="bg" className="py-[clamp(40px,5vw,72px)]">
            <Container className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <SectionLabel>{guidesPage.otherGuidesSection.label}</SectionLabel>
                <h2 className="text-web-h2-m lg:text-web-h2 m-0">
                  {guidesPage.otherGuidesSection.heading}
                </h2>
              </div>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3 p-0">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link href={guidePath(g)} className={linkCardClass}>
                      <span>{g.title}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </Panel>
        )}

        <Panel tone="ink" className="py-[clamp(40px,5vw,72px)]">
          <Container className="flex flex-col items-start gap-6">
            <p className="text-web-statement m-0 max-w-[760px] text-[clamp(22px,3vw,32px)]">
              {guidesPage.cta.text}
            </p>
            <Button href={ctaHref} variant="primary" size="lg">
              {guidesPage.cta.label}
            </Button>
          </Container>
        </Panel>
      </main>

      <Footer />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Məzmun statikdir (guides.ts) — istifadəçi girişi yoxdur.
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
    </div>
  );
}
