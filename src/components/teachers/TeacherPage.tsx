import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button, Container } from "@/components/ui";
import {
  pageChrome,
  programPage,
  site,
  teacherPage,
  teachers,
  type Teacher,
} from "@/content/site";
import {
  homePath,
  programById,
  programPath,
  teacherPath,
  teachersAnchorPath,
} from "@/lib/routes";
import { breadcrumbSchema, personSchema, toJsonLd } from "@/lib/structuredData";

/**
 * Müəllim səhifəsi (Faza 3). Hər müəllimin öz statik route qovluğu var:
 * src/app/(az)/muellimler/solmaz-rzayeva, resad-ehmed (kurs səhifələri kimi; proxy lazım deyil,
 * naməlum slug Next-in 404-ünü alır). Index yoxdur — siyahı ana səhifədə #muellimler.
 */

function teacherBySlug(slug: string): Teacher {
  const teacher = teachers.find((t) => t.slug === slug);
  if (!teacher) throw new Error(`Müəllim tapılmadı: ${slug}`);
  return teacher;
}

export function teacherMetadata(slug: string): Metadata {
  const teacher = teacherBySlug(slug);
  const courses = teacher.programs.map((id) => programById(id));
  const title = teacherPage.metaTitle(teacher);
  const description = teacherPage.metaDescription(
    teacher,
    courses.map((c) => c.title),
  );
  const path = teacherPath(teacher);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "profile",
      locale: "az_AZ",
      url: path,
      siteName: site.name,
      title,
      description,
      images: [{ url: teacher.image, alt: teacher.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [teacher.image],
    },
  };
}

export function TeacherPage({ slug }: { slug: string }) {
  const teacher = teacherBySlug(slug);
  const courses = teacher.programs.map((id) => programById(id));
  const firstCourse = courses[0];
  const linkClass = "text-ink underline-offset-4 hover:underline";

  const schemas = [
    personSchema(teacher),
    breadcrumbSchema([
      { name: teacherPage.breadcrumbLabel, path: teachersAnchorPath },
      { name: teacher.name, path: teacherPath(teacher) },
    ]),
  ];

  return (
    <div className="p-web-frame-m sm:p-web-frame gap-web-frame flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ink text-paper rounded-pill sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-semibold"
      >
        {pageChrome.skipLink}
      </a>

      <Header ctaHref={`${programPath(firstCourse)}#muraciet`} />

      <main id="main" className="gap-web-frame flex flex-col">
        <nav aria-label={pageChrome.breadcrumbAriaLabel}>
          <Container>
            <ol className="text-web-text-muted m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm font-semibold">
              <li>
                <Link href={homePath} className={linkClass}>
                  {pageChrome.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={teachersAnchorPath} className={linkClass}>
                  {teacherPage.breadcrumbLabel}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{teacher.name}</li>
            </ol>
          </Container>
        </nav>

        <section>
          <Container className="grid grid-cols-1 items-start gap-6 min-[900px]:grid-cols-12 min-[900px]:gap-3">
            <div className="rounded-md relative aspect-[4/5] w-full overflow-hidden bg-[#d9d4ca] min-[900px]:col-span-5">
              <Image
                src={teacher.image}
                alt={teacher.imageAlt}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 480px"
                className="object-cover"
                style={{ objectPosition: teacher.imagePosition }}
              />
            </div>

            <div className="flex flex-col gap-5 min-[900px]:col-span-7 min-[900px]:py-4 min-[900px]:pl-6">
              <h1 className="m-0 text-[clamp(40px,6vw,80px)] leading-[0.95] font-semibold tracking-[-0.05em]">
                {teacher.name}
              </h1>
              <p className="text-web-text-muted m-0 text-[17px] font-semibold">
                {teacher.role}
              </p>
              <p className="text-web-body m-0 max-w-[620px]">{teacher.bio}</p>

              <h2 className="m-0 mt-2 text-xl font-semibold tracking-[-0.02em]">
                {teacherPage.coursesHeading}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {courses.map((course) => (
                  <li key={course.id}>
                    <Link
                      href={programPath(course)}
                      className="bg-paper shadow-card hover:shadow-float rounded-mosaic text-ink flex items-center justify-between gap-3 p-4 text-[17px] font-semibold no-underline transition-shadow"
                    >
                      {course.title} {programPage.titleSuffix}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div>
                <Button href={`${programPath(firstCourse)}#muraciet`} arrow>
                  {teacherPage.ctaLabel}
                </Button>
              </div>
            </div>
          </Container>
        </section>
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
