import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { GuideMeta } from "@/components/guides/GuideMeta";
import { GuidesBreadcrumb } from "@/components/guides/GuidesBreadcrumb";
import { Container, Panel, SectionLabel } from "@/components/ui";
import { guides } from "@/content/guides";
import { guidesPage, pageChrome } from "@/content/site";
import { sortedGuides } from "@/lib/guides";
import { guidePath, guidesPath } from "@/lib/routes";
import {
  breadcrumbSchema,
  guidesItemListSchema,
  toJsonLd,
} from "@/lib/structuredData";

export function GuidesIndexPage() {
  const items = sortedGuides();
  const schemas = [
    breadcrumbSchema([{ name: guidesPage.breadcrumbLabel, path: guidesPath }]),
    ...(guides.length > 0 ? [guidesItemListSchema(items)] : []),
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
        <GuidesBreadcrumb />

        <Panel tone="bg" className="py-[clamp(40px,6vw,88px)]">
          <Container className="flex flex-col gap-10">
            <div className="flex max-w-[820px] flex-col gap-4">
              <SectionLabel>{guidesPage.listLabel}</SectionLabel>
              <h1 className="text-web-display-m lg:text-web-h2 m-0">{guidesPage.h1}</h1>
              <p className="text-web-body-lg text-web-text-muted m-0">{guidesPage.intro}</p>
            </div>

            {items.length === 0 ? (
              <p className="text-web-body text-web-text-muted m-0">{guidesPage.emptyText}</p>
            ) : (
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-3 p-0">
                {items.map((guide) => (
                  <li key={guide.slug} className="flex">
                    <article className="bg-paper shadow-card hover:shadow-float rounded-mosaic relative flex w-full flex-col gap-3 p-6 transition-shadow">
                      <GuideMeta guide={guide} />
                      <h2 className="text-web-h3 m-0 text-[22px] leading-[1.15]">
                        <Link
                          href={guidePath(guide)}
                          className="text-ink no-underline after:absolute after:inset-0 after:content-['']"
                        >
                          {guide.title}
                        </Link>
                      </h2>
                      <p className="text-web-body text-web-text-muted m-0">{guide.description}</p>
                      <span
                        aria-hidden="true"
                        className="text-ink mt-auto pt-2 text-[15px] font-semibold"
                      >
                        {guidesPage.readMore} →
                      </span>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </Panel>
      </main>

      <Footer />

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Məzmun statikdir (site.ts / guides.ts) — istifadəçi girişi yoxdur.
          dangerouslySetInnerHTML={{ __html: toJsonLd(schema) }}
        />
      ))}
    </div>
  );
}
