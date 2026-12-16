/**
 * DesTech landing — bütün məzmun.
 * Mənbə: design/landing-reference.html. Mətnlər dəyişdirilməyib.
 *
 * Komponentlərə mətn yazma — hər şey buradan oxunur (CLAUDE.md → Kod qaydaları).
 * Köşəli mötərizədəki yerlər ([Saat] · [Məkan], [Tələbə adı], …)
 * referansdakı doldurulmamış sahələrdir — launch-dan əvvəl əvəz olunmalıdır.
 */

/* ────────────────────────────── Tiplər ────────────────────────────── */

/** Tailwind theme-dəki rəng token adları (src/app/globals.css → @theme). */
export type ColorToken =
  "pink" | "yellow" | "indigo" | "cobalt" | "lime" | "ink" | "paper";

export type ProgramId = "qrafik" | "motion" | "uxui";

export interface NavLink {
  label: string;
  href: string;
}

export interface ProgramTheme {
  /** Kart və drawer başlığının fonu. */
  bg: ColorToken;
  /** Drawer başlığındakı mətn (pink üzərində ink — referansdakı kimi). */
  fg: ColorToken;
  /** Kart başlığı — pink üzərində ağ (24px+ olduğu üçün keçir). */
  cardTitleFg: ColorToken;
  /** Kart təsviri — pink üzərində kiçik ağ mətn keçmir, ona görə ink. */
  cardBodyFg: ColorToken;
  /** Modul nömrələri və kiçik vurğular. */
  accent: ColorToken;
  /** Drawer başlığının küncündəki 3D kürənin əsas rəngi. */
  orb: ColorToken;
}

/** "(a) Kimin üçündür" kartı. */
export interface ProgramAudience {
  title: string;
  description: string;
}

/** "(c) Tədris planı" sətri. */
export interface ProgramModule {
  /** "01" … "08" — Unbounded ilə göstərilir. */
  number: string;
  title: string;
  description: string;
}

export interface Program {
  id: ProgramId;
  /**
   * Kurs səhifəsinin URL-i: `/${slug}` (Faza 2). `src/app/(az)/<slug>/` qovluğunun adı ilə eyni olmalıdır.
   * Dəyişsə qovluğu da dəyiş və köhnə URL üçün redirect qoy.
   */
  slug: string;
  /** Kart və drawer başlığı. */
  title: string;
  /** Kartda başlıq sətirlərə bölünür (referansda <br>). */
  titleLines: string[];
  /** Kart üzərindəki qısa təsvir. */
  cardDescription: string;
  /** Kart üzərindəki chip-lər. */
  cardChips: string[];
  /** Kart plitəsinin küncündəki qiymət nişanı. */
  price: string;
  theme: ProgramTheme;

  /* ── Drawer (detal paneli) ── */
  /** Drawer başlığındakı chip-lər. */
  chips: string[];
  summary: string;
  duration: string;
  format: string;
  payment: string;
  /** "8 modul" — tədris planı başlığının sağında. */
  moduleCount: string;
  /** Növbəti qrupun başlama tarixi (sticky altlıqda). Könüllü — boşdursa göstərilmir. */
  next?: string;
  audience: ProgramAudience[];
  outcomes: string[];
  modules: ProgramModule[];
  tools: string[];
  final: string;
  /** Müraciət formundakı select seçimi. */
  formOption: string;
}

export interface Teacher {
  /** URL slug: /muellimler/<slug>. Qovluq adı da eyni olmalıdır (src/app/muellimler/<slug>). */
  slug: string;
  /** Dərs dediyi proqramlar (müəllim → kurs əlaqəsinin tək mənbəyi). AI Creator-da müəllim göstərilmir. */
  programs: ProgramId[];
  /** Müəllim səhifəsi üçün qısa bio — yalnız saytda təsdiqlənmiş faktlar. */
  bio: string;
  name: string;
  role: string;
  /** Fotonun üstündəki chip. */
  badge: string;
  image: string;
  imageAlt: string;
  /** object-position — portretin kadrlanması. */
  imagePosition: string;
}

export interface Testimonial {
  /** Sitatın sakit (web-text-soft) hissəsi. */
  lead: string;
  text: string;
  name: string;
  meta: string;
  /** Avatar dairəsinin rəngi. */
  color: ColorToken;
}

export interface FaqItem {
  /** "01" … "06". */
  number: string;
  question: string;
  answer: string;
}

/** Bento rəqəm kartı (Necə oxuyursan). */
export interface StatCard {
  /** Unbounded ilə: "2×", "100%", "LAB", "1:1". */
  value: string;
  /** Rəqəmin sağındakı meta — drawer-dəki kiçik kartlarda yoxdur. */
  label?: string;
  description: string;
  /** Yalnız LAB kartı limedir; qalanları ağ səth. */
  highlight?: boolean;
}

/**
 * Mozaika plitəsi.
 *
 * Real iş əlavə etmək üçün sadəcə `image` yaz — şəkil avtomatik placeholder-i
 * əvəz edir. `fill` və `placeholder` yalnız şəkil olmayanda işlənir.
 */
export interface WorkTile {
  /**
   * İşin adı, məs. "Bakı Dizayn Həftəsi posteri".
   * Həm plitənin üstündə görünür, həm də şəklin alt mətni kimi işlənir,
   * ona görə təsviredici olsun.
   */
  caption: string;
  /** Filter teqi — "Qrafik" və ya "Motion" düyməsinə görə süzülür. */
  tag: "Qrafik" | "Motion";
  /** 12 sütunlu grid-də plitənin eni: 3, 5, 6 və ya 7. */
  span: 3 | 5 | 6 | 7;
  /** `lg` ≈ 440px hündürlük, `sm` ≈ 280px. */
  size: "lg" | "sm";
  /** Açıq şəkildə açıq şüşə, tünd şəkildə tünd şüşə ad lövhəsi. */
  captionGlass: "light" | "dark";

  /** Şəklin yolu, məs. "/images/works/poster-aysel.jpg". */
  image?: string;
  /** Şəklin kadrlanması, məs. "center 30%". Default: mərkəz. */
  imagePosition?: string;

  /* ── Yalnız şəkil YOXDURSA ── */
  /** Placeholder plitənin fonu. */
  fill?: ColorToken | "stripe";
  /** Placeholder üzərindəki dekorativ forma. */
  placeholder?: "poster" | "logo" | "motion";
}

/* ────────────────────────────── Ümumi ────────────────────────────── */

export const site = {
  name: "DesTech",
  locale: "az",
  title: "DesTech — Qrafik dizayn, AI və UX/UI kursları Bakıda",
  /** Meta description, OG və JSON-LD üçün — axtarış sözləri (qrafik dizayn, AI, UX/UI, Bakı) daxildir. */
  description:
    "Bakıda qrafik dizayn, AI Creator (süni intellekt), motion və UX/UI dizayn kursları. Sıfırdan, canlı dərslər, real layihələr. Cəfərov Qardaşları 16.",
} as const;

export const contact = {
  address: "Cəfərov Qardaşları 16, Bakı",
  city: "Bakı, Azərbaycan",
  phoneLabel: "055 590 36 95",
  phoneHref: "tel:+994555903695",
  whatsapp: "https://wa.me/994555903695",
  instagram: "https://instagram.com/destechcom",
  instagramHandle: "@destechcom",
  /** TODO: real link gələndə əvəz et (CLAUDE.md → Açıq qalanlar). */
  whatsappCommunity: "[WHATSAPP_COMMUNITY_LINK]",
} as const;

/** Bütün səhifələrdə təkrarlanan kiçik mətnlər. */
export const pageChrome = {
  skipLink: "Əsas məzmuna keç",
  breadcrumbAriaLabel: "Səhifə yolu",
  breadcrumbHome: "Ana səhifə",
  /** Qiymətin yanındakı vahid: "120 ₼ /ay". */
  perMonth: "/ay",
} as const;

/* ────────────────────────────── Naviqasiya ────────────────────────────── */

export const navLinks: NavLink[] = [
  { label: "Proqramlar", href: "/#proqramlar" },
  { label: "Tələbə işləri", href: "/#isler" },
  { label: "Müəllimlər", href: "/#muellimler" },
  { label: "Community", href: "/#community" },
  { label: "Suallar", href: "/#faq" },
];

export const nav = {
  ariaLabel: "Əsas naviqasiya",
  cta: { label: "Müraciət et", href: "#muraciet" },
  menuOpenLabel: "Menyunu aç",
  menuCloseLabel: "Menyunu bağla",
} as const;

/* ────────────────────────────── Hero ────────────────────────────── */

export const hero = {
  badge: "Onlayn və oflayn",
  titleLines: ["Designer kimi", "düşünməyi öyrən."],
  subtitle:
    "Bakıda qrafik, motion, UX/UI dizayn və AI Creator proqramları — nəzəriyyə, vizual zövq və real layihələrlə.",
  primaryCta: { label: "Müraciət et", href: "#muraciet" },
  secondaryCta: { label: "Proqramlara bax", href: "#proqramlar" },
  image: "/images/hero-banner.jpg",
  imageAlt: "DesTech tələbələri birlikdə layihə üzərində işləyir",
  /** Hero üzərindəki şüşə kart. */
  nextGroup: {
    label: "Növbəti qrup",
    badge: "4 ay",
    program: "Qrafik dizayn",
    startLabel: "Başlanğıc",
    /** Könüllü: tarix yazılanda Başlanğıc sətri görünür. */
    startDate: undefined as string | undefined,
    cta: { label: "Yerini ayır", href: "#muraciet" },
  },
} as const;

/* ────────────────────────────── Bəyanat + loqolar ────────────────────────────── */

export const statement = {
  /** İki tonlu paraqraf: sakit hissə + əsas hissə. */
  lead: "Sadəcə proqramı öyrətmirik —",
  text: "designer kimi görməyi, düşünməyi və qərar verməyi öyrədirik. Nəzəriyyə, vizual zövq və real layihələrlə.",
  primaryCta: { label: "Müraciət et", href: "#muraciet" },
  secondaryCta: { label: "Proqramlara bax", href: "#proqramlar" },
  logosLabel: "Məzunlarımız bu komandalarda işləyir",
  /** TODO: SVG loqolar gələnə qədər mətn (CLAUDE.md → Açıq qalanlar). */
  logos: [
    "Paşa Bank",
    "Sinteks",
    "Dövlət Reklam Agentliyi",
    "AzInTelecom",
    "Okee Agency",
    "Soliton",
  ],
} as const;

/* ────────────────────────────── AI Creator banneri ────────────────────────────── */

/**
 * AI Creator — yeni proqram. Hero-dan sonra, proqramlar bölməsindən əvvəl
 * banner + modal (ətraflı məlumat və qeydiyyat).
 * Mənbə: `ai-creator-banner.html`. Mətnlər dəyişdirilməyib.
 *
 * Qiymət sabitdir (120 ₼/ay) — bax `src/lib/aiCreatorPrice.ts`. Tarix yoxdur.
 */
export const aiCreator = {
  id: "ai-creator",
  /** AI Creator-un ayrıca səhifəsi (Faza 2). Qeydiyyat formu bu səhifədədir. */
  pagePath: "/ai-creator",
  /**
   * KÖHNƏ qeydiyyat hash-i (reklam və Instagram bio linkləri:
   * `/#ai-creator-qeydiyyat`). Ana səhifədə bu hash görünəndə
   * `registerHref`-ə yönləndirilir (`AiCreatorHashRedirect`). Silmə.
   */
  hashRegister: "#ai-creator-qeydiyyat",
  /** Qeydiyyat bölməsinin id-si — `/ai-creator` səhifəsində. */
  registerId: "qeydiyyat",
  /** Banner və köhnə linklərin getdiyi ünvan. */
  registerHref: "/ai-creator#qeydiyyat",

  statusOpen: "Qeydiyyat açıqdır",
  statusClosed: "Qeydiyyat bağlanıb",
  chip: "Yeni proqram",
  title: "AI Creator",
  mottoSoft: "Tək nəfərlik",
  motto: "böyük komanda.",
  meta: ["16 dərs · həftədə 2 dərs + LAB", "Online / Offline"],

  /**
   * Banner-dəki orbit: mərkəzdə "Sən", ətrafında 8 rol.
   * `x` / `y` piksellə mərkəzdən sapmadır, `rotate` dərəcədir —
   * referansdakı `nth-child` transform-larının eynisi.
   */
  youLabel: "Sən",
  youValue: "= 8 rol",
  orbitLabel: "Kursda öyrənəcəyin 8 rol",
  roles: [
    { label: "Araşdırmaçı", x: 0, y: -165, rotate: -3 },
    { label: "Fotoqraf", x: 124, y: -117, rotate: 4 },
    { label: "Tipoqraf", x: 172, y: 0, rotate: -4 },
    { label: "Brend dizayner", x: 124, y: 117, rotate: 3 },
    { label: "Video operator", x: 0, y: 167, rotate: -2 },
    { label: "Montajçı", x: -124, y: 117, rotate: -5 },
    { label: "Veb developer", x: -168, y: 0, rotate: 3 },
    { label: "Əməliyyat meneceri", x: -110, y: -117, rotate: -4 },
  ],

  gotoRegister: "Qeydiyyata keç",

  intro: {
    leadSoft: "Bir alət öyrətmirik —",
    lead: "istənilən AI ilə işləməyin metodunu öyrədirik.",
    text: "Araşdırmadan reklam çarxına, pitch deck-dən landing page-ə qədər bütöv komandanın işini tək görməyi öyrən. Photoshop, Illustrator, Figma və ya After Effects bilmək lazım deyil.",
  },
  /** `numeric: true` → Unbounded şrifti (yalnız rəqəm və tarix). */
  facts: [
    { value: "2 ay", description: "8 həftə · 16 dərs", numeric: true },
    {
      value: "8 LAB",
      description: "Hər həftə “AI vs Art Director” crit-i",
      numeric: true,
    },
    {
      value: "Online / Offline",
      description: "Bakı, Cəfərov Qardaşları 16",
      numeric: false,
    },
  ],

  audienceLabel: "(01) Kimlər üçündür",
  audienceHeading:
    "Komandası olmayan, amma komanda qədər iş görməli olanlar üçün.",
  audience: [
    {
      title: "Sahibkarlar",
      description: "Brendinin vizualını və reklamını özün hazırla.",
    },
    {
      title: "Freelancer-lər",
      description: "Xidmətlərinin sayını artır, sifarişi sürətlə təhvil ver.",
    },
    {
      title: "Marketoloqlar",
      description: "Kampaniyanı ideyadan çarxa qədər tək qur.",
    },
    {
      title: "SMM mütəxəssisləri",
      description: "Post, carousel və reels-i keyfiyyəti itirmədən hazırla.",
    },
    {
      title: "Content creator-lar",
      description: "Öz kontent istehsalını sistemə çevir.",
    },
  ],

  weeksLabel: "(02) Nə öyrənəcəksən",
  weeksHeading: "8 həftə — 8 rol.",
  weeksHeadingSoft: "Hər həftə komandanın bir üzvünü özündə yaradırsan.",
  weeks: [
    {
      number: "01",
      role: "Araşdırmaçı",
      title: "Görmək və araşdırmaq",
      description:
        "NotebookLM, brief yazmaq, yaxşı vizualı pisdən ayırmaq: iyerarxiya, Gestalt, kontrast",
    },
    {
      number: "02",
      role: "Fotoqraf",
      title: "Text-to-image və image-to-image",
      description:
        "Kompozisiya, kadr dili, işıq, promptun anatomiyası, referansla işləmək və şəkli redaktə etmək",
    },
    {
      number: "03",
      role: "Tipoqraf",
      title: "Tipoqrafiyanın əsasları: mesajı düzgün ötürmək",
      description:
        "Şrift seçimi və cütləşdirmə, oxunaqlıq, iyerarxiya, ritm, ə, ş, ğ xətalarının həlli",
    },
    {
      number: "04",
      role: "Brend dizayner",
      title: "Rəng və brend tutarlılığı",
      description:
        "Itten və Albers kontrastları, brend palitrası, mini brand kit",
    },
    {
      number: "05",
      role: "Video operator",
      title: "Image-to-video",
      description:
        "Ssenari, storyboard, kamera hərəkəti, kliplər arasında tutarlılıq",
    },
    {
      number: "06",
      role: "Montajçı",
      title: "Motion video",
      description:
        "Timing, ritm, kinetik tipografiya, CapCut-da 15 və 30 saniyəlik reklam çarxı",
    },
    {
      number: "07",
      role: "Təqdimatçı və veb developer",
      title: "Pitch deck və landing page",
      description: "Presentation AI, vibe coding ilə canlı landing page",
    },
    {
      number: "08",
      role: "Əməliyyat meneceri",
      title: "Avtomatlaşdırma və final",
      description:
        "Şəxsi AI assistent, Make / Zapier ssenariləri, solo biznes əsasları, açıq crit gecəsi",
    },
  ],

  outcomeLabel: "(03) Kursun sonunda",
  outcomeHeading: "8 həftədən sonra sən —",
  outcomeHeadingAccent: "tək nəfərlik böyük komanda.",
  outcomeText:
    "Hər həftəki LAB-da AI-ın verdiyi variantlardan birini seçir və onu dizayn prinsipi ilə əsaslandırırsan. Prompt yazan yox, AI-ı idarə edən olursan.",
  checks: [
    "8 fərqli sahədən işlə dolu portfolio",
    "Post seriyası, reklam çarxı və landing page-i birləşdirən final kampaniya",
    "Öz şəxsi AI assistentin və işləyən 1 avtomatlaşdırma",
  ],
  /** Son bənd iki sətirdir: ikinci sətir lime rəngdə vurğulanır. */
  checkMethod: {
    text: "İstənilən yeni AI alətinə tətbiq edə biləcəyin metod:",
    accent: "məqsəd → referans → istehsal → crit → təkmilləşdirmə → sistem",
  },

  form: {
    heading: "Qeydiyyat",
    text: "Formu doldur, komandamız səninlə əlaqə saxlayıb növbəti addımları desin.",
    nameLabel: "Ad və soyad",
    namePlaceholder: "Məs: Aysel Məmmədova",
    phoneLabel: "Əlaqə nömrəsi",
    phonePrefix: "+994",
    phonePlaceholder: "50 123 45 67",
    finLabel: "FİN kod",
    finPlaceholder: "Məs: 5ABC12D",
    finHelp: "Şəxsiyyət vəsiqəsindəki 7 simvollu kod",
    emailLabel: "E-poçt",
    emailPlaceholder: "ad@mail.com",
    consent:
      "Məlumatlarımın yalnız qeydiyyat məqsədilə emal olunmasına razıyam.",
    submitLabel: "Qeydiyyatdan keç",
    submittingLabel: "Göndərilir…",
  },
  errors: {
    name: "Ad və soyadını tam yaz.",
    phone: "Nömrəni 9 rəqəmlə yaz: 50 123 45 67.",
    fin: "FİN kod 7 simvoldur: hərf və rəqəm.",
    email: "Düzgün e-poçt ünvanı yaz.",
    consent: "Davam etmək üçün razılıq ver.",
    notConnected: "Forma hələ qoşulmayıb (Supabase məlumatları boşdur).",
    /** HTTP 401 — konfiqurasiya xətası, istifadəçinin günahı deyil. */
    badKey:
      "Forma müvəqqəti işləmir (açar qəbul edilmədi). +994 55 590 36 95 nömrəsinə yaz, qeydiyyatını əl ilə aparaq.",
    duplicateFin:
      "Bu FİN kodla artıq qeydiyyat var. Sualın varsa, +994 55 590 36 95 nömrəsinə yaz.",
    closed: "Qeydiyyat müddəti bitib və ya forma müvəqqəti əlçatan deyil.",
    generic: "Göndərmək alınmadı. Bir az sonra yenidən yoxla.",
    /**
     * Şəbəkə xətası: sorğu serverə ümumiyyətlə çatmadı (brauzer `Load failed`
     * və ya `Failed to fetch` verir). İstifadəçiyə brauzerin xam ingilis
     * mesajını göstərmirik — nə baş verdiyini anlamır və nömrəni itirir.
     */
    network:
      "Serverə qoşulmaq alınmadı. İnterneti yoxla və yenidən cəhd et, ya da +994 55 590 36 95 nömrəsinə yaz.",
    genericWithPhone:
      "Göndərmək alınmadı. Bir az sonra yenidən yoxla və ya +994 55 590 36 95 nömrəsinə yaz.",
  },
  summary: {
    label: "(Seçimin)",
    title: "AI Creator",
    subtitle: "2 ay · 16 dərs + 8 LAB · Online / Offline",
    monthlyRow: "Aylıq ödəniş",
    durationRow: "Müddət",
    durationValue: "2 ay",
    paymentRow: "Ödəniş",
    paymentValue: "Hər ay ayrıca",
    questionLabel: "Sualın var?",
  },
  success: {
    heading: "Qeydiyyatın qəbul olundu",
    /** `{name}` və `{phone}` göndərilən məlumatla əvəz olunur. */
    text: "Təşəkkürlər, {name}! Komandamız {phone} nömrəsi ilə əlaqə saxlayıb növbəti addımları deyəcək.",
    priceLabel: "Qeydə alınan qiymət:",
    /** Qiymətin yanındakı vahid: "120 ₼ / ay". */
    perMonth: "/ ay",
  },
} as const;

/* ────────────────────────────── Proqramlar ────────────────────────────── */

export const programsSection = {
  id: "proqramlar",
  label: "(01) Tədris proqramları",
  headingSoft: "Üç proqram.",
  heading: "Bir düşüncə sistemi.",
  detailsLabel: "Ətraflı",
} as const;

/** Drawer-dəki bölmə etiketləri — hər üç proqram üçün eynidir. */
export const programDetailLabels = {
  durationLabel: "Müddət",
  formatLabel: "Format",
  paymentLabel: "Ödəniş",
  audience: "(a) Kimin üçündür",
  outcomes: "(b) Kursun sonunda bacaracaqsan",
  curriculum: "(c) Tədris planı",
  tools: "(d) Alətlər",
  howYouStudy: "(e) Necə oxuyursan",
  final: "(f) Final layihə və diplom",
  nextGroup: "Növbəti qrup",
} as const;

/** "(e) Necə oxuyursan" — drawer içindəki dörd kiçik kart. */
export const studyFormat: StatCard[] = [
  { value: "2×2", description: "Həftədə 2 canlı dərs, hər biri 2 saat" },
  { value: "REC", description: "Hər dərsin yazısı və PDF-i Classroom-da" },
  {
    value: "LAB",
    description: "Həftəlik əlavə praktika saatı",
    highlight: true,
  },
  { value: "1:1", description: "Dərsdənkənar mentor dəstəyi" },
];

export const programs: Program[] = [
  {
    id: "qrafik",
    slug: "qrafik-dizayn-kursu",
    title: "Qrafik dizayn",
    titleLines: ["Qrafik", "dizayn"],
    cardDescription:
      "Kompozisiya, tipoqrafiya, rəng və konsepsiya — vizual düşüncənin təməli.",
    cardChips: ["4 ay", "Sıfırdan"],
    price: "250 ₼ / ay",
    theme: {
      bg: "pink",
      fg: "ink",
      cardTitleFg: "paper",
      cardBodyFg: "ink",
      accent: "pink",
      orb: "yellow",
    },

    chips: ["4 ay", "Sıfırdan", "Onlayn · Oflayn"],
    summary:
      "Vizual dilin əsaslarından brend identikasına qədər — proqramı yox, dizayn qərarı verməyi öyrənirsən. Hər modul real tapşırıqla bitir.",
    duration: "4 ay",
    format: "Onlayn · Oflayn",
    payment: "250 ₼ / ay",
    moduleCount: "8 modul",
    audience: [
      {
        title: "Sıfırdan başlayanlar",
        description:
          "Dizayn təcrübəsi tələb olunmur — yalnız kompüter və maraq.",
      },
      {
        title: "Karyera dəyişənlər",
        description:
          "Marketinq, memarlıq və ya başqa sahədən dizayna keçmək istəyənlər.",
      },
      {
        title: "SMM və marketoloqlar",
        description:
          "Vizualları özü hazırlamaq və brief-i düzgün qurmaq istəyənlər.",
      },
    ],
    outcomes: [
      "Kompozisiya, rəng və tipoqrafiya qərarlarını əsaslandırmaq",
      "Grid sistemləri ilə səliqəli, oxunaqlı maketlər qurmaq",
      "Loqo və tam vizual identika sistemi hazırlamaq",
      "Sosial media üçün ardıcıl post seriyaları dizayn etmək",
      "AI alətlərini araşdırma və ideya mərhələsində köməkçi kimi istifadə etmək",
      "Case study formatında portfolio təqdim etmək",
    ],
    modules: [
      {
        number: "01",
        title: "Vizual dilin əsasları",
        description:
          "Nöqtə, xətt, forma, Gestalt prinsipləri; Illustrator-da vektor qrafika.",
      },
      {
        number: "02",
        title: "Rəng nəzəriyyəsi",
        description:
          "Itten və Albers yanaşması, kontrast, palitra qurmaq və rəngin mənası.",
      },
      {
        number: "03",
        title: "Tipoqrafiya və iyerarxiya",
        description:
          "Şrift seçimi və cütləşdirmə, Azərbaycan hərfləri ilə işləmək, oxunaqlılıq.",
      },
      {
        number: "04",
        title: "Kompozisiya və grid sistemləri",
        description: "İsveçrə üslubu, modul grid, poster və nəşr maketləri.",
      },
      {
        number: "05",
        title: "Foto və manipulyasiya",
        description:
          "Photoshop-da retuş, kollaj, işıq-kölgə; AI ilə şəkil redaktəsi.",
      },
      {
        number: "06",
        title: "Rəqəmsal dizayn: sosial media",
        description:
          "Figma-da post seriyası, karusel və brend kit; platforma qaydaları.",
      },
      {
        number: "07",
        title: "Brendinq",
        description: "Brend araşdırması, loqo, identika sistemi və brendbuk.",
      },
      {
        number: "08",
        title: "Portfolio və final layihə",
        description: "İşlərin seçimi, case study yazmaq, Behance və təqdimat.",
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
      "Kursun sonunda real brief əsasında brend identika layihəsi hazırlayır və müdafiə edirsən. Tapşırıqları və final layihəni uğurla təqdim edən tələbəyə DesTech diplomu verilir.",
    formOption: "Qrafik dizayn — 4 ay",
  },

  {
    id: "motion",
    slug: "motion-dizayn-kursu",
    title: "Motion dizayn",
    titleLines: ["Motion", "dizayn"],
    cardDescription:
      "Statik dizaynını hərəkətə gətir. Qrafik dizaynla tanış olanlar üçün.",
    cardChips: ["4 ay", "Dizaynerlər üçün"],
    price: "250 ₼ / ay",
    theme: {
      bg: "yellow",
      fg: "ink",
      cardTitleFg: "ink",
      cardBodyFg: "ink",
      accent: "cobalt",
      orb: "cobalt",
    },

    chips: ["4 ay", "Dizaynerlər üçün", "Onlayn · Oflayn"],
    summary:
      "Statik dizaynı hərəkətə gətir: zaman, ritm və keçidlərlə hekayə danışmağı öyrən. Qrafik dizayn biliyi olanlar üçün.",
    duration: "4 ay",
    format: "Onlayn · Oflayn",
    payment: "250 ₼ / ay",
    moduleCount: "8 modul",
    audience: [
      {
        title: "Qrafik dizaynerlər",
        description:
          "İşlərinə hərəkət əlavə edib xidmətlərini genişləndirmək istəyənlər.",
      },
      {
        title: "SMM dizaynerləri",
        description:
          "Reels, story və reklam üçün animasiyalı kontent hazırlayanlar.",
      },
      {
        title: "DesTech məzunları",
        description:
          "Qrafik dizayn proqramından sonra növbəti addım atmaq istəyənlər.",
      },
    ],
    outcomes: [
      "Animasiyanın 12 prinsipini öz işlərində tətbiq etmək",
      "After Effects-də keyframe, easing və graph editor ilə sərbəst işləmək",
      "Kinetik tipoqrafiya və loqo animasiyası hazırlamaq",
      "Brend üçün hərəkət dili (motion guideline) qurmaq",
      "Sosial media formatları üçün səslə sinxron video hazırlamaq",
      "Showreel yığıb portfolioya əlavə etmək",
    ],
    modules: [
      {
        number: "01",
        title: "Hərəkətin prinsipləri",
        description: "Animasiyanın 12 prinsipi, zaman, ritm və easing məntiqi.",
      },
      {
        number: "02",
        title: "After Effects əsasları",
        description: "Layer, keyframe, graph editor, kompozisiya qurmaq.",
      },
      {
        number: "03",
        title: "Forma animasiyası",
        description: "Shape layer, mask, matte və trim path ilə işləmək.",
      },
      {
        number: "04",
        title: "Kinetik tipoqrafiya",
        description: "Mətnin hərəkəti, ritm, oxunaqlılıq və səslə sinxron.",
      },
      {
        number: "05",
        title: "Loqo animasiyası və brend hərəkəti",
        description: "Loqo reveal, brendin hərəkət dili və motion guideline.",
      },
      {
        number: "06",
        title: "Sosial media üçün motion",
        description:
          "Reels, story və reklam formatları; Premiere Pro-da montaj.",
      },
      {
        number: "07",
        title: "AI və motion",
        description:
          "AI ilə asset və video generasiyası, iş axınını sürətləndirmək.",
      },
      {
        number: "08",
        title: "Showreel və final layihə",
        description: "İşlərin seçimi, showreel montajı və təqdimat.",
      },
    ],
    tools: [
      "After Effects",
      "Premiere Pro",
      "Illustrator",
      "Figma",
      "AI video alətləri",
    ],
    final:
      "Kursun sonunda bir brend üçün tam motion paketi (loqo animasiyası, sosial media videoları) hazırlayır və showreel yığırsan. Uğurla müdafiə edənə DesTech diplomu verilir.",
    formOption: "Motion dizayn — 4 ay",
  },

  {
    id: "uxui",
    slug: "ux-ui-dizayn-kursu",
    title: "UX/UI dizayn",
    titleLines: ["UX/UI dizayn"],
    cardDescription:
      "İstifadəçini anlamaqdan prototipə qədər — tədqiqat, wireframe və interfeys dizaynı.",
    cardChips: ["4 ay", "Sıfırdan"],
    price: "250 ₼ / ay",
    theme: {
      bg: "indigo",
      fg: "paper",
      cardTitleFg: "paper",
      cardBodyFg: "paper",
      accent: "indigo",
      orb: "lime",
    },

    chips: ["4 ay", "Sıfırdan", "Onlayn · Oflayn"],
    summary:
      "İstifadəçini anlamaqdan hazır interfeysə qədər rəqəmsal məhsul dizaynının bütün prosesi — AI alətləri iş axınına daxil edilməklə.",
    duration: "4 ay",
    format: "Onlayn · Oflayn",
    payment: "250 ₼ / ay",
    moduleCount: "8 modul",
    audience: [
      {
        title: "Sıfırdan başlayanlar",
        description:
          "Rəsm bacarığı tələb olunmur — kurs dizayn düşüncəsi üzərindədir.",
      },
      {
        title: "Qrafik dizaynerlər",
        description: "Rəqəmsal məhsul dizaynına keçmək istəyənlər.",
      },
      {
        title: "Məhsul komandaları",
        description:
          "Dizayn tələblərini düzgün qurmaq istəyən menecer və sahibkarlar.",
      },
    ],
    outcomes: [
      "Brief-i oxuyub istifadəçi araşdırması planlamaq və aparmaq",
      "User flow, wireframe və informasiya arxitekturası qurmaq",
      "Figma-da auto layout, komponent və variantlarla peşəkar işləmək",
      "Veb və mobil tətbiq üçün tam UI dizayn hazırlamaq",
      "Token və variable-larla dizayn sistemi qurmaq",
      "Prototip yığıb istifadəçi testi aparmaq və developer-ə ötürmək",
    ],
    modules: [
      {
        number: "01",
        title: "UX və dizayn düşüncəsi",
        description:
          "Design thinking, problemi düzgün təyin etmək, brief-i oxumaq.",
      },
      {
        number: "02",
        title: "İstifadəçi araşdırması",
        description:
          "Müsahibə, persona, araşdırma planı; AI ilə nəticələrin təhlili.",
      },
      {
        number: "03",
        title: "İnformasiya arxitekturası",
        description: "User flow, sayt xəritəsi, wireframe.",
      },
      {
        number: "04",
        title: "Figma peşəkar səviyyədə",
        description:
          "Auto layout, komponentlər, variantlar, iş faylının strukturu.",
      },
      {
        number: "05",
        title: "UI dizayn",
        description:
          "İnterfeysdə tipoqrafiya, rəng, grid; veb və mobil ekranlar.",
      },
      {
        number: "06",
        title: "Dizayn sistemləri",
        description: "Token, variable, komponent kitabxanası.",
      },
      {
        number: "07",
        title: "Prototip və test",
        description: "İnteraktiv prototip, istifadəçi testi və iterasiya.",
      },
      {
        number: "08",
        title: "Handoff, portfolio və final layihə",
        description: "Developer-ə ötürmə, case study və portfolio təqdimatı.",
      },
    ],
    tools: ["Figma", "FigJam", "AI alətləri", "Maze / usability test"],
    final:
      "Kursun sonunda real problem üzərində tam məhsul layihəsi — araşdırmadan prototipə qədər — hazırlayıb case study kimi təqdim edirsən. Uğurla müdafiə edənə DesTech diplomu verilir.",
    formOption: "UX/UI dizayn — 4 ay",
  },
];

/* ────────────────────────────── Kurs səhifələri (Faza 2) ────────────────────────────── */

/** Mətnin ilk cümləsi (nöqtəyə qədər). Nöqtə yoxdursa mətn olduğu kimi qaytarılır. */
function firstSentence(text: string): string {
  const match = text.match(/^.*?\.(?=\s|$)/);
  return match ? match[0] : text;
}

/** "Onlayn · Oflayn" → "onlayn və oflayn". */
function formatInline(format: string): string {
  return format.toLocaleLowerCase("az").replace(/\s*·\s*/g, " və ");
}

/** İlk hərfi kiçildir; ilk sözün içində böyük hərf varsa (brend, abreviatura) toxunmur. */
function lowerFirst(text: string): string {
  const firstWord = text.split(/\s+/)[0] ?? "";
  // Brend adı ("DesTech") və abreviatura ("SMM") toxunulmaz qalır.
  if (/\p{Lu}/u.test(firstWord.slice(1))) {
    return text;
  }
  return text.charAt(0).toLocaleLowerCase("az") + text.slice(1);
}

/** Kurs səhifələrinin ümumi mətnləri və mətn şablonları (yalnız mövcud sahələrdən). */
export const programPage = {
  /** H1 / breadcrumb: "<Başlıq> kursu". */
  titleSuffix: "kursu",
  heroCta: "Müraciət et",
  modulesLabel: "Tədris planı",
  /** Hero-dan dərhal sonra: AI köməkçilərin sitat gətirə biləcəyi qısa fakt bloku. */
  answerBlock(program: Program): string {
    // Cümlə ortasında kiçik hərflə ("Sıfırdan başlayanlar" → "sıfırdan başlayanlar"),
    // abreviaturalar ("SMM") toxunulmaz qalır.
    const audience = program.audience
      .map((a) => lowerFirst(a.title))
      .join(", ");
    return [
      `${program.title} kursu ${site.name}-də ${program.duration} davam edir və ${program.moduleCount} əhatə edir.`,
      firstSentence(program.summary),
      `Kimlər üçündür: ${audience}. Dərslər ${formatInline(program.format)} keçirilir, ödəniş ${program.payment}, ünvan: ${contact.address}.`,
    ].join(" ");
  },
  /** <title>: "Qrafik dizayn kursu Bakıda — 4 ay, sıfırdan | DesTech" (≤ 60 simvol). */
  metaTitle(program: Program): string {
    const beginner = program.cardChips.includes("Sıfırdan") ? ", sıfırdan" : "";
    return `${program.title} kursu Bakıda — ${program.duration}${beginner} | ${site.name}`;
  },
  /** meta description (≤ 160 simvol): fakt sətri + xülasənin ilk cümləsi + ünvan; sığmasa sadələşir. */
  metaDescription(program: Program): string {
    const facts = `${program.title} kursu Bakıda: ${program.duration}, ${formatInline(program.format)}, ${program.payment}.`;
    const summary = firstSentence(program.summary);
    const candidates = [
      `${facts} ${summary} ${contact.address}.`,
      `${facts} ${summary}`,
      `${facts} ${program.cardDescription}`,
      `${facts} ${contact.address}.`,
    ];
    return candidates.find((c) => c.length <= 160) ?? facts;
  },
};

/** Kurs səhifəsindəki "Digər proqramlar" bölməsi. */
export const otherProgramsSection = {
  label: "Digər proqramlar",
  heading: "Digər istiqamətlərə də bax",
  linkSuffix: "kursu",
} as const;

/** Kurs FAQ-ının bölmə başlığı. */
export const courseFaqSection = {
  label: "Suallar",
  headingSoft: "Kurs haqqında",
  heading: "tez-tez verilən suallar",
} as const;

/**
 * 5 sual-cavab: müddət, qiymət, format (global FAQ 01), sıfırdan başlamaq (proqramın çipinə görə),
 * final layihə və diplom (proqramın `final` sahəsi). Həm görünən FAQ, həm FAQPage schema üçün.
 */
const beginnersQuestion = "Sıfırdan başlaya bilərəmmi?";

/** "Sıfırdan" çipi olan proqram üçün "bəli", digərləri üçün kimlər üçün olduğunu deyən cavab. */
function beginnersAnswer(program: Program): string {
  if (program.cardChips.includes("Sıfırdan")) {
    const first = program.audience[0];
    return `Bəli. ${program.title} kursu sıfırdan başlayanlar üçündür. ${first.description}`;
  }
  const audience = program.audience.map((a) => lowerFirst(a.title)).join(", ");
  return `Xeyr. ${program.title} kursu sıfırdan başlayanlar üçün deyil: ${audience} üçündür.`;
}

export function courseFaq(program: Program): FaqItem[] {
  const byNumber = (n: string) => faq.find((item) => item.number === n);
  const format = byNumber("01");
  const items: Omit<FaqItem, "number">[] = [
    {
      question: `${program.title} kursu nə qədər davam edir?`,
      answer: `Kurs ${program.duration} davam edir və ${program.moduleCount} əhatə edir. Dərslər həftədə 2 dəfə, hər biri 2 saat keçirilir.`,
    },
    {
      question: `${program.title} kursunun qiyməti nə qədərdir?`,
      answer: `Ödəniş aylıqdır: ayda ${program.payment.replace(/\s*\/\s*ay\s*$/, "")}. Kurs ${program.duration} davam edir.`,
    },
    ...(format ? [{ question: format.question, answer: format.answer }] : []),
    { question: beginnersQuestion, answer: beginnersAnswer(program) },
    {
      question: `${program.title} kursunun sonunda nə verilir?`,
      answer: program.final,
    },
  ];
  return items.map((item, i) => ({
    number: String(i + 1).padStart(2, "0"),
    ...item,
  }));
}

/* ────────────────────────────── Necə oxuyursan (bento) ────────────────────────────── */

export const about = {
  id: "haqqimizda",
  headingSoft: "Dərs bitəndə",
  heading: "öyrənmə dayanmır",
  philosophy: {
    label: "Fəlsəfəmiz",
    text: "Adobe proqramlarını bilən insan yox — kompozisiyanı, tipoqrafiyanı və rəngi əsaslandıra bilən, brief-i oxuyan, problemi həll edən designer yetişdiririk.",
    author: {
      name: "Solmaz Rzayeva",
      role: "Qurucu · 10 il qrafik və UX/UI dizayn",
      image: "/images/teacher-solmaz.jpg",
      imagePosition: "50% 18%",
    },
    cta: { label: "Müəllimlərlə tanış ol", href: "#muellimler" },
  },
  stats: [
    {
      value: "2×",
      label: "həftədə",
      description:
        "Canlı dərs, hər biri 2 saat. Onlayn və ya oflayn — formatı sən seçirsən.",
    },
    {
      value: "100%",
      label: "dərs yazılır",
      description:
        "Hər dərsin recording-i və PDF materialı Classroom-da. Buraxsan da geri qalmırsan.",
    },
    {
      value: "LAB",
      label: "həftədə 1",
      description:
        "Əlavə saat: tapşırıqlar üzərində işləyir, suallarını yerində verirsən.",
      highlight: true,
    },
    {
      value: "1:1",
      label: "mentor",
      description:
        "Dərsdənkənar saatlarda mentor səninlə görüşür, suallarını cavablandırır.",
    },
  ] satisfies StatCard[],
} as const;

/* ────────────────────────────── Tələbə işləri (mozaika) ────────────────────────────── */

/**
 * Mozaika plitələri — "Tələbə işləri" bölməsi.
 *
 * Plitələr soldan sağa düzülür. Bir cərgə 12 sütundur, yəni `span`-ların
 * cəmi 12 olanda cərgə dolur:   7 + 5 = 12   ·   3 + 3 + 6 = 12
 *
 * ── REAL İŞ ƏLAVƏ ETMƏK ──
 *   1) şəkli `public/images/works/` qovluğuna at
 *   2) plitəyə `image: "/images/works/fayl-adi.jpg"` yaz
 *   3) `caption`-a işin adını yaz
 *   4) `fill` və `placeholder` sətirlərini sil — artıq lazım deyil
 *
 * Ayrıca dəyişən kimi yazılıb ki, tipi `WorkTile[]` qalsın: `as const`
 * obyektinin içində olsaydı, `image` kimi opsional sahələr tipdən itərdi.
 */
export const workTiles: WorkTile[] = [
  // ── 1-ci cərgə: 7 + 5 = 12 ──
  {
    caption: "Capital 828 — loqo və brend identika",
    tag: "Qrafik",
    span: 7,
    size: "lg",
    captionGlass: "dark",
    image:
      "/images/works/DesTech_bento_images/span7-lg_1626x864/capital-828.jpg",
  },
  {
    caption: "Kampus.az — veb sayt dizaynı",
    tag: "Qrafik",
    span: 5,
    size: "lg",
    captionGlass: "light",
    image: "/images/works/DesTech_bento_images/span5-lg_1200x897/kampus-az.jpg",
  },

  // ── 2-ci cərgə: 6 + 6 = 12 ──
  {
    caption: "Redesign Luxury — veb sayt dizaynı",
    tag: "Qrafik",
    span: 6,
    size: "sm",
    captionGlass: "dark",
    image:
      "/images/works/DesTech_bento_images/span6-sm_1400x579/redesign-luxury.jpg",
  },
  {
    caption: "Televago — brend identika",
    tag: "Qrafik",
    span: 6,
    size: "sm",
    captionGlass: "light",
    image: "/images/works/DesTech_bento_images/span6-sm_1400x579/televago.jpg",
  },

  // ── 3-cü cərgə: 3 + 3 + 6 = 12 ──
  {
    caption: "Zenith Wellness — qablaşdırma dizaynı",
    tag: "Qrafik",
    span: 3,
    size: "sm",
    captionGlass: "light",
    image:
      "/images/works/DesTech_bento_images/span3-sm_800x670/zenith-wellness.jpg",
  },
  {
    caption: "Lazy Basket — qablaşdırma dizaynı",
    tag: "Qrafik",
    span: 3,
    size: "sm",
    captionGlass: "light",
    image:
      "/images/works/DesTech_bento_images/span3-sm_800x670/lazy-basket.jpg",
  },
  {
    caption: "UAFA — veb sayt dizaynı",
    tag: "Qrafik",
    span: 6,
    size: "sm",
    captionGlass: "light",
    image: "/images/works/DesTech_bento_images/span6-sm_1400x579/uafa.jpg",
  },
];

export const works = {
  id: "isler",
  label: "(03) Tələbə işləri",
  headingSoft: "Kursda",
  heading: "hazırlanan işlər",
  filterLabel: "Proqrama görə süz",
  /** Filter düymələrinin birincisi — qalanları plitələrin teqlərindən qurulur. */
  allFilter: "Hamısı",
  tiles: workTiles,
} as const;

/* ────────────────────────────── Müəllimlər ────────────────────────────── */

export const teachersSection = {
  id: "muellimler",
  label: "(04) Müəllimlər",
  /** SectionLabel mətni (nömrəsiz). */
  sectionName: "Müəllimlər",
  headingSoft: "Sahədə işləyən",
  heading: "dizaynerlərdən öyrən",
  intro:
    "Müəllimlərimiz real layihələrdə işləyir — dərsdə gördüyün qərarlar sənaye təcrübəsindən gəlir.",
  prevLabel: "Əvvəlki müəllim",
  nextLabel: "Növbəti müəllim",
} as const;

/** Müəllim səhifələri (/muellimler/<slug>) üçün mətnlər. */
export const teacherPage = {
  breadcrumbLabel: "Müəllimlər",
  coursesHeading: "Dərs dediyi kurslar",
  ctaLabel: "Müraciət et",
  detailsLabel: "Ətraflı",
  /** <title>: "<Ad Soyad> — <rol> | DesTech" (≤ 60 simvol; sığmasa şəkilçi düşür). */
  metaTitle(teacher: Teacher): string {
    const full = `${teacher.name} — ${teacher.role} | ${site.name}`;
    return full.length <= 60 ? full : `${teacher.name} — ${teacher.role}`;
  },
  /** meta description (≤ 160 simvol): site.ts-dəki rol və proqramlar. */
  metaDescription(teacher: Teacher, courseTitles: string[]): string {
    return `${teacher.name} — ${teacher.role}. ${site.name} müəllimi, dərs dediyi kurslar: ${courseTitles.join(", ")}. Bakı, Cəfərov Qardaşları 16.`;
  },
} as const;

export const teachers: Teacher[] = [
  {
    slug: "solmaz-rzayeva",
    programs: ["qrafik", "uxui"],
    bio: "Solmaz Rzayeva DesTech-in qurucusudur, 10 ildir qrafik və UX/UI dizayn sahəsində işləyir. Fəlsəfəsi: «Adobe proqramlarını bilən insan yox — kompozisiyanı, tipoqrafiyanı və rəngi əsaslandıra bilən, brief-i oxuyan, problemi həll edən designer yetişdiririk.»",
    name: "Solmaz Rzayeva",
    role: "Qrafik və UX/UI dizayner",
    badge: "Qurucu",
    image: "/images/teacher-solmaz.jpg",
    imageAlt: "Solmaz Rzayeva — qrafik və UX/UI dizayner",
    imagePosition: "50% 22%",
  },
  {
    slug: "resad-ehmed",
    programs: ["motion"],
    bio: "Rəşad Əhməd motion dizaynerdir, 10 illik təcrübəsi var. DesTech-də motion dizayn proqramında dərs deyir.",
    name: "Rəşad Əhməd",
    role: "Motion dizayner · 10 il",
    badge: "Motion dizayn",
    image: "/images/teacher-reshad.jpg",
    imageAlt: "Rəşad Əhməd — motion dizayner",
    imagePosition: "50% 30%",
  },
];

/* ────────────────────────────── Rəylər ────────────────────────────── */

export const testimonialsSection = {
  id: "reyler",
  label: "(05) Tələbə rəyləri",
  /**
   * Bölmə gizlidir: rəylər hələ nümunədir və uydurma adlarla göstərmək
   * etibara zərər verir. Real rəylər əlavə olunanda `true` et və
   * `sampleBadge`-i sil.
   */
  enabled: false,
  /** TODO: launch-dan əvvəl real rəylərlə əvəz et və bu nişanı sil. */
  sampleBadge: "Nümunə mətn",
  prevLabel: "Əvvəlki rəy",
  nextLabel: "Növbəti rəy",
} as const;

export const testimonials: Testimonial[] = [
  {
    lead: "Əvvəllər yalnız şablonla işləyirdim —",
    text: "indi niyə bu şrifti, bu kompozisiyanı seçdiyimi müştəriyə əsaslandıra bilirəm. Kursdan sonra ilk frilans layihəmi aldım.",
    name: "Aysel M.",
    meta: "Qrafik dizayn məzunu",
    color: "pink",
  },
  {
    lead: "LAB saatları ən çox kömək edən hissə oldu —",
    text: "tapşırıq üzərində ilişib qalanda yerində kömək alırdım. Recording-lər sayəsində heç bir dərsi itirmədim.",
    name: "Murad H.",
    meta: "Motion dizayn məzunu",
    color: "cobalt",
  },
  {
    lead: "Proqramı YouTube-dan da öyrənmək olar,",
    text: "amma burada dizayn düşüncəsini öyrəndim. Portfolio-mu kurs müddətində hazırladım və müsahibədə məhz onu göstərdim.",
    name: "Nərmin Ə.",
    meta: "UX/UI dizayn məzunu",
    color: "yellow",
  },
];

/* ────────────────────────────── Community ────────────────────────────── */

export const community = {
  id: "community",
  label: "(06) Community",
  headingLines: ["Kurs bitir.", "Community davam edir."],
  text: "Workshop-lar, portfolio müzakirələri və dizaynerlərlə görüşlər — tələbələr və məzunlar üçün açıq.",
  joinCta: { label: "Community-yə qoşul", href: contact.whatsappCommunity },
  instagramCta: { label: contact.instagramHandle, href: contact.instagram },
  photo: {
    src: "/images/event-1.jpg",
    alt: "DesTech-in keçən tədbirində iştirakçılar çıxışı dinləyir",
    position: "center 62%",
    badge: "Keçən tədbirdən",
  },
  photoInset: {
    src: "/images/event-2.jpg",
    alt: "Tədbirdə çıxış edən spiker",
    position: "60% 40%",
  },
  event: {
    /** Tarix keçib və saat/məkan doldurulmayıb — yeni tədbir əlavə olunanda `true` et. */
    show: false,
    badge: "Növbəti tədbir",
    date: "31 oktyabr",
    title: "AI dünyasında dizayner olmaq",
    /** TODO: saat və məkan təsdiqlənəndə əvəz et. */
    meta: "[Saat] · [Məkan]",
    cta: { label: "Qeydiyyat", href: "#" },
  },
} as const;

/* ────────────────────────────── FAQ ────────────────────────────── */

export const faqSection = {
  id: "faq",
  label: "(08) Suallar",
  headingSoft: "Tez-tez",
  heading: "verilən suallar",
  helpText: "Cavab tapmadın?",
  helpCta: { label: "Bizə yaz", href: "#muraciet" },
} as const;

/** Dəyişəndə `src/app/llms.txt/route.ts`-dəki suallar bölməsini də yenilə (əl ilə saxlanılır). */
export const faq: FaqItem[] = [
  {
    number: "01",
    question: "Dərslər onlayndır, yoxsa oflayn?",
    answer:
      "Hər ikisi mümkündür. Dərslər həftədə 2 dəfə, hər biri 2 saat keçirilir — formatı müraciət zamanı seçirsən.",
  },
  {
    number: "02",
    question: "Dərsə qatıla bilməsəm nə olur?",
    answer:
      "Hər dərsin yazısı və PDF materialları Classroom-a yüklənir. Suallarını mentora və ya həftəlik LAB saatında verə bilərsən.",
  },
  {
    number: "03",
    question: "Mentor və LAB nədir?",
    answer:
      "Mentor dərsdənkənar saatlarda səninlə görüşür və suallarını cavablandırır. LAB həftədə bir dəfə keçirilən əlavə saatdır: tapşırıqlar üzərində işləyir, yerində kömək alırsan.",
  },
  {
    number: "04",
    question: "Sıfırdan başlaya bilərəmmi?",
    answer:
      "Bəli. Qrafik dizayn və UX/UI dizayn sıfırdan başlayanlar üçündür. Motion dizayn proqramı qrafik dizayn biliyi olanlar üçündür.",
  },
  {
    number: "05",
    question: "Ödəniş necədir?",
    answer:
      "Ödəniş aylıqdır. Qrafik, motion və UX/UI dizayn proqramları 4 ay davam edir, ayda 250 ₼. AI Creator 2 aydır, ayda 120 ₼.",
  },
  {
    number: "06",
    question: "Kurs sonunda diplom verilirmi?",
    answer:
      "Bəli. Proqramı bitirən və final layihəsini uğurla təqdim edən tələbəyə DesTech diplomu verilir.",
  },
];

/* ───────────────────── Lead mənbəyi ("Bizi haradan tapdınız?") ───────────────────── */

/**
 * Hər iki formada (müraciət və AI Creator qeydiyyatı) eyni könüllü select.
 * `value` bazaya yazılır (`heard_from`) — dəyişdirmə, yalnız `label`-ı dəyiş.
 * Server tərəfdə yalnız bu siyahıdakı dəyərlər qəbul olunur.
 */
export const leadSource = {
  label: "Bizi haradan tapdınız?",
  optional: "(istəyə bağlı)",
  placeholder: "Seç",
  options: [
    { value: "google", label: "Google axtarışı" },
    { value: "ai", label: "ChatGPT və ya başqa AI (Claude, Gemini, Perplexity)" },
    { value: "instagram", label: "Instagram" },
    { value: "facebook", label: "Facebook / reklam" },
    { value: "friend", label: "Dost və ya tanış" },
    { value: "other", label: "Digər" },
  ],
} as const;

/* ────────────────────────────── Müraciət ────────────────────────────── */

export const apply = {
  id: "muraciet",
  label: "(09) Müraciət",
  headingSoft: "Növbəti qrupda",
  heading: "yerini ayır",
  /** Könüllü: dəyər yazılanda status pill görünür (məs. "Qrafik dizayn · <tarix>"). */
  statusPill: undefined as string | undefined,
  text: "Formu doldur — proqram, cədvəl və format barədə səninlə əlaqə saxlayaq.",
  whatsappCta: { label: "WhatsApp", href: contact.whatsapp },
  instagramCta: { label: "Instagram", href: contact.instagram },
  form: {
    nameLabel: "Ad və soyad",
    phoneLabel: "Telefon",
    phonePlaceholder: "+994 __ ___ __ __",
    emailLabel: "Email",
    emailOptional: "(istəyə bağlı)",
    programLabel: "Proqram",
    programPlaceholder: "Proqram seç",
    messageLabel: "Mesaj",
    messageOptional: "(istəyə bağlı)",
    submitLabel: "Müraciəti göndər",
  },
  /** Select seçimləri — proqramlardan törəyir, sıra kartlarla eynidir. */
  programOptions: programs.map((p) => ({ id: p.id, label: p.formOption })),
} as const;

/** Müraciət bölməsinin qalan kiçik mətnləri (əvvəl komponentdə yazılmışdı). */
export const applyUi = {
  sectionLabel: "Müraciət",
  submitting: "Göndərilir…",
  /** Honeypot sahəsinin gizli etiketi (istifadəçi görmür). */
  honeypotLabel: "Veb sayt",
} as const;

/**
 * Müraciət formunun server mesajları (`validateLead` və `submitLead`).
 * Rus versiyası `site.ru.ts`-dədir — forma `locale` gizli sahəsinə görə seçir.
 */
export const leadMessages = {
  nameRequired: "Ad və soyad tələb olunur.",
  nameTooLong: "Ad çox uzundur.",
  phoneRequired: "Telefon tələb olunur.",
  phoneFormat: "Telefonu +994 55 590 36 95 formatında yaz.",
  emailInvalid: "Email düzgün görünmür.",
  /** Honeypot: bot-a uğur kimi cavab veririk. */
  honeypotSuccess: "Müraciətin qəbul olundu.",
  formError: "Formu yoxla — bəzi sahələr düzgün deyil.",
  sendError:
    "Müraciəti göndərə bilmədik. Bir az sonra yenidən yoxla və ya WhatsApp-dan yaz.",
  success: "Müraciətin qəbul olundu. Tezliklə səninlə əlaqə saxlayacağıq.",
} as const;

/* ────────────────────────────── Bələdçi (Faza 3) ────────────────────────────── */

/** /beledci və /beledci/<slug> səhifələrinin etiketləri. Yazıların özü `guides.ts`-dədir. */
export const guidesPage = {
  /** Breadcrumb və naviqasiyada qısa ad. */
  breadcrumbLabel: "Bələdçi",
  metaTitle: "Dizayn və AI bələdçisi | DesTech",
  metaDescription:
    "Qrafik dizayn və UX/UI üzrə qısa, praktik bələdçi yazıları: sıfırdan haradan başlamalı, kursu necə seçməli, hansı istiqaməti seçməli. DesTech-dən.",
  h1: "Dizayn və AI bələdçisi",
  intro:
    "Dizayn və süni intellekt öyrənmək istəyənlər üçün qısa və praktik yazılar: haradan başlamalı, hansı istiqaməti seçməli, nəyi necə öyrənməli.",
  listLabel: "Bütün yazılar",
  emptyText: "Yazılar tezliklə əlavə olunacaq.",
  readMore: "Oxu",
  readingTime: (minutes: number) => `${minutes} dəq oxu`,
  /** Meta sətirdəki müəllif/nəşriyyat adı. */
  byline: "DesTech",
  /** Məqalədəki bloklar. */
  coursesSection: {
    label: "Kurslar",
    heading: "Bu mövzuda DesTech kursları",
  },
  otherGuidesSection: {
    label: "Digər yazılar",
    heading: "Bunlar da maraqlı ola bilər",
  },
  faqSection: {
    label: "Suallar",
    headingSoft: "Tez-tez verilən",
    heading: "suallar",
  },
  cta: {
    text: "Hansı istiqamətin sənə uyğun olduğuna əmin deyilsən? Müraciət et, birlikdə seçək.",
    label: "Müraciət et",
    /** Əlaqəli kurs yoxdursa ana səhifədəki forma. */
    fallbackHref: "/#muraciet",
  },
  /** Kurs səhifələrindəki "Faydalı yazılar" bloku. */
  relatedGuidesSection: {
    label: "Faydalı yazılar",
    heading: "Bu mövzuda oxu",
  },
  /** Tarix: "16 dekabr 2026". Intl locale datasından asılı deyil. */
  months: [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avqust",
    "sentyabr",
    "oktyabr",
    "noyabr",
    "dekabr",
  ],
} as const;

/* ────────────────────────────── Footer ────────────────────────────── */

export const footer = {
  tagline: "Designer yetişdirən, designerləri birləşdirən dizayn akademiyası.",
  navAriaLabel: "Səhifə",
  pageLabel: "(Səhifə)",
  pageLinks: [
    { label: "Proqramlar", href: "/#proqramlar" },
    ...programs.map((p) => ({
      label: `${p.title} ${programPage.titleSuffix}`,
      href: `/${p.slug}`,
    })),
    { label: aiCreator.title, href: aiCreator.pagePath },
    // href routes.ts-dəki `guidesPath` ilə eynidir (routes.ts site.ts-i import edir → dövrəvi asılılıq olmasın deyə literal).
    { label: guidesPage.breadcrumbLabel, href: "/beledci" },
    { label: "Community", href: "/#community" },
    { label: "Müraciət", href: "/#muraciet" },
  ] satisfies NavLink[],
  contactLabel: "(Əlaqə)",
  contactLinks: [
    { label: "Instagram", href: contact.instagram },
    { label: "WhatsApp", href: contact.whatsapp },
    { label: contact.phoneLabel, href: contact.phoneHref },
  ] satisfies NavLink[],
  address: contact.address,
  copyright: "(2026) © DesTech",
  city: contact.city,
  wordmark: "DesTech",
} as const;

/**
 * "Ətraflı" paneli (dizayn kətanı `Details`): 8 modul, kimlər üçündür,
 * yapışqan footer. Modal proqram tabında bunları göstərir.
 */
export const aiCreatorDetails = {
  introLead: "0-dan öyrədirik.",
  introText:
    "Kod, dizayn və ya AI təcrübəsi lazım deyil. Claude və AI alətləri ilə işinə lazım olan şəkli, videonu, səsi, posteri, saytı və avtomatlaşdırmanı özün yaratmağı öyrənirsən.",
  audienceLabel: "Kimlər üçündür",
  audienceText:
    "Marketoloqlar, biznes analitiklər, sahibkarlar, müəllimlər, HR mütəxəssisləri, mühasiblər, dizaynerlər — işini AI ilə sürətləndirmək istəyən hər kəs. Claude artıq hər peşədə lazım olan yeni bacarıqdır.",
  programLabel: "Proqram",
  modules: [
    {
      number: "01",
      role: "Başlanğıc",
      title: "AI ilə 0-dan tanışlıq",
      description:
        "Claude ilə işləmək, düzgün tapşırıq (prompt) yazmaq, NotebookLM ilə araşdırma və brief hazırlamaq",
    },
    {
      number: "02",
      role: "Fotoqraf",
      title: "Şəkil yaratmaq",
      description:
        "Text-to-image və image-to-image, referansla işləmək, kadr və işıq seçimi, şəkli redaktə etmək",
    },
    {
      number: "03",
      role: "Poster dizayneri",
      title: "Poster və sosial media vizualları",
      description:
        "Yaratdığın vizualdan afişa, banner və karusel yığmaq, brend rənglərini qorumaq",
    },
    {
      number: "04",
      role: "Video operator",
      title: "Video yaratmaq",
      description:
        "Image-to-video, ssenari və storyboard, kamera hərəkəti, kliplər arasında tutarlılıq",
    },
    {
      number: "05",
      role: "Səs rejissoru",
      title: "Səsləndirmə",
      description:
        "AI səs və dublaj, videoya səs, musiqi və effekt əlavə etmək",
    },
    {
      number: "06",
      role: "Montajçı",
      title: "AI ilə montaj",
      description:
        "Kəsim, ritm, subtitr, kinetik tipoqrafiya, 15 və 30 saniyəlik reklam çarxı",
    },
    {
      number: "07",
      role: "Developer",
      title: "Öz app-ın və landing-in",
      description:
        "Claude ilə kod bilmədən landing səhifəsi və sadə app qurmaq, onu internetə çıxarmaq",
    },
    {
      number: "08",
      role: "Avtomatlaşdırıcı",
      title: "Claude ilə avtomatlaşdırma",
      description:
        "Təkrarlanan işləri Claude-a həvalə etmək: hesabat, yazışma, sənəd və məlumat emalı",
    },
  ],
  footerNote: "Claude abunəliyi bizdən hədiyyə",
  footerCta: "Qeydiyyata keç",
} as const;

/**
 * `/ai-creator` səhifəsinin mətnləri. Faktlar yuxarıdakı `aiCreator`,
 * `aiCreatorDetails` və `contact`-dan gəlir — burada yeni fakt yoxdur.
 * `{price}` → `AI_CREATOR_PRICE_AZN`, `{address}` → `contact.address`.
 */
export const aiCreatorPage = {
  metaTitle: "AI Creator — süni intellekt kursu Bakıda, 2 ay | DesTech",
  metaDescription:
    "AI Creator: 2 ay, 16 dərs + 8 LAB, online və offline. Kod, dizayn və AI təcrübəsi lazım deyil. Ayda {price} ₼. Bakı, Cəfərov Qardaşları 16.",
  h1: "AI Creator — süni intellekt kursu",
  heroCta: "Qeydiyyata keç",
  /** Hero meta sətri: `aiCreator.summary.durationValue` + `aiCreator.meta`. */
  metaLabel: "Kursun məlumatları",
  answerLabel: "Qısa cavab",
  /** Hərfi faktlar: müddət, format, kimlər üçün, qiymət, ünvan. */
  answerText:
    "AI Creator — Bakıda keçirilən 2 aylıq süni intellekt kursudur: 16 dərs və 8 LAB, online və ya offline formatda (ünvan: {address}). Kursda Claude və AI alətləri ilə şəkil, video, səs, poster, sayt və avtomatlaşdırma yaratmağı öyrənirsən; kurs hər kəs üçündür, kod, dizayn və ya AI təcrübəsi lazım deyil. Qiymət ayda {price} ₼-dır, ödəniş hər ay ayrıca edilir.",
  modulesHeading: "8 modul, 8 rol",
  priceLabel: "Aylıq qiymət",
  aiPlan: {
    heading: "Peşən üçün AI planı",
    text: "Hazırda nə işlə məşğul olduğunu yaz — Claude ilə hansı işləri avtomatlaşdıra biləcəyini gör.",
    cta: "AI planını yoxla",
    href: "/ai-plan",
  },
  faqHeading: "AI Creator haqqında suallar",
  faq: [
    {
      question: "AI Creator kursu neçə ay davam edir?",
      answer:
        "Kurs 2 ay (8 həftə) davam edir: 16 dərs və 8 LAB. Dərslər həftədə 2 dəfə keçirilir və hər həftə bir LAB var.",
    },
    {
      question: "AI Creator kursunun qiyməti nə qədərdir?",
      answer: "Qiymət ayda {price} ₼-dır. Ödəniş hər ay ayrıca edilir.",
    },
    {
      question: "AI Creator dərsləri online, yoxsa offline keçir?",
      answer:
        "Online və offline formatda keçir. Offline ünvan: {address}.",
    },
    {
      question: "AI Creator üçün kod, dizayn və ya AI təcrübəsi lazımdırmı?",
      answer:
        "Xeyr. Kurs 0-dan öyrədir: kod, dizayn və ya AI təcrübəsi lazım deyil. Marketoloqlar, sahibkarlar, müəllimlər, mühasiblər, dizaynerlər — işini AI ilə sürətləndirmək istəyən hər kəs qatıla bilər.",
    },
    {
      question: "AI Creator kursuna Claude abunəliyi daxildirmi?",
      answer: "Claude abunəliyi bizdən hədiyyədir.",
    },
  ],
  registerLabel: "Qeydiyyat",
  homeLink: "Ana səhifəyə qayıt",
} as const;
