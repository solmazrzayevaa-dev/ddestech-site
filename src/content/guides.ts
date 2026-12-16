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
  /** Bölmənin sonunda kurs səhifəsinə qısa mətn linki (könüllü). */
  link?: { label: string; course: ProgramId | "ai-creator" };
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
    slug: "qrafik-dizayni-sifirdan-oyrenmek",
    title: "Qrafik dizaynı sıfırdan öyrənmək: yol xəritəsi",
    description:
      "Qrafik dizayn öyrənmək istəyirsən? Əsaslardan alətlərə, real brifdən portfolioya qədər sıfırdan başlayan üçün addım-addım yol xəritəsi.",
    lead:
      "Qrafik dizayn öyrənmək üçün proqramdan yox, əsaslardan başla: kompozisiya, tipoqrafiya, rəng və grid. Sonra alətləri bu biliyə xidmət edən vasitə kimi öyrən, real brif üzərində işlə, müntəzəm rəy al və ən yaxşı işlərini portfolioda topla. Bu yol sürətli deyil, amma ardıcıl getsən, sıfırdan başlayan biri də özünəinamla dizayn qərarları verməyi öyrənir.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 5,
    sections: [
      {
        heading: "Qrafik dizaynın əsl işi: fikri vizual dillə çatdırmaq",
        paragraphs: [
          "Qrafik dizayn gözəl şəkil çəkmək deyil. Dizayner məlumatı, fikri və ya brendi elə vizual formaya salır ki, insan onu tez başa düşsün və yadda saxlasın. Afişa, loqo, qablaşdırma, sosial media postu, kitab üz qabığı — hamısında eyni sual var: kimə, nəyi və necə demək lazımdır?",
          "Ona görə öyrənməyə alətlərdən başlamaq geniş yayılmış səhvdir. Proqramın düymələrini bilmək dizayn qərarı verməyi öyrətmir. Əvvəlcə gözünü və düşüncəni qurmalısan, alət sonra gəlir.",
        ],
      },
      {
        heading: "Birinci mərhələ: dizaynın dörd əsası",
        paragraphs: [
          "Kompozisiya, tipoqrafiya, rəng və grid qrafik dizaynın təməlidir. Hər birini ayrıca öyrən və sadə tapşırıqlarla möhkəmlət. Bu mərhələdə rəqəmsal alət şərt deyil: kağız və qələmlə kompozisiya eskizləri çəkmək, yaxşı afişaları təhlil etmək, şriftləri bir-biri ilə müqayisə etmək çox şey öyrədir.",
          "Bauhaus və İsveçrə üslubunun klassik işlərinə baxmaq da bu əsasları anlamaq üçün yaxşı başlanğıcdır. Onlarda forma, şrift və grid son dərəcə aydın işlədilib.",
        ],
        list: [
          "Kompozisiya — elementlərin səhifədə yerləşməsi, vizual iyerarxiya, balans, kontrast və boş sahə. Gözün hara baxdığını və hansı ardıcıllıqla oxuduğunu idarə etməyi öyrənirsən.",
          "Tipoqrafiya — şrift seçimi, ölçü, sətir və hərf aralığı, başlıqla mətn arasındakı fərq. Dizaynın çox hissəsində mətn var, ona görə tipoqrafiya ən vacib bacarıqlardan biridir.",
          "Rəng — rəng çarxı, harmoniya, kontrast, rənglərin bir-birinə təsiri və oxunaqlılıq. Rəngi zövqə görə yox, məqsədə görə seçməyi öyrənirsən.",
          "Grid — səhifəni sütunlara və ritmə bölən görünməz quruluş. Grid elementləri təsadüfi yox, sistemli yerləşdirməyə kömək edir.",
        ],
      },
      {
        heading: "İkinci mərhələ: alətləri əsaslara xidmət etdirmək",
        paragraphs: [
          "Əsasları anlamağa başlayanda alətlərə keç. Qrafik dizaynda ən çox rast gəlinən proqramlar Adobe Illustrator (vektor qrafika, loqo, ikon), Photoshop (foto və rastr təsvirlərlə iş) və Figma-dır (maket, sosial media vizualları, komanda ilə iş). Hamısını eyni vaxtda öyrənməyə çalışma. Bir alətlə başla, onda rahat işləyəndə növbətisinə keç.",
          "Alət öyrənəndə hər funksiyanı əzbərləmək lazım deyil. Konkret tapşırıq götür (məsələn, afişa və ya vizit kartı) və onu bitirmək üçün lazım olanı öyrən. Belə öyrənilən bilik daha tez yadda qalır.",
          "Süni intellekt alətləri də artıq iş axınının bir hissəsidir: ideya axtarmaq, variant yaratmaq, rutin işi sürətləndirmək üçün. Amma onlar da əsasları əvəz etmir. Hansı variantın daha güclü olduğuna və bunun səbəbinə yenə sən qərar verirsən.",
        ],
      },
      {
        heading: "Üçüncü mərhələ: real brif üzərində təcrübə",
        paragraphs: [
          "Brif layihənin tələblərini təsvir edən qısa sənəddir: məqsəd, auditoriya, mesaj, format və məhdudiyyətlər. Sərbəst tapşırıqla real brif arasındakı fərq böyükdür. Real brifdə sərbəstlik azdır, amma məhz bu məhdudiyyət səni düşünməyə məcbur edir.",
          "Real müştərin yoxdursa, brifi özün yaz və ya tanıdığın kiçik bizneslər üçün şərti layihə hazırla. Əsas odur ki, hər layihədə bu addımları ardıcıl keçəsən:",
        ],
        list: [
          "Brifi oxu və layihənin məqsədini bir cümlə ilə yaz.",
          "Auditoriyanı və mövcud nümunələri araşdır.",
          "Bir neçə eskiz və konsepsiya variantı hazırla.",
          "Ən güclü variantı seç və onu inkişaf etdir.",
          "Son variantı müxtəlif şəraitdə yoxla: çapda, ekranda, kiçik ölçüdə.",
        ],
        listOrdered: true,
      },
      {
        heading: "Dördüncü mərhələ: rəyi vərdişə çevirmək",
        paragraphs: [
          "Tək öyrənəndə ən çətini öz səhvini görməkdir. Göz öz işinə öyrəşir və problemləri görməməyə başlayır. Ona görə işini mütəmadi olaraq başqalarına göstər: müəllimə, mentora, təcrübəli dizaynerə və ya digər tələbələrə.",
          "Tənqidi özünə qarşı yönəlmiş kimi qəbul etmə. Yaxşı tənqid işə yönəlir, sənə yox. Rəy alanda özünü müdafiə etmək əvəzinə sual ver: bu hissə niyə işləmir, oxucu harada çaşır? Sonra düzəliş et və yeni variantı əvvəlki ilə müqayisə et. Bu dövrə nə qədər çox təkrarlansa, gözün bir o qədər tez inkişaf edir.",
          "Başqalarının işinə rəy vermək də öyrədir. Başqasının işində problemi adlandırmağı bacaranda, onu öz işində də tez görməyə başlayırsan.",
        ],
      },
      {
        heading: "Beşinci mərhələ: işlərindən portfolio qurmaq",
        paragraphs: [
          "Portfolio dizaynerin əsas təqdimatıdır. Diplom və sertifikat faydalıdır, amma işəgötürən də, müştəri də əvvəlcə göstərdiyin nümunələrə baxır.",
          "Çox iş yığmaq yox, yaxşı seçmək vacibdir. Bir neçə güclü və bir-birindən fərqli layihə zəif işlərlə dolu böyük qovluqdan daha təsirlidir. Portfolionu PDF şəklində, onlayn platformada və ya öz saytında saxlaya bilərsən; əsas odur ki, asan açılsın və səliqəli olsun. Hər layihədə yalnız son nəticəni yox, prosesi də göstər:",
        ],
        list: [
          "brif və tapşırığın məqsədi;",
          "araşdırma və eskizlər;",
          "seçdiyin konsepsiya və onu niyə seçdiyin;",
          "son nəticə və onun real mühitdə görünüşü (mokap).",
        ],
      },
      {
        heading: "Real gözləntilər və öyrənmə formatı",
        link: { label: "Qrafik dizayn kursu: 4 ay, sıfırdan", course: "qrafik" },
        paragraphs: [
          "Qrafik dizaynı bir neçə həftəyə öyrənmək mümkün deyil. Əsasları anlamaq, alətlərdə rahat olmaq və ilk ciddi portfolionu yığmaq ardıcıl iş tələb edir. Sürət ayırdığın vaxtdan, nə qədər praktika etdiyindən və nə qədər tez-tez rəy aldığından asılıdır. Öyrənmə isə dizayner kimi işləməyə başlayandan sonra da davam edir.",
          "Özün də öyrənə bilərsən: kitablar, onlayn materiallar və çoxlu təcrübə ilə. Bu yolda ən çox çatışmayan iki şey struktur və müntəzəm rəydir. Strukturlu kurs bu boşluğu doldurur: mövzular düzgün ardıcıllıqla gəlir və hər tapşırığa rəy alırsan.",
          "Məsələn, DesTech-də qrafik dizayn proqramı 4 aydır və sıfırdan başlayanlar üçün nəzərdə tutulub. 8 modul kompozisiya, tipoqrafiya, rəng və konsepsiyadan brend identikasına qədər gedir, sonda final layihə və diplom var. Hansı yolu seçsən də, prinsip eynidir: əvvəl əsaslar, sonra alət, sonra çoxlu təcrübə və rəy.",
        ],
      },
    ],
    faq: [
      {
        question: "Qrafik dizayn öyrənmək üçün rəsm çəkməyi bacarmaq lazımdır?",
        answer:
          "Yox. Qrafik dizayn rəssamlıq deyil, vizual ünsiyyətdir. Əl ilə eskiz çəkmək faydalıdır, amma əsas bacarıqlar kompozisiya, tipoqrafiya, rəng və konsepsiya qurmaqdır, bunlar isə öyrənilir.",
      },
      {
        question: "Qrafik dizayna hansı proqramdan başlamaq lazımdır?",
        answer:
          "Proqramdan əvvəl əsasları öyrən. Alətə keçəndə bir proqramla başla: vektor iş üçün Adobe Illustrator, maket və ekran dizaynı üçün Figma yaxşı seçimdir. Photoshop isə foto ilə işləmək üçün lazım olacaq.",
      },
      {
        question: "Qrafik dizaynı evdə özüm öyrənə bilərəmmi?",
        answer:
          "Bəli, amma bu, intizam və rəy tələb edir. Ən böyük çətinlik öz səhvlərini görməkdir. Ona görə tək öyrənsən də, işlərini mütəmadi olaraq təcrübəli dizaynerlərə göstər.",
      },
      {
        question: "Portfolio üçün neçə iş lazımdır?",
        answer:
          "Dəqiq say yoxdur. Bir neçə güclü və fərqli layihə, məsələn, brend identikası, afişa və sosial media seriyası, zəif işlərlə dolu böyük portfoliodan daha yaxşıdır. Hər layihədə prosesi də göstər.",
      },
    ],
    relatedCourses: ["qrafik"],
  },
  {
    slug: "qrafik-dizayn-kursu-secmek",
    title: "Qrafik dizayn kursu necə seçilir: 7 sual",
    description:
      "Qrafik dizayn kursu seçirsən? Tədris planı, real layihələr, mentor, müəllim, format, portfolio və ödənişə dair 7 sualla kursları müqayisə et.",
    lead:
      "Qrafik dizayn kursu seçəndə reklama yox, tədris planına bax: kurs dizayn əsaslarını öyrədir, yoxsa yalnız proqramları? Real layihələr, müntəzəm rəy, sahədə işləyən müəllim, sənə uyğun format, sonda portfolio və aydın ödəniş şərtləri yaxşı kursun əsas əlamətləridir. Aşağıdakı 7 sual kursları müqayisə etməyə kömək edəcək.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 5,
    sections: [
      {
        heading: "Seçimdən əvvəl: öz məqsədini aydınlaşdırmaq",
        paragraphs: [
          "Kurs axtarmağa başlamazdan əvvəl özünə bir sual ver: qrafik dizaynı nə üçün öyrənirsən? Peşəni dəyişmək, frilans işləmək, öz biznesin üçün vizual hazırlamaq və ya hazırkı işində yeni bacarıq qazanmaq — hər məqsəd fərqli dərinlik tələb edir.",
          "Səviyyəni də nəzərə al. Sıfırdan başlayırsansa, əsasları ardıcıllıqla öyrədən kurs lazımdır. Artıq proqramlarla işləyirsənsə, konsepsiya və brend üzərində dərinləşən kurs daha faydalı olar. Məqsəd aydın olanda kursları müqayisə etmək xeyli asanlaşır.",
          "Vaxtını da real qiymətləndir. Kurs yalnız dərs saatlarından ibarət deyil: tapşırıqlar, praktika və təkrar üçün də həftəlik vaxt lazımdır. İş və ya təhsillə yanaşı oxuyacaqsansa, cədvəlin sənə uyğun olub-olmadığını əvvəlcədən yoxla.",
        ],
      },
      {
        heading: "Tədris planının dərinliyi: dizayn düşüncəsi, yoxsa yalnız alətlər",
        paragraphs: [
          "Bu, ən vacib sualdır. Bəzi kurslar əsasən proqramları öyrədir: Illustrator-da hansı alət nə edir, Photoshop-da maska necə qoyulur. Bu bilik lazımdır, amma tək başına dizayner yetişdirmir. Alətləri bilən, amma kompozisiya və tipoqrafiyanı anlamayan biri texniki cəhətdən düzgün, vizual cəhətdən isə zəif iş çıxarır.",
          "Tədris planının quruluşu da önəmlidir. Mövzular sadədən mürəkkəbə doğru getməlidir: əvvəl əsaslar, sonra onların tətbiqi, sonda isə hamısını birləşdirən layihə. Modulların sırası məntiqli deyilsə, öyrəndiklərin dağınıq qalır.",
          "Kursun ətraflı tədris planını istə və mövzulara bax. Plan yalnız alət adlarından ibarətdirsə, bu, alət kursudur. Yaxşı tədris planında bu mövzular olmalıdır:",
        ],
        list: [
          "kompozisiya, vizual iyerarxiya və grid;",
          "tipoqrafiya: şrift seçimi, mətn düzümü, oxunaqlılıq;",
          "rəng nəzəriyyəsi və rəngin praktik istifadəsi;",
          "konsepsiya və ideya qurmaq;",
          "loqo və brend identikası kimi tətbiqi mövzular;",
          "alətlər — bu əsasların içində, ayrıca məqsəd kimi yox.",
        ],
      },
      {
        heading: "Real layihələr və sonda portfolio",
        paragraphs: [
          "Dizayn praktika ilə öyrənilir. Soruş: kursda hansı tapşırıqlar var və onlar real işə nə qədər yaxındır? Ən faydalı tapşırıqlar real brif üzərində qurulur: məqsəd, auditoriya və məhdudiyyətlər bəllidir, sən isə qərarlarını əsaslandırmalı olursan.",
          "Kursun sonunda nə ilə çıxacağını da öyrən. Final layihə varmı? Kurs bitəndə portfoliona qoya biləcəyin bir neçə bitmiş işin olacaqmı? Portfolio dizaynerin əsas təqdimatıdır, ona görə kursdan yalnız sertifikatla yox, göstərə biləcəyin işlərlə çıxmalısan.",
          "Mümkünsə, əvvəlki tələbələrin işlərinə bax. Onlar kursun real səviyyəsini reklam mətnindən daha yaxşı göstərir.",
        ],
      },
      {
        heading: "Rəy, mentor dəstəyi və müəllimin praktikası",
        paragraphs: [
          "Tək öyrənməklə kursda öyrənmək arasındakı əsas fərq rəydir. Soruş: tapşırıqlara kim və necə rəy verir? Rəy canlıdır, yazılıdır, yoxsa ümumiyyətlə verilmir? Dərsdən kənar sual verə biləcəyin mentor varmı? Qrup çox böyük olanda hər tələbəyə ayrılan vaxt azalır, bunu da nəzərə al.",
          "Yaxşı rəy konkret olur. «Gözəl alınıb» və ya «bəyənmədim» kimi ümumi sözlər az şey öyrədir. Faydalı rəy nəyin işlədiyini, nəyin işləmədiyini və səbəbini izah edir, növbəti addımı göstərir. Kursla danışanda rəyin hansı formada verildiyini soruş.",
          "Müəllimin kim olduğuna da bax. Sahədə real layihələr görən, müştəri ilə işləyən dizayner həm nəzəriyyəni, həm də gündəlik işin reallığını öyrədə bilir. Qeydiyyatdan əvvəl müəllimin öz işlərinə baxmaq normal və doğru addımdır.",
        ],
      },
      {
        heading: "Format, dərs yazıları və ödəniş şərtləri",
        paragraphs: [
          "Onlayn və əyani formatın hər birinin üstünlüyü var. Əyani dərsdə müəllimlə və qrupla birbaşa ünsiyyət qurmaq daha asandır. Onlayn dərs isə vaxta və yola qənaət edir. Bəzi kurslar hər ikisini təklif edir və sən özünə uyğun olanı seçə bilirsən. Seçəndə yalnız rahatlığı yox, öz intizamını da nəzərə al: onlayn formatda diqqəti saxlamaq bəzən daha çətin olur.",
          "Qiyməti müqayisə edəndə yalnız ümumi məbləğə baxma. Qiyməti müqayisə edəndə yalnız ümumi məbləğə yox, qiymətə nələrin daxil olduğuna və ödənişin birdəfəlik, yoxsa aylıq olduğuna da bax. Hansı modeli seçsən də, şərtləri yazılı şəkildə öyrən və anlamadığın məqamları qeydiyyatdan əvvəl soruş. Bu suallar işinə yarayacaq:",
        ],
        list: [
          "Dərslər canlıdır, yoxsa əvvəlcədən yazılmış videolardır?",
          "Həftədə neçə dərs olur və hər biri nə qədər davam edir?",
          "Dərsi buraxsan, yazısına və materiallarına baxa biləcəksənmi?",
          "Dərsdən kənar praktika üçün ayrıca vaxt varmı?",
          "Ödəniş birdəfəlikdir, yoxsa aylıq? Qiymətə nələr daxildir?",
        ],
      },
      {
        heading: "Müqayisə üçün 7 suallıq yoxlama siyahısı",
        paragraphs: [
          "Kursları müqayisə edəndə hər biri üçün bu sualları ver və cavabları yan-yana yaz. Cavabı aydın olmayan sual da bir cavabdır: deməli, həmin məqamı ayrıca soruşmalısan.",
        ],
        list: [
          "Tədris planı dizayn əsaslarını (kompozisiya, tipoqrafiya, rəng, konsepsiya) öyrədir, yoxsa yalnız alətləri?",
          "Kursda real brif üzərində layihələr varmı?",
          "Tapşırıqlara müntəzəm rəy verilirmi və mentor dəstəyi varmı?",
          "Müəllimlər sahədə aktiv işləyən dizaynerlərdirmi?",
          "Format sənə uyğundurmu və dərslərin yazısı qalırmı?",
          "Kursun sonunda final layihə və portfolio üçün işlərin olacaqmı?",
          "Ödəniş strukturu aydındırmı və qiymətə nələr daxildir?",
        ],
        listOrdered: true,
      },
      {
        heading: "Nümunə: sualları konkret kursa tətbiq etmək",
        link: { label: "Qrafik dizayn proqramı: 8 modul, 4 ay", course: "qrafik" },
        paragraphs: [
          "Bu sualları istənilən kursa tətbiq edə bilərsən. Nümunə kimi öz proqramımıza — DesTech-in qrafik dizayn proqramına baxaq. Proqram sıfırdan başlayanlar üçündür, 4 ay davam edir və kompozisiya, tipoqrafiya, rəng və konsepsiyadan brend identikasına qədər 8 moduldan ibarətdir. Sonda final layihə və diplom var.",
          "Dərslər canlıdır: həftədə 2 dəfə, hər biri 2 saat, onlayn və ya əyani. Hər dərsin yazısı və PDF-i Classroom-da qalır, həftəlik LAB saatı və 1:1 mentor dəstəyi var. Ödəniş aylıqdır — ayda 250 ₼.",
          "Hansı kursu seçsən də, qərarı reklam mətninə görə yox, bu suallara aldığın cavablara görə ver. Mümkünsə, qeydiyyatdan əvvəl müəllimlə danış və tələbə işlərinə bax.",
        ],
      },
    ],
    faq: [
      {
        question: "Qrafik dizayn kursu onlayn, yoxsa əyani daha yaxşıdır?",
        answer:
          "Hər ikisi effektiv ola bilər; əsas odur ki, dərslər canlı keçsin və rəy alasan. Əyani format ünsiyyəti asanlaşdırır, onlayn format vaxta qənaət edir. Dərslərin yazısı qalırsa, buraxdığın mövzunu sonra izləyə bilərsən.",
      },
      {
        question: "Qrafik dizayn kursuna başlamaq üçün təcrübə lazımdır?",
        answer:
          "Sıfırdan başlayanlar üçün nəzərdə tutulmuş kurslarda təcrübə tələb olunmur. Kursun hansı səviyyə üçün olduğunu qeydiyyatdan əvvəl dəqiqləşdir.",
      },
      {
        question: "Kurs bitəndə əlimdə nə olmalıdır?",
        answer:
          "Ən azı portfoliona qoya biləcəyin bir neçə bitmiş layihə. Diplom faydalıdır, amma müştəri və işəgötürən əsasən işlərinə baxır.",
      },
      {
        question: "Yalnız proqramları öyrədən kurs kifayətdirmi?",
        answer:
          "Adətən yox. Alət biliyi lazımdır, amma kompozisiya, tipoqrafiya, rəng və konsepsiya olmadan güclü dizayn qurmaq çətindir. Alətləri bu əsaslarla birlikdə öyrədən kurs seç.",
      },
    ],
    relatedCourses: ["qrafik", "uxui"],
  },
  {
    slug: "ux-ui-yoxsa-qrafik-dizayn",
    title: "UX/UI, yoxsa qrafik dizayn: hansından başlamalı?",
    description:
      "UX/UI və qrafik dizayn fərqi: gündəlik iş, lazım olan bacarıqlar, ortaq nöqtələr və sıfırdan başlayan üçün hansını seçmək daha məntiqlidir.",
    lead:
      "Qrafik dizayn vizual ünsiyyətlə məşğuldur (loqo, afişa, brend identikası, sosial media vizualları), UX/UI dizayn isə sayt və tətbiq kimi rəqəmsal məhsulları istifadəçi üçün rahat və aydın edir. Forma, rəng və brend səni daha çox cəlb edirsə, qrafik dizaynla başla; istifadəçi davranışı, məntiq və problem həll etmək maraqlıdırsa, UX/UI dizaynla. Hər ikisinə sıfırdan başlamaq olar.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 5,
    sections: [
      {
        heading: "Qrafik dizayn: vizual ünsiyyət və brend",
        paragraphs: [
          "Qrafik dizayner fikri və məlumatı vizual formaya salır. İşin nəticəsi çox vaxt statik olur: loqo, brend identikası, afişa, qablaşdırma, kitab, sosial media postları, reklam materialları.",
          "Gündəlik işdə dizayner brif alır, auditoriyanı və konteksti araşdırır, konsepsiya qurur, eskiz çəkir, sonra son variantı hazırlayır və onu müxtəlif formatlara uyğunlaşdırır. Əsas alətlər Adobe Illustrator, Photoshop və Figma-dır. İş bəzən çap üçün, bəzən ekran üçün hazırlanır, ona görə dizayner hər iki mühitin texniki tələblərini bilməlidir.",
          "Bu sahədə uğur vizual qərarların gücündən asılıdır: mesaj bir baxışda oxunurmu, brend tanınırmı, vizual xatırlanırmı?",
        ],
      },
      {
        heading: "UX/UI dizayn: rəqəmsal məhsulun istifadə təcrübəsi",
        paragraphs: [
          "UX (user experience — istifadəçi təcrübəsi) istifadəçinin məhsulla qarşılaşdığı bütün prosesdir: nəyi axtarır, hansı addımları atır, harada çaşır. UI (user interface — istifadəçi interfeysi) isə bu təcrübənin ekrandakı görünüşüdür: düymələr, formalar, menyular, rənglər, şriftlər.",
          "UX/UI dizayner istifadəçilərlə danışır, tədqiqat aparır, istifadəçi axınlarını qurur, wireframe çəkir, interfeysi dizayn edir və klik edilə bilən prototip hazırlayır. Sonra prototipi istifadəçilərlə yoxlayır və nəticəyə görə dəyişir. Məhsul menecerləri və proqramçılarla sıx işləyir. Əsas alət adətən Figma-dır. UX hissəsi daha çox araşdırma və məntiqlə, UI hissəsi isə vizual dizaynla bağlıdır; bəzi komandalarda bu işləri ayrı-ayrı insanlar görür.",
          "Bu sahədə uğur istifadəçinin məqsədinə nə qədər asan çatmasından asılıdır: qeydiyyatdan keçə bildimi, axtardığını tapdımı, harada dayanıb geri qayıtdı?",
        ],
      },
      {
        heading: "Gündəlik iş və bacarıqlar yan-yana",
        paragraphs: [
          "Aşağıdakı müqayisə fərqi aydın görməyə kömək edir, amma bu bölgü şərtidir: real layihələrdə iki sahə tez-tez kəsişir. Məsələn, qrafik dizaynerin hazırladığı brend identikası saytın və tətbiqin interfeysinə də keçir, UX/UI dizayner isə həmin rəngləri, şriftləri və üslubu ekranlarda tətbiq edir.",
        ],
        list: [
          "Nəticə: qrafik dizaynda loqo, afişa və brend materialları; UX/UI dizaynda sayt, mobil tətbiq və digər rəqəmsal məhsulların ekranları.",
          "Əsas sual: qrafik dizaynda «bu mesaj necə görünməli və nə hiss etdirməlidir?»; UX/UI dizaynda «istifadəçi məqsədinə necə asan çatır?»",
          "Əsas bacarıqlar: qrafik dizaynda kompozisiya, tipoqrafiya, rəng, konsepsiya və brendinq; UX/UI dizaynda tədqiqat, məlumat arxitekturası, wireframe, interfeys dizaynı və prototip.",
          "İşin həyat dövrü: qrafik dizayn layihəsi çox vaxt təhvil veriləndə tamamlanır; rəqəmsal məhsul isə daim yenilənir və dizayn da onunla birlikdə dəyişir.",
          "Komanda: qrafik dizayner daha çox müştəri və marketinq komandası ilə, UX/UI dizayner isə məhsul komandası və proqramçılarla işləyir.",
        ],
      },
      {
        heading: "Ortaq təməl: vizual dizayn əsasları",
        paragraphs: [
          "İki sahə bir-birindən ayrı deyil. İnterfeys də vizual dizayndır: ekranda kompozisiya, iyerarxiya, tipoqrafiya, rəng və grid eyni qaydalarla işləyir. Düymənin rəngi, başlıqla mətn arasındakı ölçü fərqi, elementlər arasındakı boşluq — bunların hamısı qrafik dizayn biliyidir.",
          "Ona görə vizual əsasları bilən biri UI işində daha inamlı olur. Vizual cəhətdən zəif interfeys məntiq baxımından düzgün qurulsa da, qarışıq və etibarsız görünə bilər. Əksinə, UX düşüncəsi — istifadəçini və onun məqsədini düşünmək — qrafik dizaynerə də kömək edir, məsələn, oxunaqlı afişa və ya aydın qablaşdırma hazırlayanda.",
          "Hər iki sahədə eyni yanaşma işləyir: proqramı yox, dizayn qərarı verməyi öyrənirsən. Alətlər dəyişir, qərar vermə bacarığı isə qalır.",
        ],
      },
      {
        heading: "Sənə hansı sahənin uyğun olduğunu müəyyənləşdirmək",
        paragraphs: [
          "Qərar verməzdən əvvəl hər iki sahədən nümunə işlərə bax: brend layihələrini və tətbiq ekranlarını müqayisə et. Kiçik bir tapşırıq da sına: məsələn, sevdiyin kafe üçün afişa hazırla, sonra həmin kafenin sifariş tətbiqindən bir ekranın eskizini çək. Hansı iş üzərində daha uzun düşünmək istədiyini hiss edəcəksən.",
          "Özünə dürüst suallar da ver. Burada düzgün və ya səhv cavab yoxdur, cavablar sadəcə istiqamət göstərir. Aşağıdakı fikirlərdən hansıları sənə daha yaxındır?",
        ],
        list: [
          "Forma, rəng, şrift və brend ilə işləmək xoşuma gəlir, vizual nəticəni görmək məni motivasiya edir — qrafik dizayn.",
          "Müştəri ilə işləmək, ideyanı tez vizuallaşdırmaq və müxtəlif layihələr arasında keçid etmək istəyirəm — qrafik dizayn.",
          "Bir şeyin niyə rahat və ya narahat olduğunu düşünürəm, məntiq və ardıcıllıq məni maraqlandırır — UX/UI dizayn.",
          "İnsanlarla danışmaq, müsahibə aparmaq və nəticələri təhlil etmək mənə yaxındır — UX/UI dizayn.",
          "Bir məhsulun üzərində uzun müddət işləyib onu addım-addım yaxşılaşdırmaq istəyirəm — UX/UI dizayn.",
        ],
      },
      {
        heading: "Başlanğıc yolu və növbəti addım",
        link: { label: "UX/UI dizayn kursu: 4 ay, sıfırdan", course: "uxui" },
        paragraphs: [
          "Hər iki sahəyə sıfırdan başlamaq olar: nə qrafik dizayn, nə də UX/UI dizayn əvvəlcədən təcrübə tələb edir. Hər ikisi maraqlıdırsa və vizual əsasların hələ zəifdirsə, qrafik dizaynla başlamaq məntiqlidir, çünki bu bilik sonra interfeys işində də işinə yarayacaq. Birbaşa rəqəmsal məhsula keçmək istəyirsənsə, UX/UI dizaynla başla, amma tipoqrafiya, rəng və kompozisiyaya ayrıca diqqət ayır.",
          "Qrafik dizayndan sonra təbii növbəti addımlardan biri motion dizayndır: loqo animasiyası, sosial media üçün hərəkətli vizuallar, video qrafikası. Motion dizayn qrafik dizayn biliyi üzərində qurulur, ona görə əvvəlcə statik kompozisiya və tipoqrafiyanı öyrənmək lazımdır. Bu sahədə əsas alət adətən After Effects-dir.",
          "DesTech-də qrafik dizayn və UX/UI dizayn proqramlarının hər ikisi sıfırdan başlayanlar üçündür və 4 ay davam edir. UX/UI dizayn proqramı tədqiqat, wireframe, interfeys dizaynı və prototipi əhatə edir, AI alətləri də iş axınına daxildir. Motion dizayn proqramı isə qrafik dizayn biliyi olanlar üçündür.",
        ],
      },
    ],
    faq: [
      {
        question: "UX/UI dizayn öyrənmək üçün qrafik dizayn bilmək şərtdir?",
        answer:
          "Şərt deyil, UX/UI dizayna sıfırdan başlamaq olar. Amma kompozisiya, tipoqrafiya və rəng kimi vizual əsaslar interfeys dizaynında birbaşa lazımdır, ona görə onlara ayrıca diqqət ayırmalısan.",
      },
      {
        question: "UX/UI dizayner kod yazmağı bilməlidirmi?",
        answer:
          "Yox, UX/UI dizaynerin əsas işi kod yazmaq deyil. Amma interfeysin necə qurulduğunu ümumi səviyyədə anlamaq proqramçılarla işləməyi asanlaşdırır.",
      },
      {
        question: "Qrafik dizaynerdən UX/UI dizaynerə keçmək olar?",
        answer:
          "Bəli. Qrafik dizaynerin vizual əsasları artıq var. Əlavə olaraq tədqiqat, istifadəçi axınları, wireframe və prototip qurmağı öyrənməlidir.",
      },
      {
        question: "Motion dizayn qrafik dizayndan nə ilə fərqlənir?",
        answer:
          "Motion dizayn qrafik dizayna zaman və hərəkət əlavə edir: animasiya, keçidlər, hərəkətli vizuallar. Statik dizayn əsasları üzərində qurulduğu üçün adətən qrafik dizayndan sonra öyrənilir.",
      },
    ],
    relatedCourses: ["uxui", "qrafik", "motion"],
  },
  {
    slug: "suni-intellekti-iste-istifade-etmek",
    title: "Süni intellekt işdə: haradan başlamalı?",
    description:
      "Süni intellekt işdə necə istifadə olunur? Hansı tapşırıqdan başlamaq, aydın prompt yazmaq, nəticəni yoxlamaq və məlumatı qorumaq — praktik bələdçi.",
    lead:
      "Süni intellekt işdə ən çox kiçik, təkrarlanan tapşırıqlarda kömək edir: məktub qaralaması, sənədin xülasəsi, ideya siyahısı, cədvəldəki rəqəmlərin izahı. Belə bir tapşırıq seç, AI-a kontekst, məqsəd və istədiyin formatı aydın yaz, nəticəni həmişə özün yoxla və məxfi məlumatı ona vermə. Bunun üçün kod və ya dizayn bilmək lazım deyil.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 6,
    sections: [
      {
        heading: "Birinci addım: təkrarlanan tapşırıqları tapmaq",
        paragraphs: [
          "AI-dan istifadəyə «hər şeyi avtomatlaşdıracağam» fikri ilə başlamaq adətən yorğunluqla bitir. Daha yaxşı yol bir həftə öz işinə kənardan baxmaqdır: hansı tapşırıqlar hər dəfə eyni qaydada təkrarlanır, hansılar çox vaxt aparır, amma az düşünmə tələb edir? Ən yaxşı namizədlər məhz bunlardır.",
          "Siyahıdan bir-iki tapşırıq seç və yalnız onlarla başla. Peşədən asılı olaraq nümunələr belə ola bilər:",
        ],
        list: [
          "Marketoloq — kampaniya ideyaları, post mətnlərinin variantları, müştəri rəylərinin mövzulara görə qruplaşdırılması.",
          "Analitik — hesabatın ilk qaralaması, nəticələrin sadə dillə izahı, cədvəl düsturlarının və sorğuların izahı.",
          "Biznes sahibi — müştəri suallarına cavab şablonları, təklif mətni, iclas qeydlərindən tapşırıq siyahısı.",
          "Müəllim — dərs planının qaralaması, tapşırıq variantları, mövzunun müxtəlif səviyyələr üçün sadələşdirilməsi.",
          "HR mütəxəssisi — vakansiya mətni, müsahibə sualları, daxili elan və təlimat qaralamaları.",
          "Mühasib — məktub və izahat mətnləri, prosedurların təsviri, cədvəldə hesablamanın necə qurulacağına dair izah.",
        ],
      },
      {
        heading: "Aydın prompt yazmaq: kontekst, məqsəd, format, nümunə",
        paragraphs: [
          "Prompt AI-a verdiyin tapşırıqdır və nəticənin keyfiyyəti çox vaxt onun aydınlığından asılıdır. «Mənə məktub yaz» qısa tapşırıqdır, amma AI kimə yazdığını, hansı tonda yazmalı olduğunu və mətnin nə qədər uzun olmalı olduğunu bilmir. Boşluqları isə təxminlə doldurur.",
          "Müqayisə et: «Kiçik bir kafenin sahibiyəm. Daimi müştərilərə iş saatlarının dəyişdiyini bildirən qısa mesaj lazımdır. Ton səmimi olsun, üç cümlədən uzun olmasın, yeni saatlar sonda ayrıca sətirdə yazılsın.» İlk cavab tam uyğun deyilsə, yenidən başlama: nəyi dəyişmək lazım olduğunu yaz və söhbəti davam etdir.",
          "Yaxşı prompt yeni işçiyə tapşırıq izah etməyə bənzəyir. Onda adətən dörd hissə olur:",
        ],
        list: [
          "Kontekst — sən kimsən, kimin üçün yazırsan, vəziyyət nədir.",
          "Məqsəd — nəticə nə etməlidir: məlumat vermək, razı salmaq, qərar üçün variantları müqayisə etmək.",
          "Format — uzunluq, struktur və ton: üç bənd, bir abzas, cədvəl, rəsmi və ya səmimi dil.",
          "Nümunə — bəyəndiyin mətn və ya əvvəlki işin. Bir nümunə uzun izahdan daha tez başa salır.",
        ],
        listOrdered: true,
      },
      {
        heading: "Araşdırma və xülasə: öz mənbənlə işləmək",
        paragraphs: [
          "AI uzun sənədi qısaltmaqda, mürəkkəb mövzunu sadə dillə izah etməkdə və bir neçə mətni müqayisə etməkdə faydalıdır. Ən etibarlı nəticəni AI-a öz mənbəni verəndə alırsan: hesabatı, təlimatı, iclas qeydini. Bu halda ondan yalnız həmin sənədə əsaslanmasını və vacib fikirlərin sənədin hansı hissəsindən gəldiyini göstərməsini istə.",
          "Araşdırma üçün ayrıca alətlər də var, məsələn, NotebookLM. Amma iş prinsipi eynidir: mənbəni sən seçirsən, nəticəni sən yoxlayırsan.",
          "AI-ın mənbəsiz, «yaddaşdan» verdiyi cavablar köhnəlmiş və ya səhv ola bilər. Tarixlər, rəqəmlər, qanun və qaydalar, adlar və sitatlar üzərində xüsusilə diqqətli ol. AI səhv fikri də inamlı tonda deyə bilər, ona görə inamlı ton doğruluq əlaməti deyil.",
        ],
      },
      {
        heading: "Mətn və vizual qaralamaları: ilk variant AI-dan, son söz səndən",
        paragraphs: [
          "AI boş vərəq problemini yaxşı həll edir. Elan, məktub, təqdimat planı, sosial media postu, vakansiya mətni — ilk qaralamanı bir neçə dəqiqəyə almaq olar. Amma qaralama hazır mətn deyil. Onu öz üslubuna uyğunlaşdır, artıq sözləri at, faktları yoxla və mətnin həqiqətən sənin fikrini ifadə etdiyinə əmin ol.",
          "Bir yox, bir neçə variant istə: fərqli ton, fərqli uzunluq, fərqli giriş. Variantları müqayisə etdikcə nə istədiyini daha aydın görürsən.",
          "Vizuallarda da eyni qayda işləyir. Təqdimat üçün illüstrasiya, post üçün şəkil və ya sadə poster qaralaması yarada bilərsən. Burada iki məqama diqqət et. Birincisi, yaradılan şəkildə başqasının loqosu, tanınan personaj və ya real insanın üzü olmamalıdır. İkincisi, vizualın oxunaqlı və brendə uyğun olub-olmadığına insan qərar verir. Şəkil yaratmaq asandır, yaxşı kompozisiya və tipoqrafiya isə dizayn biliyi tələb edir.",
        ],
      },
      {
        heading: "Sadə avtomatlaşdırma: təkrarı şablona çevirmək",
        paragraphs: [
          "Bir tapşırığı AI ilə bir neçə dəfə uğurla edəndən sonra onu şablona çevir. İşləyən promptu yadda saxla, dəyişən hissələrini (ad, tarix, mövzu) mötərizədə qeyd et və növbəti dəfə yalnız onları dəyiş. Bu, ən sadə və ən faydalı avtomatlaşdırmadır.",
          "Növbəti pillə addımları birləşdirməkdir: iclas qeydindən xülasə, xülasədən tapşırıq siyahısı, siyahıdan komandaya məktub. Daha irəli getmək istəyəndə AI ilə sadə skript və ya iş axını da qurmaq olar. Hansı səviyyədə olsan da, kiçik başla və bu qaydalara əməl et:",
        ],
        list: [
          "Avtomatlaşdırmanı tam etibar etməzdən əvvəl bir neçə dəfə əl ilə yoxla.",
          "Kənara gedən hər şeydən əvvəl (müştəriyə məktub, rəsmi sənəd, ödənişlə bağlı iş) insan yoxlaması saxla.",
          "Nəyin avtomatik işlədiyini yaz ki, komandada hamı bilsin.",
          "Prosesi artıq heç kim başa düşmürsə, onu sadələşdir.",
        ],
      },
      {
        heading: "Nəticəni yoxlamaq və məlumatı qorumaq",
        paragraphs: [
          "AI-ın verdiyi nəticəyə görə məsuliyyəti yenə sən daşıyırsan. Ona görə hər cavabı yeni işçinin qaralaması kimi oxu: faydalıdır, amma yoxlanılmalıdır.",
          "Məlumat məsələsi ayrıca diqqət tələb edir. AI alətinə yazdığın mətn adətən sənin kompüterində qalmır, alətin serverlərinə göndərilir. Şirkətin hansı alətlərə icazə verdiyini və hansı məlumatı paylaşmağa icazə olduğunu əvvəlcədən öyrən. Gündəlik iş üçün bu qaydalar kifayətdir:",
        ],
        list: [
          "Rəqəmləri, tarixləri, adları və sitatları ilkin mənbə ilə tutuşdur.",
          "Hesablamaları ayrıca yoxla, xüsusilə maliyyə və hesabat işlərində.",
          "Müştərilərin, işçilərin və tələbələrin şəxsi məlumatlarını, müqavilələri, parolları və məxfi sənədləri AI-a yazma.",
          "Nümunə lazımdırsa, adları və rəqəmləri şərti məlumatla əvəz et.",
          "Rəsmi və ya ictimai materialda AI-ın rolu oxucu üçün önəmlidirsə, bunu açıq bildir.",
        ],
      },
      {
        heading: "Vərdiş qurmaq və növbəti addım",
        link: { label: "AI Creator: 2 ay, təcrübə tələb olunmur", course: "ai-creator" },
        paragraphs: [
          "AI ilə işləmək bir dəfə öyrənilib bitən bilik deyil, vərdişdir. Alətlər tez dəyişir, amma əsas bacarıqlar qalır: tapşırığı aydın izah etmək, nəticəni tənqidi oxumaq və harada AI-a ehtiyac olmadığını bilmək. İnsan mühakiməsi isə heç bir mərhələdə kənarda qalmır.",
          "Vərdiş üçün sadə qayda: hər gün bir kiçik tapşırığı AI ilə et və nəticəni öz əlinlə etdiyin işlə müqayisə et. Həftənin sonunda nəyin vaxt qazandırdığını, nəyin isə əlavə yoxlama tələb etdiyini qeyd et. Uğurlu promptları bir sənəddə topla: bir neçə həftədən sonra bu sənəd sənin şəxsi prompt kitabxanana çevriləcək.",
          "Strukturlu yol istəyirsənsə, DesTech-in AI Creator proqramı məhz bunun üçündür: 2 ay, 16 dərs və 8 LAB, kod, dizayn və ya AI təcrübəsi tələb olunmur. 8 modul Claude, prompt və NotebookLM ilə araşdırmadan başlayır, şəkil, poster və sosial media vizualları, video, səsləndirmə və montajdan keçib Claude ilə landing səhifə, sadə tətbiq və avtomatlaşdırmaya qədər gedir. Dərslər həftədə 2 dəfə, hər biri 2 saat, onlayn və ya əyani keçir, ödəniş ayda 120 ₼-dir, Claude abunəliyi isə hədiyyə verilir. Hansı tapşırıqdan başlayacağını hələ bilmirsənsə, saytdakı «Peşən üçün AI planı» səhifəsinə də bax.",
        ],
      },
    ],
    faq: [
      {
        question: "Süni intellektdən işdə istifadə etmək üçün texniki bilik lazımdır?",
        answer:
          "Yox. Gündəlik istifadə üçün kod və ya xüsusi texniki bilik lazım deyil. Əsas bacarıq tapşırığı aydın yazmaq və nəticəni tənqidi yoxlamaqdır.",
      },
      {
        question: "İş sənədlərini AI alətinə vermək təhlükəsizdirmi?",
        answer:
          "Bu, alətdən və şirkətinin qaydalarından asılıdır. Ümumi qayda: şəxsi məlumatları, müştəri məlumatlarını, müqavilələri və məxfi sənədləri yazma. Lazım olanda adları və rəqəmləri şərti məlumatla əvəz et və yalnız şirkətin icazə verdiyi alətlərdən istifadə et.",
      },
      {
        question: "AI-ın cavabına nə qədər etibar etmək olar?",
        answer:
          "Qaralama və ideya üçün çox faydalıdır, amma son mənbə kimi yox. AI səhv faktı da inamlı tonda deyə bilər. Rəqəmləri, tarixləri, adları və sitatları həmişə ilkin mənbədən yoxla.",
      },
      {
        question: "Hansı AI alətindən başlamaq lazımdır?",
        answer:
          "Başlamaq üçün bir ümumi köməkçi alət, məsələn, Claude kifayətdir. Alətləri tez-tez dəyişməkdən daha vacibi birində tapşırıq vermək və nəticəni yoxlamaq vərdişi qurmaqdır; bu bacarıq başqa alətlərə də keçir.",
      },
    ],
    relatedCourses: ["ai-creator"],
  },
  {
    slug: "ai-ile-sosial-media-vizuali",
    title: "AI ilə sosial media vizualı: addım-addım",
    description:
      "AI ilə sosial media vizualı necə hazırlanır? Brif, referans, şəkil yaratmaq, tipoqrafiya, kompozisiya, formatlar və son yoxlama — addım-addım.",
    lead:
      "AI ilə sosial media vizualı hazırlamaq şəkil yaratmaqdan yox, brifdən başlayır: vizual kimə, nəyi və hansı məqsədlə deməlidir. Sonra referans topla, şəkli aydın təsvirlə yarat, ən uyğun variantı seç, mətni, kompozisiyanı və brend rənglərini isə özün qur. Nəticənin keyfiyyətini AI yox, dizayn əsasları və son yoxlama həll edir.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    readingMinutes: 6,
    sections: [
      {
        heading: "Brif: vizual nə etməlidir?",
        paragraphs: [
          "Gözəl şəkil hələ işləyən post deyil. İnsan lentdə vizuala bir anlıq baxır və həmin an vizual bir fikri çatdırmalıdır. Ona görə AI alətini açmazdan əvvəl qısa brif yaz, özün üçün olsa belə.",
          "Brif bir neçə sətir ola bilər, amma bu suallara cavab verməlidir:",
        ],
        list: [
          "Məqsəd: elan, satış, maarifləndirmə, tədbirə dəvət, yoxsa brendin tanınması?",
          "Auditoriya: kim baxacaq və onu nə maraqlandırır?",
          "Əsas mesaj: bir cümlə ilə nə demək istəyirsən?",
          "Hərəkət: izləyici nə etməlidir — yazmaq, qeydiyyatdan keçmək, postu saxlamaq?",
          "Format: lent postu, story, karusel; tək vizual, yoxsa seriya?",
          "Məhdudiyyətlər: brend rəngləri, şriftlər, loqo, vizualda mütləq yer almalı olan mətn.",
        ],
      },
      {
        heading: "Referanslar və vizual istiqamət",
        paragraphs: [
          "Referans həm sənə, həm də AI-a istiqamət verir. Bəyəndiyin postları, fotoları, rəng birləşmələrini və tipoqrafiya nümunələrini bir yerə topla, sonra hər birində nəyi bəyəndiyini konkret yaz: işıq, rəng, çəkiliş bucağı, boş sahə, mətnin yeri. «Bu xoşuma gəlir» yox, «yumşaq gün işığı, sakit bej fon, obyekt mərkəzdə yox, solda» — belə qeydlər sonra təsvir yazmağı xeyli asanlaşdırır.",
          "Referans kopyalamaq üçün deyil. Başqasının işini, tanınan personajı, real brendin üslubunu və ya konkret rəssamın manerasını təkrarlamağa çalışma: bu həm etik deyil, həm də müəllif hüququ baxımından risklidir. Referansdan ideyanı və prinsipi götür, nəticəni öz brendinin dilində qur.",
          "Brendin varsa, onun əsas elementlərini əvvəlcədən hazırla: rəng kodları, şriftlər, loqonun düzgün versiyası. Bunlar AI-ın yox, sənin nəzarətində qalmalıdır.",
        ],
      },
      {
        heading: "Şəkil yaratmaq və variant seçmək",
        paragraphs: [
          "Şəkil üçün prompt da mətn promptu kimi işləyir: nə qədər konkret olsa, nəticəni bir o qədər idarə edə bilirsən. «Gözəl kofe şəkli» əvəzinə səhnəni təsvir et: «açıq bej fonda ağ keramik fincanda kofe, yumşaq səhər işığı, bir az yuxarıdan çəkiliş, kadrın sağ yarısı boş, sakit, minimalist əhval». Yaxşı təsvirdə adətən mövzu, mühit və fon, işıq və əhval, kompozisiya (bucaq, plan, boş sahənin yeri), rəng palitrası və üslub (foto, illüstrasiya, 3D) olur.",
          "Bir mühüm qayda: mətn üçün yeri əvvəlcədən planla, amma mətni şəklin içinə AI ilə yazdırma. Başlığı və digər yazıları sonra dizayn proqramında özün əlavə et. Belə olanda şrift, ölçü və hərflər tam sənin nəzarətində olur, mətni dəyişmək də asan olur.",
          "Bir dəfəyə mükəmməl nəticə gözləmə: bir neçə variant yarat, ən uyğununu seç və redaktə etməyə hazır ol. Kadrı formata uyğun kəs, rəngləri brend palitrasına yaxınlaşdır, artıq detalları təmizlə. Uğurlu promptları yadda saxla: seriya hazırlayanda onlara qayıdacaqsan. Variantları «vay» effektinə görə yox, brifə görə qiymətləndir:",
        ],
        list: [
          "Şəkil əsas mesajı dəstəkləyirmi?",
          "Mətn üçün kifayət qədər sakit sahə qalıbmı?",
          "Rənglər brendin rəngləri ilə uyğun gəlirmi?",
          "Telefonda, kiçik ölçüdə də aydın görünürmü?",
        ],
      },
      {
        heading: "Tipoqrafiya və kompozisiya: keyfiyyəti əsaslar həll edir",
        paragraphs: [
          "AI ilə hazırlanan vizual ən çox bu mərhələdə zəifləyir: şəkil təsirlidir, amma mətn təsadüfi yerləşdirilib, şriftlər qarışıb, mesaj itib. Halbuki postun oxunub-oxunmaması əsasən tipoqrafiya və kompozisiyadan asılıdır. Bu qərarları AI-a buraxma, onları şüurlu ver:",
        ],
        list: [
          "İyerarxiya — bir əsas mesaj seç və onu ən böyük et. Hər şey vacibdirsə, heç nə vacib görünmür.",
          "Şriftlər — bir, ən çoxu iki şrift ailəsi. Başlıqla mətn arasında ölçü fərqi aydın olsun.",
          "Kontrast — mətn fonda itməməlidir. Şəkil qarışıqdırsa, mətni boş sahəyə qoy və ya altına sadə rəng bloku əlavə et.",
          "Grid və kənar boşluqları — elementləri ortaq xətlərə düzlə, kənarlardan bərabər məsafə saxla.",
          "Rəng — brend rənglərini ardıcıl işlət, vurğu rəngini yalnız ən vacib yerdə istifadə et.",
          "Boş sahə — vizualı doldurmağa çalışma. Boşluq gözə nəfəs verir və əsas mesajı önə çıxarır.",
        ],
      },
      {
        heading: "Platforma formatları və seriyada ardıcıllıq",
        paragraphs: [
          "Sosial media formatlarını ümumi şəkildə iki qrupa bölmək olar: lent üçün kvadrat və ya bir az şaquli vizuallar, story və qısa videolar üçün isə tam ekran şaquli vizuallar. Dəqiq ölçülər platformadan platformaya fərqlənir və vaxtaşırı dəyişir, ona görə dərc etməzdən əvvəl platformanın aktual tövsiyələrinə bax.",
          "Şaquli formatda ekranın yuxarı və aşağı hissəsini interfeys elementləri örtə bilər, lentdə isə vizual əvvəlcə kiçik önizləmədə görünə bilər. Ona görə əsas mətni və loqonu kənarlardan uzaq saxla. Vizualı başqa formata keçirəndə sadəcə uzatma və ya kəsmə: kompozisiyanı yeni formata görə yenidən qur.",
          "Seriya hazırlayırsansa, ardıcıllıq vacibdir: bir neçə post yan-yana görünəndə eyni brendə aid olduqları hiss olunmalıdır. Bunun üçün sadə şablon qur: eyni grid, eyni şriftlər, eyni rəng sistemi, mətn üçün sabit yer və bənzər üslubda şəkillər. Şəkil promptunda isə üslubu təsvir edən hissəni sabit saxla və yalnız mövzunu dəyiş.",
        ],
      },
      {
        heading: "Dərc etməzdən əvvəl son yoxlama",
        paragraphs: [
          "Vizualı hazır saymazdan əvvəl bir az ara ver və ona təzə gözlə bax. AI ilə yaradılmış şəkillərdəki xırda qüsurlar ilk baxışda görünməyə bilər, amma izləyici onları tez tutur.",
          "Hüquqi tərəfi də unutma. İstifadə etdiyin alətin şərtləri yaradılan şəkillərin kommersiya məqsədilə istifadəsinə icazə verirmi? Vizual real insan, məkan və ya hadisə kimi görünürsə və izləyicini çaşdıra bilərsə, onun AI ilə hazırlandığını açıq bildir; bəzi platformaların qaydaları da bunu tələb edə bilər. Yoxlama üçün bu siyahıdan istifadə et:",
        ],
        list: [
          "Mətn: orfoqrafiya, ə, ı, ş, ç, ğ, ö, ü, İ hərfləri, tarix, saat, qiymət və əlaqə məlumatları.",
          "Şəkil: əllər, barmaqlar, üzlər, gözlər, arxa fondakı anlaşılmaz yazılar və əyilmiş xətlər.",
          "Məntiq: kölgələr, əks olunmalar və obyektlərin ölçüləri bir-birinə uyğundurmu?",
          "Brend: rənglər, şriftlər və loqo düzgün versiyadadırmı?",
          "Hüquq: şəkildə başqasının loqosu, tanınan personaj və ya real insanın üzü varmı?",
          "Oxunaqlılıq: vizualı telefonda aç və əsas mesajın bir baxışda oxunduğunu yoxla.",
        ],
        listOrdered: true,
      },
      {
        heading: "Növbəti addım: AI və dizayn əsasları birlikdə",
        link: { label: "AI Creator: 2 ay, 16 dərs + 8 LAB", course: "ai-creator" },
        paragraphs: [
          "AI vizual hazırlamağın vaxt aparan hissələrindən birini — ilkin şəkli tapmağı və ya çəkməyi — sürətləndirir. Amma brifi aydınlaşdırmaq, variant seçmək, mətni yerləşdirmək və seriyanı ardıcıl saxlamaq dizayn qərarlarıdır. Bu qərarları nə qədər şüurlu versən, AI ilə hazırladığın vizual da bir o qədər peşəkar görünəcək.",
          "Bu yolu strukturlu öyrənmək istəyirsənsə, DesTech-in AI Creator proqramında şəkil yaratmaq, poster və sosial media vizualları ayrıca modullardır. Proqram 2 ay davam edir, 16 dərs və 8 LAB-dan ibarətdir, kod, dizayn və ya AI təcrübəsi tələb olunmur. Kompozisiya, tipoqrafiya və rəngə daha dərindən girmək üçün isə 4 aylıq qrafik dizayn kursu var, o da sıfırdan başlayır.",
        ],
      },
    ],
    faq: [
      {
        question: "AI ilə yaradılmış şəkli reklamda istifadə etmək olar?",
        answer:
          "Bu, istifadə etdiyin alətin şərtlərindən asılıdır, ona görə əvvəlcə kommersiya istifadəsinə icazə verilib-verilmədiyini yoxla. Şəkildə real insanın üzü, başqa brendin loqosu və ya tanınan personaj olmamalıdır. Böyük kampaniyalarda hüquqi tərəfi ayrıca dəqiqləşdir.",
      },
      {
        question: "Dizayn bilmədən AI ilə yaxşı vizual hazırlamaq olar?",
        answer:
          "Təsirli şəkil almaq olar, amma yaxşı post yalnız şəkildən ibarət deyil. Mətnin yeri, iyerarxiya, şrift və rəng seçimi nəticəni həll edir. Bu əsaslar öyrənilir və AI ilə işini xeyli gücləndirir.",
      },
      {
        question: "Vizualın AI ilə hazırlandığını bildirmək lazımdır?",
        answer:
          "Vizual real insan, məkan və ya hadisə kimi görünürsə və izləyicini çaşdıra bilərsə, bəli. Bəzi platformaların bu barədə öz qaydaları da ola bilər, dərc etməzdən əvvəl onları yoxla. Açıqlıq brendə olan etibarı qoruyur.",
      },
      {
        question: "Sosial media vizualı hansı ölçüdə olmalıdır?",
        answer:
          "Ümumi qayda: lent üçün kvadrat və ya bir az şaquli, story və qısa videolar üçün tam ekran şaquli format. Dəqiq ölçülər platformaya görə fərqlənir və dəyişə bilər, ona görə platformanın aktual tövsiyələrinə bax.",
      },
    ],
    relatedCourses: ["ai-creator", "qrafik"],
  },
];
