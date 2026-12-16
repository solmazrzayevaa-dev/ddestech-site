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
];
