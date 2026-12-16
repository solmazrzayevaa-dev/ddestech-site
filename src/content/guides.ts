import type { ProgramId } from "@/content/site";

/**
 * Bələdçi yazıları (Faza 3) — /beledci/<slug>.
 * Yalnız ümumi bilik və site.ts-dəki DesTech faktları. Uydurma statistika,
 * maaş rəqəmi, məzun sayı və ya zəmanət YOXDUR.
 */

export interface GuideSection {
  /** h2 başlığı. */
  heading: string;
  paragraphs: string[];
  /** Paraqraflardan sonra gələn siyahı (könüllü). */
  list?: string[];
  /** true → nömrəli siyahı. */
  listOrdered?: boolean;
}

export interface Guide {
  /** URL: /beledci/<slug>. Latın hərfləri, defis. */
  slug: string;
  /** h1 və <title>-ın əsası (title-a " | DesTech" əlavə olunur, cəmi ≤ 60 simvol). */
  title: string;
  /** Meta description, ≤ 160 simvol. */
  description: string;
  /** Başlıqdan sonra 2–3 cümləlik birbaşa cavab (AI-ların sitat gətirəcəyi blok). */
  lead: string;
  /** ISO tarix, "YYYY-MM-DD". */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  sections: GuideSection[];
  faq?: { question: string; answer: string }[];
  /** Yazının sonunda və kurs səhifələrində qarşılıqlı linklər üçün. */
  relatedCourses: (ProgramId | "ai-creator")[];
}

export const guides: Guide[] = [
  {
    // PLACEHOLDER — mətn agenti bu siyahını real yazılarla əvəz edəcək.
    slug: "numune-yazi",
    title: "Nümunə yazı",
    description: "Nümunə təsvir.",
    lead: "Nümunə giriş mətni.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 3,
    sections: [
      { heading: "Nümunə bölmə", paragraphs: ["Nümunə paraqraf."], list: ["Bir", "İki"] },
    ],
    faq: [{ question: "Nümunə sual?", answer: "Nümunə cavab." }],
    relatedCourses: ["qrafik"],
  },
];
