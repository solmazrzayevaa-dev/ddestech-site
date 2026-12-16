/**
 * DesTech — rus dilindəki məzmun (yalnız 4 kurs səhifəsi: /ru/...).
 *
 * Qayda: kursun faktı (müddət, qiymət, modul, format, ünvan) dəyişəndə həm `site.ts`,
 * həm bu fayl yenilənməlidir. Tiplər `site.ts`-ə bağlıdır (`Widen<typeof …>`):
 * Azərbaycan versiyasında olan açar burada da MƏCBURİDİR, çatışsa tip xətası çıxır.
 *
 * Dəyişməyənlər `site.ts`-dən götürülür: rənglər/tema (`theme`), müraciət formunun
 * `formOption` dəyərləri (baza ardıcıllığı üçün Azərbaycan mətni qalır), `heard_from`
 * dəyərləri, şəkillər, telefon/link-lər.
 *
 * Qeyd: ana səhifə, /ai-plan, bələdçi və müəllim səhifələri yalnız Azərbaycan dilindədir.
 *
 * Terminologiya (hər yerdə eyni): "моушн-дизайн", "UX/UI-дизайн", "фирменный стиль",
 * "кейс", "лендинг", "бриф", "вайрфреймы", "шоурил", "передача макетов в разработку",
 * ünvan — `contact.address`. Müraciət: "вы" (kiçik hərflə).
 */

import {
  aiCreator as azAiCreator,
  aiCreatorDetails as azAiCreatorDetails,
  aiCreatorPage as azAiCreatorPage,
  apply as azApply,
  applyUi as azApplyUi,
  contact as azContact,
  faqSection as azFaqSection,
  footer as azFooter,
  leadMessages as azLeadMessages,
  leadSource as azLeadSource,
  nav as azNav,
  otherProgramsSection as azOtherProgramsSection,
  pageChrome as azPageChrome,
  programDetailLabels as azProgramDetailLabels,
  programPage as azProgramPage,
  programs as azPrograms,
  site as azSite,
  studyFormat as azStudyFormat,
  teachers as azTeachers,
  teachersSection as azTeachersSection,
  courseFaqSection as azCourseFaqSection,
  type FaqItem,
  type NavLink,
  type Program,
  type ProgramId,
  type StatCard,
  type Teacher,
} from "@/content/site";
import type { Widen } from "@/content/localeTypes";

/** RU səhifələrinin URL prefiksi. `src/app/ru/` qovluğu ilə eyni olmalıdır. */
export const ruPrefix = "/ru";

/** AI Creator-un RU səhifəsi: `/ru/ai-creator`. */
export const ruAiCreatorSlug = "ai-creator";

/* ────────────────────────────── Ümumi ────────────────────────────── */

export const site: Widen<typeof azSite> = {
  name: "DesTech",
  locale: "ru",
  title: "DesTech — курсы графического дизайна, AI и UX/UI в Баку",
  description:
    "Курсы графического дизайна, AI Creator (искусственный интеллект), моушн-дизайна и UX/UI-дизайна в Баку. С нуля, живые занятия, реальные проекты.",
};

export const contact: Widen<typeof azContact> = {
  ...azContact,
  address: "ул. Братьев Джафаровых, 16, Баку",
  city: "Баку, Азербайджан",
};

/** OG şəklinin alt mətni (şəkil `hero.image`-dir, dəyişmir). */
export const heroImageAlt = "Студенты DesTech вместе работают над проектом";

export const pageChrome: Widen<typeof azPageChrome> = {
  skipLink: "Перейти к основному содержанию",
  breadcrumbAriaLabel: "Навигационная цепочка",
  breadcrumbHome: "Главная",
  perMonth: "/мес",
};

/* ────────────────────────────── Proqramlar ────────────────────────────── */

const programTexts: Record<
  ProgramId,
  Omit<Program, "id" | "theme" | "formOption" | "slug" | "next">
> = {
  qrafik: {
    title: "Графический дизайн",
    titleLines: ["Графический", "дизайн"],
    cardDescription:
      "Композиция, типографика, цвет и концепция — основа визуального мышления.",
    cardChips: ["4 месяца", "С нуля"],
    price: "250 ₼ в месяц",
    chips: ["4 месяца", "С нуля", "Онлайн · Офлайн"],
    summary:
      "От основ визуального языка до фирменного стиля — вы осваиваете не программы, а умение принимать дизайнерские решения. Каждый модуль завершается реальным заданием.",
    duration: "4 месяца",
    format: "Онлайн · Офлайн",
    payment: "250 ₼ в месяц",
    moduleCount: "8 модулей",
    audience: [
      {
        title: "Начинающие с нуля",
        description:
          "Опыт в дизайне не нужен — только компьютер и интерес.",
      },
      {
        title: "Меняющие профессию",
        description:
          "Для тех, кто хочет перейти в дизайн из маркетинга, архитектуры или другой сферы.",
      },
      {
        title: "SMM-специалисты и маркетологи",
        description:
          "Для тех, кто хочет сам создавать визуалы и грамотно составлять бриф.",
      },
    ],
    outcomes: [
      "Обосновывать решения по композиции, цвету и типографике",
      "Строить аккуратные, читаемые макеты на модульной сетке",
      "Создавать логотип и полную систему фирменного стиля",
      "Разрабатывать целостные серии постов для социальных сетей",
      "Использовать AI-инструменты как помощников на этапе исследования и поиска идей",
      "Презентовать портфолио в формате кейсов",
    ],
    modules: [
      {
        number: "01",
        title: "Основы визуального языка",
        description:
          "Точка, линия, форма, принципы гештальта; векторная графика в Illustrator.",
      },
      {
        number: "02",
        title: "Теория цвета",
        description:
          "Подход Иттена и Альберса, контраст, построение палитры и значение цвета.",
      },
      {
        number: "03",
        title: "Типографика и иерархия",
        description:
          "Выбор и сочетание шрифтов, работа с буквами азербайджанского алфавита, читаемость.",
      },
      {
        number: "04",
        title: "Композиция и модульные сетки",
        description:
          "Швейцарский стиль, модульная сетка, плакаты и макеты изданий.",
      },
      {
        number: "05",
        title: "Фото и фотоманипуляция",
        description:
          "Ретушь, коллаж, работа со светом и тенью в Photoshop; редактирование изображений с помощью AI.",
      },
      {
        number: "06",
        title: "Цифровой дизайн: социальные сети",
        description:
          "Серии постов, карусели и бренд-кит в Figma; правила платформ.",
      },
      {
        number: "07",
        title: "Брендинг",
        description:
          "Исследование бренда, логотип, система фирменного стиля и брендбук.",
      },
      {
        number: "08",
        title: "Портфолио и финальный проект",
        description: "Отбор работ, оформление кейсов, Behance и презентация.",
      },
    ],
    tools: [
      "Illustrator",
      "Photoshop",
      "InDesign",
      "Figma",
      "Adobe Firefly",
      "ChatGPT / Claude",
    ],
    final:
      "В конце курса вы разрабатываете фирменный стиль по реальному брифу и защищаете проект. Тем, кто успешно сдал задания и финальный проект, выдаётся диплом DesTech.",
  },

  motion: {
    title: "Моушн-дизайн",
    titleLines: ["Моушн-дизайн"],
    cardDescription:
      "Оживите свой статичный дизайн. Для тех, кто знаком с графическим дизайном.",
    cardChips: ["4 месяца", "Для дизайнеров"],
    price: "250 ₼ в месяц",
    chips: ["4 месяца", "Для дизайнеров", "Онлайн · Офлайн"],
    summary:
      "Оживите статичный дизайн: научитесь рассказывать истории с помощью тайминга, ритма и переходов. Для тех, у кого есть база в графическом дизайне.",
    duration: "4 месяца",
    format: "Онлайн · Офлайн",
    payment: "250 ₼ в месяц",
    moduleCount: "8 модулей",
    audience: [
      {
        title: "Графические дизайнеры",
        description:
          "Для тех, кто хочет добавить в свои работы движение и расширить спектр услуг.",
      },
      {
        title: "SMM-дизайнеры",
        description:
          "Для тех, кто делает анимированный контент для Reels, сторис и рекламы.",
      },
      {
        title: "Выпускники DesTech",
        description:
          "Для тех, кто после программы по графическому дизайну хочет сделать следующий шаг.",
      },
    ],
    outcomes: [
      "Применять 12 принципов анимации в собственных работах",
      "Уверенно работать в After Effects с ключевыми кадрами, easing и Graph Editor",
      "Создавать кинетическую типографику и анимацию логотипа",
      "Разрабатывать язык движения бренда (motion guideline)",
      "Делать видео в форматах соцсетей, синхронизированные со звуком",
      "Собирать шоурил и добавлять его в портфолио",
    ],
    modules: [
      {
        number: "01",
        title: "Принципы движения",
        description:
          "12 принципов анимации; тайминг, ритм и логика easing.",
      },
      {
        number: "02",
        title: "Основы After Effects",
        description:
          "Слои, ключевые кадры, Graph Editor, построение композиции.",
      },
      {
        number: "03",
        title: "Анимация форм",
        description:
          "Работа с shape layer, масками, matte и trim path.",
      },
      {
        number: "04",
        title: "Кинетическая типографика",
        description:
          "Движение текста, ритм, читаемость и синхронизация со звуком.",
      },
      {
        number: "05",
        title: "Анимация логотипа и движение бренда",
        description:
          "Logo reveal, язык движения бренда и motion guideline.",
      },
      {
        number: "06",
        title: "Моушн для соцсетей",
        description:
          "Форматы Reels, сторис и рекламы; монтаж в Premiere Pro.",
      },
      {
        number: "07",
        title: "AI и моушн",
        description:
          "Генерация ассетов и видео с помощью AI, ускорение рабочего процесса.",
      },
      {
        number: "08",
        title: "Шоурил и финальный проект",
        description: "Отбор работ, монтаж шоурила и презентация.",
      },
    ],
    tools: [
      "After Effects",
      "Premiere Pro",
      "Illustrator",
      "Figma",
      "AI-инструменты для видео",
    ],
    final:
      "В конце курса вы создаёте полный моушн-пакет для бренда (анимация логотипа, видео для соцсетей) и собираете шоурил. Тем, кто успешно защитил проект, выдаётся диплом DesTech.",
  },

  uxui: {
    title: "UX/UI-дизайн",
    titleLines: ["UX/UI-дизайн"],
    cardDescription:
      "От понимания пользователя до прототипа — исследование, вайрфреймы и дизайн интерфейсов.",
    cardChips: ["4 месяца", "С нуля"],
    price: "250 ₼ в месяц",
    chips: ["4 месяца", "С нуля", "Онлайн · Офлайн"],
    summary:
      "Весь процесс проектирования цифрового продукта — от понимания пользователя до готового интерфейса, с AI-инструментами в рабочем процессе.",
    duration: "4 месяца",
    format: "Онлайн · Офлайн",
    payment: "250 ₼ в месяц",
    moduleCount: "8 модулей",
    audience: [
      {
        title: "Начинающие с нуля",
        description:
          "Умение рисовать не требуется — курс построен на дизайн-мышлении.",
      },
      {
        title: "Графические дизайнеры",
        description:
          "Для тех, кто хочет перейти в дизайн цифровых продуктов.",
      },
      {
        title: "Продуктовые команды",
        description:
          "Менеджеры и предприниматели, которые хотят грамотно формулировать требования к дизайну.",
      },
    ],
    outcomes: [
      "Разбирать бриф, планировать и проводить пользовательские исследования",
      "Строить user flow, вайрфреймы и информационную архитектуру",
      "Профессионально работать в Figma: auto layout, компоненты и варианты",
      "Создавать полный UI-дизайн для веба и мобильных приложений",
      "Строить дизайн-систему на токенах и переменных",
      "Собирать прототип, проводить пользовательское тестирование и передавать макеты в разработку",
    ],
    modules: [
      {
        number: "01",
        title: "UX и дизайн-мышление",
        description:
          "Design thinking, точная постановка проблемы, разбор брифа.",
      },
      {
        number: "02",
        title: "Исследование пользователей",
        description:
          "Интервью, персоны, план исследования; анализ результатов с помощью AI.",
      },
      {
        number: "03",
        title: "Информационная архитектура",
        description: "User flow, карта сайта, вайрфреймы.",
      },
      {
        number: "04",
        title: "Figma на профессиональном уровне",
        description:
          "Auto layout, компоненты, варианты, структура рабочего файла.",
      },
      {
        number: "05",
        title: "UI-дизайн",
        description:
          "Типографика, цвет и сетка в интерфейсе; экраны для веба и мобильных устройств.",
      },
      {
        number: "06",
        title: "Дизайн-системы",
        description: "Токены, переменные, библиотека компонентов.",
      },
      {
        number: "07",
        title: "Прототип и тестирование",
        description:
          "Интерактивный прототип, пользовательское тестирование и итерации.",
      },
      {
        number: "08",
        title: "Передача в разработку, портфолио и финальный проект",
        description:
          "Передача макетов разработчикам, кейсы и презентация портфолио.",
      },
    ],
    tools: ["Figma", "FigJam", "AI-инструменты", "Maze / юзабилити-тесты"],
    final:
      "В конце курса вы создаёте полноценный продуктовый проект на основе реальной проблемы — от исследования до прототипа — и представляете его в виде кейса. Тем, кто успешно защитил проект, выдаётся диплом DesTech.",
  },
};

/** RU URL slug-ları (`/ru/<slug>`). Qovluq adı `src/app/ru/<slug>` ilə eyni olmalıdır. */
const programSlugs: Record<ProgramId, string> = {
  qrafik: "kurs-graficheskogo-dizajna",
  motion: "kurs-motion-dizajna",
  uxui: "kurs-ux-ui-dizajna",
};

export const programs: Program[] = azPrograms.map((az) => ({
  id: az.id,
  slug: programSlugs[az.id],
  ...programTexts[az.id],
  // Tema (rənglər) dəyişmir.
  theme: az.theme,
  // Bazada ardıcıllıq üçün DƏYİŞMİR: müraciət formunun `program` dəyəri Azərbaycan mətnidir.
  formOption: az.formOption,
}));

export const programDetailLabels: Widen<typeof azProgramDetailLabels> = {
  durationLabel: "Длительность",
  formatLabel: "Формат",
  paymentLabel: "Оплата",
  audience: "(a) Для кого",
  outcomes: "(b) Чему вы научитесь",
  curriculum: "(c) Программа обучения",
  tools: "(d) Инструменты",
  howYouStudy: "(e) Как проходит обучение",
  final: "(f) Финальный проект и диплом",
  nextGroup: "Следующая группа",
};

export const studyFormat: Widen<typeof azStudyFormat> = [
  { value: "2×2", description: "2 живых занятия в неделю по 2 часа" },
  {
    value: "REC",
    description: "Запись и PDF каждого занятия — в Classroom",
  },
  {
    value: "LAB",
    description: "Дополнительный час практики каждую неделю",
    highlight: true,
  },
  { value: "1:1", description: "Поддержка ментора вне занятий" },
] satisfies StatCard[];

/* ────────────────────────────── Kurs səhifələri ────────────────────────────── */

/** Kurs adı: nominativ (H1, breadcrumb, link) və genitiv ("курса …", sual cümlələri üçün). */
const courseNames: Record<ProgramId, { full: string; genitive: string }> = {
  qrafik: {
    full: "Курс графического дизайна",
    genitive: "курса графического дизайна",
  },
  motion: {
    full: "Курс моушн-дизайна",
    genitive: "курса моушн-дизайна",
  },
  uxui: {
    full: "Курс UX/UI-дизайна",
    genitive: "курса UX/UI-дизайна",
  },
};

export function courseName(program: Pick<Program, "id">): string {
  return courseNames[program.id].full;
}

/** Mətnin ilk cümləsi (nöqtəyə qədər). Nöqtə yoxdursa mətn olduğu kimi qaytarılır. */
function firstSentence(text: string): string {
  const match = text.match(/^.*?\.(?=\s|$)/);
  return match ? match[0] : text;
}

/** "Онлайн · Офлайн" → "онлайн и офлайн". */
function formatInline(format: string): string {
  return format.toLocaleLowerCase("ru").replace(/\s*·\s*/g, " и ");
}

/** İlk hərfi kiçildir; ilk sözün içində böyük hərf varsa (brend, abreviatura) toxunmur. */
function lowerFirst(text: string): string {
  const firstWord = text.split(/\s+/)[0] ?? "";
  if (/\p{Lu}/u.test(firstWord.slice(1))) {
    return text;
  }
  return text.charAt(0).toLocaleLowerCase("ru") + text.slice(1);
}

/** ["a", "b", "c"] → "a, b и c". */
function joinWithAnd(items: string[]): string {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} и ${items[items.length - 1]}`;
}

/** "С нуля" çipi — Azərbaycan versiyasındakı "Sıfırdan" çipinin qarşılığı. */
const BEGINNER_CHIP = "С нуля";

export type ProgramPageCopy = Omit<Widen<typeof azProgramPage>, "titleSuffix">;

export const programPage: ProgramPageCopy = {
  heroCta: "Оставить заявку",
  modulesLabel: "Программа обучения",
  answerBlock(program: Program): string {
    const audience = program.audience
      .map((a) => lowerFirst(a.title))
      .join(", ");
    return [
      `${courseName(program)} в ${site.name} длится ${program.duration} и включает ${program.moduleCount}.`,
      firstSentence(program.summary),
      `Для кого: ${audience}. Занятия проходят ${formatInline(program.format)}, стоимость — ${program.payment}. Адрес: ${contact.address}.`,
    ].join(" ");
  },
  /** <title> (≤ 60 simvol): ad (+ "с нуля") + şəhər + müddət; sığmasa "с нуля" düşür. */
  metaTitle(program: Program): string {
    const name = courseName(program);
    const beginner = program.cardChips.includes(BEGINNER_CHIP)
      ? " с нуля"
      : "";
    const full = `${name}${beginner} в Баку — ${program.duration} | ${site.name}`;
    if (full.length <= 60) return full;
    const short = `${name} в Баку — ${program.duration} | ${site.name}`;
    return short.length <= 60 ? short : `${name} в Баку | ${site.name}`;
  },
  /** meta description (≤ 160 simvol): fakt sətri + xülasənin ilk cümləsi + ünvan; sığmasa sadələşir. */
  metaDescription(program: Program): string {
    const facts = `${courseName(program)} в Баку: ${program.duration}, ${formatInline(program.format)}, ${program.payment}.`;
    const summary = firstSentence(program.summary);
    const address = `Адрес: ${contact.address}.`;
    const candidates = [
      `${facts} ${summary} ${address}`,
      `${facts} ${summary}`,
      `${facts} ${program.cardDescription} ${address}`,
      `${facts} ${program.cardDescription}`,
      `${facts} ${address}`,
    ];
    return candidates.find((c) => c.length <= 160) ?? facts;
  },
};

export const otherProgramsSection: Omit<
  Widen<typeof azOtherProgramsSection>,
  "linkSuffix"
> = {
  label: "Другие программы",
  heading: "Посмотрите и другие направления",
};

export const courseFaqSection: Widen<typeof azCourseFaqSection> = {
  label: "Вопросы",
  headingSoft: "Частые вопросы",
  heading: "о курсе",
};

/** Ümumi FAQ-dan yalnız "format" sualı (01) kurs FAQ-ına düşür. */
const faqFormat: FaqItem = {
  number: "01",
  question: "Занятия проходят онлайн или офлайн?",
  answer:
    "Возможны оба варианта. Занятия проходят 2 раза в неделю по 2 часа, а формат вы выбираете при подаче заявки.",
};

function beginnersAnswer(program: Program): string {
  if (program.cardChips.includes(BEGINNER_CHIP)) {
    const first = program.audience[0];
    return `Да. ${courseName(program)} рассчитан на тех, кто начинает с нуля. ${first.description}`;
  }
  const audience = joinWithAnd(program.audience.map((a) => lowerFirst(a.title)));
  return `Нет. ${courseName(program)} не рассчитан на тех, кто начинает с нуля. Его аудитория: ${audience}.`;
}

/** Azərbaycan versiyasındakı kimi 5 sual-cavab: müddət, qiymət, format, sıfırdan başlamaq, final. */
export function courseFaq(program: Program): FaqItem[] {
  const names = courseNames[program.id as ProgramId];
  const nominative = lowerFirst(courseName(program));
  const items: Omit<FaqItem, "number">[] = [
    {
      question: `Сколько длится ${nominative}?`,
      answer: `Курс длится ${program.duration} и включает ${program.moduleCount}. Занятия проходят 2 раза в неделю по 2 часа.`,
    },
    {
      question: `Сколько стоит ${nominative}?`,
      answer: `Стоимость — ${program.payment}, оплата помесячная. Курс длится ${program.duration}.`,
    },
    { question: faqFormat.question, answer: faqFormat.answer },
    {
      question: "Можно ли начать с нуля?",
      answer: beginnersAnswer(program),
    },
    {
      question: `Что вы получите по окончании ${names.genitive}?`,
      answer: program.final,
    },
  ];
  return items.map((item, i) => ({
    number: String(i + 1).padStart(2, "0"),
    ...item,
  }));
}

/* ────────────────────────────── Naviqasiya ────────────────────────────── */

export const nav: Widen<typeof azNav> = {
  ariaLabel: "Основная навигация",
  cta: { label: "Оставить заявку", href: "#muraciet" },
  menuOpenLabel: "Открыть меню",
  menuCloseLabel: "Закрыть меню",
};

/** AI Creator RU səhifəsinin yolu. */
export const aiCreatorPagePath = `${ruPrefix}/${ruAiCreatorSlug}`;

function programHref(program: Pick<Program, "slug">): string {
  return `${ruPrefix}/${program.slug}`;
}

/** Nav: 4 RU kurs səhifəsi (qısa etiketlər). */
export const navLinks: NavLink[] = [
  ...programs.map((p) => ({ label: p.title, href: programHref(p) })),
  { label: "AI Creator", href: aiCreatorPagePath },
];

/* ────────────────────────────── AI Creator ────────────────────────────── */

type AzAiCreator = typeof azAiCreator;

export type AiCreatorCopy = Pick<
  Widen<AzAiCreator>,
  | "id"
  | "pagePath"
  | "registerId"
  | "chip"
  | "title"
  | "mottoSoft"
  | "motto"
  | "meta"
  | "intro"
  | "form"
  | "errors"
  | "summary"
  | "success"
>;

const PHONE_DISPLAY = "+994 55 590 36 95";

export const aiCreator: AiCreatorCopy = {
  id: "ai-creator",
  pagePath: aiCreatorPagePath,
  /** `/ru/ai-creator#qeydiyyat` — anchor id AZ ilə eynidir. */
  registerId: "qeydiyyat",
  chip: "Новая программа",
  title: "AI Creator",
  mottoSoft: "Целая команда",
  motto: "в одном лице.",
  meta: ["16 занятий · 2 в неделю + LAB", "Онлайн / Офлайн"],
  intro: {
    leadSoft: "Мы учим не одному инструменту —",
    lead: "а методу работы с любым AI.",
    text: "От исследования до рекламного ролика, от питч-дека до лендинга: научитесь в одиночку выполнять работу целой команды. Знать Photoshop, Illustrator, Figma или After Effects не нужно.",
  },
  form: {
    heading: "Регистрация",
    text: "Заполните форму — наша команда свяжется с вами и расскажет о дальнейших шагах.",
    nameLabel: "Имя и фамилия",
    namePlaceholder: "Например: Айсель Мамедова",
    phoneLabel: "Номер телефона",
    phonePrefix: "+994",
    phonePlaceholder: "50 123 45 67",
    finLabel: "FIN-код",
    finPlaceholder: "Например: 5ABC12D",
    finHelp: "Код из 7 символов в удостоверении личности",
    emailLabel: "E-mail",
    emailPlaceholder: "name@mail.com",
    consent:
      "Даю согласие на обработку моих данных только в целях регистрации.",
    submitLabel: "Зарегистрироваться",
    submittingLabel: "Отправка…",
  },
  errors: {
    name: "Укажите имя и фамилию полностью.",
    phone: "Введите номер из 9 цифр, например: 50 123 45 67.",
    fin: "FIN-код состоит из 7 символов (буквы и цифры).",
    email: "Введите корректный e-mail.",
    consent: "Чтобы продолжить, отметьте согласие.",
    notConnected: "Форма ещё не подключена (данные Supabase не заданы).",
    badKey: `Форма временно не работает (ключ не принят). Напишите нам по номеру ${PHONE_DISPLAY} — мы зарегистрируем вас вручную.`,
    duplicateFin: `Регистрация с этим FIN-кодом уже есть. Если у вас есть вопросы, напишите нам по номеру ${PHONE_DISPLAY}.`,
    closed: "Срок регистрации истёк или форма временно недоступна.",
    generic: "Не удалось отправить форму. Попробуйте ещё раз чуть позже.",
    network: `Не удалось подключиться к серверу. Проверьте интернет и попробуйте снова или напишите нам по номеру ${PHONE_DISPLAY}.`,
    genericWithPhone: `Не удалось отправить форму. Попробуйте ещё раз чуть позже или напишите нам по номеру ${PHONE_DISPLAY}.`,
  },
  summary: {
    label: "(Ваш выбор)",
    title: "AI Creator",
    subtitle: "2 месяца · 16 занятий + 8 LAB · Онлайн / Офлайн",
    monthlyRow: "Ежемесячный платёж",
    durationRow: "Длительность",
    durationValue: "2 месяца",
    paymentRow: "Оплата",
    paymentValue: "Помесячно",
    questionLabel: "Есть вопросы?",
  },
  success: {
    heading: "Регистрация принята",
    text: "Спасибо, {name}! Наша команда свяжется с вами по номеру {phone} и расскажет о дальнейших шагах.",
    priceLabel: "Зафиксированная цена:",
    perMonth: "/ мес",
  },
};

export const aiCreatorDetails: Widen<typeof azAiCreatorDetails> = {
  introLead: "Учим с нуля.",
  introText:
    "Опыт в программировании, дизайне или AI не нужен. С помощью Claude и AI-инструментов вы научитесь сами создавать нужные для работы изображения, видео, звук, постеры, сайты и автоматизации.",
  audienceLabel: "Для кого",
  audienceText:
    "Маркетологи, бизнес-аналитики, предприниматели, преподаватели, HR-специалисты, бухгалтеры, дизайнеры — все, кто хочет ускорить свою работу с помощью AI. Умение работать с Claude — новый навык, который уже нужен в любой профессии.",
  programLabel: "Программа",
  modules: [
    {
      number: "01",
      role: "Старт",
      title: "Знакомство с AI с нуля",
      description:
        "Работа с Claude, умение правильно ставить задачи (промпты), исследование и подготовка брифа в NotebookLM",
    },
    {
      number: "02",
      role: "Фотограф",
      title: "Создание изображений",
      description:
        "Text-to-image и image-to-image, работа с референсами, выбор кадра и света, редактирование изображений",
    },
    {
      number: "03",
      role: "Дизайнер постеров",
      title: "Постеры и визуалы для соцсетей",
      description:
        "Афиши, баннеры и карусели из созданных вами визуалов, сохранение фирменных цветов",
    },
    {
      number: "04",
      role: "Видеооператор",
      title: "Создание видео",
      description:
        "Image-to-video, сценарий и раскадровка, движение камеры, согласованность между клипами",
    },
    {
      number: "05",
      role: "Звукорежиссёр",
      title: "Озвучивание",
      description:
        "AI-голос и дубляж, озвучивание видео, добавление музыки и эффектов",
    },
    {
      number: "06",
      role: "Монтажёр",
      title: "Монтаж с помощью AI",
      description:
        "Нарезка, ритм, субтитры, кинетическая типографика, рекламные ролики на 15 и 30 секунд",
    },
    {
      number: "07",
      role: "Разработчик",
      title: "Своё приложение и лендинг",
      description:
        "Лендинг и простое приложение с помощью Claude без знания кода, публикация в интернете",
    },
    {
      number: "08",
      role: "Автоматизатор",
      title: "Автоматизация с Claude",
      description:
        "Как поручить Claude повторяющиеся задачи: отчёты, переписку, документы и обработку данных",
    },
  ],
  footerNote: "Подписка на Claude — от нас в подарок",
  footerCta: "Перейти к регистрации",
};

/**
 * `/ru/ai-creator` mətnləri. `aiPlan` bloku yoxdur: /ai-plan yalnız Azərbaycan dilindədir.
 * `{price}` → `AI_CREATOR_PRICE_AZN`, `{address}` → `contact.address` (rus ünvanı).
 */
export type AiCreatorPageCopy = Omit<Widen<typeof azAiCreatorPage>, "aiPlan">;

export const aiCreatorPage: AiCreatorPageCopy = {
  metaTitle: "AI Creator — курс по ИИ в Баку, 2 месяца | DesTech",
  metaDescription:
    "AI Creator: 2 месяца, 16 занятий + 8 LAB, онлайн и офлайн. Опыт в коде, дизайне и AI не нужен. {price} ₼ в месяц. Адрес: {address}.",
  h1: "AI Creator — курс по искусственному интеллекту",
  heroCta: "Перейти к регистрации",
  metaLabel: "Информация о курсе",
  answerLabel: "Коротко о курсе",
  answerText:
    "AI Creator — двухмесячный курс по искусственному интеллекту в Баку: 16 занятий и 8 LAB в формате онлайн или офлайн (адрес: {address}). Вы научитесь создавать изображения, видео, звук, постеры, сайты и автоматизации с помощью Claude и AI-инструментов. Курс подходит всем: опыт в программировании, дизайне или AI не нужен. Стоимость — {price} ₼ в месяц, оплата вносится за каждый месяц отдельно.",
  modulesHeading: "8 модулей, 8 ролей",
  priceLabel: "Стоимость в месяц",
  faqHeading: "Вопросы об AI Creator",
  faq: [
    {
      question: "Сколько длится курс AI Creator?",
      answer:
        "Курс длится 2 месяца (8 недель): 16 занятий и 8 LAB. Занятия проходят 2 раза в неделю, LAB — раз в неделю.",
    },
    {
      question: "Сколько стоит курс AI Creator?",
      answer:
        "Стоимость — {price} ₼ в месяц. Оплата вносится за каждый месяц отдельно.",
    },
    {
      question: "Занятия AI Creator проходят онлайн или офлайн?",
      answer: "Доступны оба формата: онлайн и офлайн. Адрес офлайн-занятий: {address}.",
    },
    {
      question:
        "Нужен ли для AI Creator опыт в программировании, дизайне или AI?",
      answer:
        "Нет. Курс учит с нуля: опыт в программировании, дизайне или AI не нужен. Присоединиться может любой, кто хочет ускорить работу с помощью AI: маркетологи, предприниматели, преподаватели, бухгалтеры, дизайнеры.",
    },
    {
      question: "Входит ли в курс AI Creator подписка на Claude?",
      answer: "Подписка на Claude — от нас в подарок.",
    },
  ],
  registerLabel: "Регистрация",
  homeLink: "На главную (на азербайджанском)",
};

/* ────────────────────────────── Formlar ────────────────────────────── */

const heardFromLabels: Record<
  (typeof azLeadSource.options)[number]["value"],
  string
> = {
  google: "Поиск в Google",
  ai: "ChatGPT или другой AI (Claude, Gemini, Perplexity)",
  instagram: "Instagram",
  facebook: "Facebook / реклама",
  friend: "Друзья или знакомые",
  other: "Другое",
};

/** `value`-lar AZ ilə EYNİDİR (bazaya yazılır), yalnız etiketlər rusca. */
export const leadSource: Widen<typeof azLeadSource> = {
  label: "Как вы о нас узнали?",
  optional: "(необязательно)",
  placeholder: "Выберите вариант",
  options: azLeadSource.options.map((o) => ({
    value: o.value,
    label: heardFromLabels[o.value],
  })),
};

export const apply: Widen<typeof azApply> = {
  id: "muraciet",
  label: "(09) Заявка",
  headingSoft: "Займите место",
  heading: "в следующей группе",
  statusPill: undefined,
  text: "Заполните форму — мы свяжемся с вами и расскажем о программе, расписании и формате.",
  whatsappCta: { label: "WhatsApp", href: contact.whatsapp },
  instagramCta: { label: "Instagram", href: contact.instagram },
  form: {
    nameLabel: "Имя и фамилия",
    phoneLabel: "Телефон",
    phonePlaceholder: "+994 __ ___ __ __",
    emailLabel: "E-mail",
    emailOptional: "(необязательно)",
    programLabel: "Программа",
    programPlaceholder: "Выберите программу",
    messageLabel: "Сообщение",
    messageOptional: "(необязательно)",
    submitLabel: "Отправить заявку",
  },
  /** `id` AZ ilə eynidir; `label` rusca. Select-in `value`-su (baza) komponentdə AZ `formOption`-dan alınır. */
  programOptions: programs.map((p) => ({
    id: p.id,
    label: `${p.title} — ${p.duration}`,
  })),
};

export const applyUi: Widen<typeof azApplyUi> = {
  sectionLabel: "Заявка",
  submitting: "Отправка…",
  honeypotLabel: "Веб-сайт",
};

export const leadMessages: Widen<typeof azLeadMessages> = {
  nameRequired: "Укажите имя и фамилию.",
  nameTooLong: "Имя слишком длинное.",
  phoneRequired: "Укажите номер телефона.",
  phoneFormat: "Введите номер в формате +994 55 590 36 95.",
  emailInvalid: "Похоже, e-mail указан с ошибкой.",
  honeypotSuccess: "Заявка принята.",
  formError: "Проверьте форму: некоторые поля заполнены неверно.",
  sendError:
    "Не удалось отправить заявку. Попробуйте ещё раз чуть позже или напишите нам в WhatsApp.",
  success: "Заявка принята. Мы скоро свяжемся с вами.",
};

export const faqSection: Widen<typeof azFaqSection> = {
  id: "faq",
  label: "(08) Вопросы",
  headingSoft: "Частые",
  heading: "вопросы",
  helpText: "Не нашли ответ?",
  helpCta: { label: "Напишите нам", href: "#muraciet" },
};

/* ────────────────────────────── Müəllimlər ────────────────────────────── */

export const teachersSection: Widen<typeof azTeachersSection> = {
  id: "muellimler",
  label: "(04) Преподаватели",
  sectionName: "Преподаватели",
  headingSoft: "Учитесь у практикующих",
  heading: "дизайнеров",
  intro:
    "Наши преподаватели работают над реальными проектами — решения, которые вы разбираете на занятиях, основаны на опыте индустрии.",
  prevLabel: "Предыдущий преподаватель",
  nextLabel: "Следующий преподаватель",
};

const teacherTexts: Record<
  string,
  Pick<Teacher, "bio" | "name" | "role" | "badge" | "imageAlt">
> = {
  "solmaz-rzayeva": {
    bio: "Солмаз Рзаева — основательница DesTech, 10 лет работает в графическом и UX/UI-дизайне. Её философия: «Мы воспитываем не человека, который знает программы Adobe, а дизайнера, который умеет обосновать композицию, типографику и цвет, читает бриф и решает проблему».",
    name: "Солмаз Рзаева",
    role: "Графический и UX/UI-дизайнер",
    badge: "Основательница",
    imageAlt: "Солмаз Рзаева — графический и UX/UI-дизайнер",
  },
  "resad-ehmed": {
    bio: "Рашад Ахмед — моушн-дизайнер с 10-летним опытом. Преподаёт моушн-дизайн в DesTech.",
    name: "Рашад Ахмед",
    role: "Моушн-дизайнер · 10 лет",
    badge: "Моушн-дизайн",
    imageAlt: "Рашад Ахмед — моушн-дизайнер",
  },
};

export const teachers: Teacher[] = azTeachers.map((t) => {
  const text = teacherTexts[t.slug];
  if (!text) throw new Error(`Rus mətni yoxdur: müəllim ${t.slug}`);
  return { ...t, ...text };
});

/* ────────────────────────────── Footer ────────────────────────────── */

export const footer: Widen<typeof azFooter> = {
  tagline: "Дизайн-академия, которая готовит дизайнеров и объединяет их.",
  navAriaLabel: "Страницы",
  pageLabel: "(Страницы)",
  pageLinks: [
    ...programs.map((p) => ({ label: courseName(p), href: programHref(p) })),
    { label: aiCreator.title, href: aiCreatorPagePath },
    // Ana səhifə yalnız Azərbaycan dilindədir.
    { label: "Главная (на азербайджанском)", href: "/" },
  ],
  contactLabel: "(Контакты)",
  contactLinks: [
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: contact.whatsapp },
    { label: contact.phoneLabel, href: contact.phoneHref },
  ],
  address: contact.address,
  copyright: "(2026) © DesTech",
  city: contact.city,
  wordmark: "DesTech",
};

/* ────────────────────────────── llms.txt ────────────────────────────── */

/** `/llms.txt`-dəki "## На русском" bölməsinin giriş sətri. */
export const llmsRuIntro =
  "Русские версии страниц курсов DesTech (Баку). Остальные страницы сайта — на азербайджанском.";
