import { aiCreator, contact, faq, hero, programs, site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";

/**
 * schema.org — axtarış sistemləri və AI axtarışı üçün struktur məlumat.
 * Yalnız site.ts / llms.txt-dəki təsdiqlənmiş faktlar: ad, ünvan, telefon,
 * sosial profil, proqram, qiymət, müddət. Uydurma reytinq, koordinat, iş saatı,
 * loqo və ya məzun sayı YOXDUR (web-guidelines.md → Etmə).
 */

const orgId = `${siteUrl}/#organization`;

/** "4 ay" → "P4M", "2 ay" → "P2M" (ISO 8601). Tanınmasa undefined. */
function monthsToIso(duration: string): string | undefined {
  const match = duration.match(/^(\d+)\s*ay\b/i);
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
}

function course({ id, name, description, url, price, duration }: CourseInput) {
  const timeRequired = monthsToIso(duration);
  return {
    "@type": "Course",
    "@id": `${siteUrl}/#course-${id}`,
    name,
    description,
    provider: { "@id": orgId },
    inLanguage: "az",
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
  };
}

const courses = [
  ...programs.map((p) =>
    course({
      id: p.id,
      name: p.title,
      description: p.cardDescription,
      url: `${siteUrl}/#proqramlar`,
      price: priceFromLabel(p.payment),
      duration: p.duration,
    }),
  ),
  course({
    id: "ai-creator",
    name: aiCreator.title,
    description: aiCreator.intro.text,
    url: `${siteUrl}/${aiCreator.hashProgram}`,
    price: String(AI_CREATOR_PRICE_AZN),
    duration: aiCreator.summary.durationValue,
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
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cəfərov Qardaşları 16",
    addressLocality: "Bakı",
    addressCountry: "AZ",
  },
  sameAs: [contact.instagram],
  areaServed: contact.city,
  knowsAbout: [...programs.map((p) => p.title), aiCreator.title, "Süni intellekt"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${site.name} proqramları`,
    itemListElement: courses,
  },
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

/**
 * JSON-LD-ni <script> içinə təhlükəsiz yazmaq üçün: hər `<` simvolu unicode escape-ə (u003c) çevrilir,
 * beləliklə mətndə "</script>" olsa belə teq qırılmır (Next 16 json-ld bələdçisi).
 */
export function toJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
