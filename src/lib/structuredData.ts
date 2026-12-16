import {
  aiCreator,
  contact,
  faq,
  hero,
  pageChrome,
  programs,
  site,
  teachers,
  type ProgramId,
  type Teacher,
} from "@/content/site";
import * as ru from "@/content/site.ru";
import type { Locale } from "@/content/localeTypes";
import { siteUrl } from "@/lib/env";
import { ruCoursePath } from "@/lib/localeRoutes";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";
import { aiCreatorPath, guidePath, programById, programPath, teacherPath } from "@/lib/routes";
import type { Guide } from "@/content/guides";

/**
 * schema.org — axtarış sistemləri və AI axtarışı üçün struktur məlumat.
 * Yalnız site.ts / llms.txt-dəki təsdiqlənmiş faktlar: ad, ünvan, telefon,
 * sosial profil, proqram, qiymət, müddət. Uydurma reytinq, koordinat, iş saatı,
 * loqo və ya məzun sayı YOXDUR (web-guidelines.md → Etmə).
 */

const orgId = `${siteUrl}/#organization`;

/** `contact.address` ("Cəfərov Qardaşları 16, Bakı") → schema.org PostalAddress; tək mənbə. */
const [streetAddress, addressLocality] = contact.address
  .split(",")
  .map((part) => part.trim());
const postalAddress = {
  "@type": "PostalAddress",
  streetAddress,
  addressLocality,
  addressCountry: "AZ",
};

/** "4 ay" / "4 месяца" → "P4M", "2 ay" / "2 месяца" → "P2M" (ISO 8601). Tanınmasa undefined. */
function monthsToIso(duration: string): string | undefined {
  const match = duration.match(/^(\d+)\s*(?:ay\b|мес\p{L}*)/iu);
  return match ? `P${match[1]}M` : undefined;
}

/** "250 ₼ / ay" → "250". Rəqəm tapılmasa undefined. */
function priceFromLabel(label: string): string | undefined {
  const match = label.match(/^\s*(\d+(?:[.,]\d+)?)/);
  return match ? match[1].replace(",", ".") : undefined;
}

interface CourseInput {
  id: string;
  name: string;
  description: string;
  url: string;
  price: string | undefined;
  duration: string;
  /** Bu kursda dərs deyən müəllimlər (site.ts → teachers[].programs). */
  instructors?: Teacher[];
  /** `inLanguage` (default "az"). */
  lang?: Locale;
}

function course({
  id,
  name,
  description,
  url,
  price,
  duration,
  instructors = [],
  lang = "az",
}: CourseInput) {
  const timeRequired = monthsToIso(duration);
  return {
    "@type": "Course",
    // @id kurs səhifəsinin URL-inə bağlıdır — ana səhifə və kurs səhifəsi eyni kursu göstərir.
    "@id": `${url}#course-${id}`,
    name,
    description,
    provider: { "@id": orgId },
    inLanguage: lang,
    url,
    ...(price && {
      offers: {
        "@type": "Offer",
        price,
        priceCurrency: "AZN",
        // Qiymət aylıqdır, kursun ümumi dəyəri deyil.
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: "AZN",
          referenceQuantity: {
            "@type": "QuantitativeValue",
            value: 1,
            unitCode: "MON",
          },
        },
      },
    }),
    ...(timeRequired && { timeRequired }),
    // Format site.ts-dən: bütün proqramlar onlayn və əyani keçir.
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["online", "onsite"],
      ...(instructors.length > 0 && {
        instructor: instructors.map((t) => ({
          "@type": "Person",
          name: t.name,
          url: `${siteUrl}${teacherPath(t)}`,
        })),
      }),
      location: {
        "@type": "Place",
        name: site.name,
        address: postalAddress,
      },
    },
  };
}

const courses = [
  ...programs.map((p) =>
    course({
      id: p.id,
      name: p.title,
      description: p.cardDescription,
      url: `${siteUrl}${programPath(p)}`,
      price: priceFromLabel(p.payment),
      duration: p.duration,
      instructors: teachers.filter((t) => t.programs.includes(p.id)),
    }),
  ),
  course({
    id: "ai-creator",
    name: aiCreator.title,
    description: aiCreator.intro.text,
    url: `${siteUrl}${aiCreatorPath}`,
    price: String(AI_CREATOR_PRICE_AZN),
    duration: aiCreator.summary.durationValue,
  }),
];

/**
 * Rus kurs obyektləri (4 səhifə): eyni təşkilat (`provider`), eyni müəllimlər (URL-lər
 * AZ müəllim səhifələridir), eyni qiymət/müddət; ad/təsvir rusca, `url` və `@id` RU səhifəsinin.
 */
const ruCourses = [
  ...ru.programs.map((p) =>
    course({
      id: p.id,
      name: ru.courseName(p),
      description: p.cardDescription,
      url: `${siteUrl}${ruCoursePath(p.id)}`,
      price: priceFromLabel(p.payment),
      duration: p.duration,
      instructors: ru.teachers.filter((t) => t.programs.includes(p.id)),
      lang: "ru",
    }),
  ),
  course({
    id: "ai-creator",
    name: ru.aiCreator.title,
    description: ru.aiCreator.intro.text,
    url: `${siteUrl}${ruCoursePath("ai-creator")}`,
    price: String(AI_CREATOR_PRICE_AZN),
    duration: ru.aiCreator.summary.durationValue,
    lang: "ru",
  }),
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": orgId,
  name: site.name,
  alternateName: [`${site.name} Academy`],
  url: `${siteUrl}/`,
  description: site.description,
  image: `${siteUrl}${hero.image}`,
  telephone: contact.phoneHref.replace("tel:", ""),
  address: postalAddress,
  sameAs: [contact.instagram],
  areaServed: contact.city,
  knowsAbout: [...programs.map((p) => p.title), aiCreator.title, "Süni intellekt"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${site.name} proqramları`,
    itemListElement: courses,
  },
};

/** FAQPage — istənilən sual-cavab siyahısından (ana səhifə və kurs səhifələri). */
export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export const faqSchema = faqPageSchema(faq);

/**
 * Kurs səhifəsi üçün Course schema (ana səhifədəki OfferCatalog ilə eyni @id).
 * `id`: proqram id-si ("qrafik", "motion", "uxui") və ya "ai-creator".
 */
export function courseSchema(id: ProgramId | "ai-creator", locale: Locale = "az") {
  const index = [...programs.map((p) => p.id as string), "ai-creator"].indexOf(id);
  if (index === -1) throw new Error(`Kurs tapılmadı: ${id}`);
  const source = locale === "ru" ? ruCourses : courses;
  return { "@context": "https://schema.org", ...source[index] };
}

/**
 * BreadcrumbList. İki istifadə:
 * - `breadcrumbSchema("Qrafik dizayn", "/qrafik-dizayn-kursu")` → Ana səhifə → kurs;
 * - `breadcrumbSchema([{ name, path }, …])` → Ana səhifədən sonrakı pillələr (məs. Bələdçi → yazı).
 */
export function breadcrumbSchema(
  nameOrTrail: string | { name: string; path: string }[],
  path?: string,
  locale: Locale = "az",
) {
  const trail =
    typeof nameOrTrail === "string"
      ? [{ name: nameOrTrail, path: path ?? "/" }]
      : nameOrTrail;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        name: locale === "ru" ? ru.pageChrome.breadcrumbHome : pageChrome.breadcrumbHome,
        path: "/",
      },
      ...trail,
    ].map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  };
}

/** Müəllim səhifəsi üçün Person schema; yalnız site.ts faktları, "#" sosial linklər sameAs-a düşmür. */
export function personSchema(teacher: Teacher) {
  const url = `${siteUrl}${teacherPath(teacher)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${url}#person`,
    name: teacher.name,
    jobTitle: teacher.role,
    description: teacher.bio,
    image: `${siteUrl}${teacher.image}`,
    url,
    worksFor: { "@id": orgId },
    knowsAbout: teacher.programs.map((id) => programById(id).title),
  };
}

/** Bələdçi yazısı üçün Article schema; müəllif və nəşriyyat — DesTech təşkilatı (@id). */
export function articleSchema(guide: Guide) {
  const url = `${siteUrl}${guidePath(guide)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.description,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    inLanguage: "az",
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    mainEntityOfPage: url,
    image: `${siteUrl}${hero.image}`,
  };
}

/** /beledci indeksi: yazıların ItemList-i. */
export function guidesItemListSchema(items: Guide[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.title,
      url: `${siteUrl}${guidePath(g)}`,
    })),
  };
}

/**
 * JSON-LD-ni <script> içinə təhlükəsiz yazmaq üçün: hər `<` simvolu unicode escape-ə (u003c) çevrilir,
 * beləliklə mətndə "</script>" olsa belə teq qırılmır (Next 16 json-ld bələdçisi).
 */
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
