import { guides } from "@/content/guides";
import { guidesPage } from "@/content/site";
import { llmsRuIntro, programs as ruPrograms, aiCreator as ruAiCreator, courseName as ruCourseName } from "@/content/site.ru";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";
import { PRODUCTION_SITE_URL } from "@/lib/env";
import { ruCoursePath } from "@/lib/localeRoutes";
import { sortedGuides } from "@/lib/guides";
import { guidePath } from "@/lib/routes";

/**
 * /llms.txt — AI axtarış üçün sayt xülasəsi. Əvvəl `public/llms.txt` idi; indi route handler,
 * çünki "Bələdçi" bölməsi `src/content/guides.ts`-dən avtomatik yığılır.
 * Mətn build vaxtı bir dəfə hazırlanır (statik, cacheComponents ilə dinamik məlumat oxumur).
 * Mövcud bölmələr (Proqramlar, Akademiya, Suallar) əl ilə saxlanılır: dəyişəndə burada yenilə.
 * Ünvan həmişə kanonik domendir (PRODUCTION_SITE_URL), köhnə fayldakı kimi.
 */

const HEAD = `# DesTech — Bakıda qrafik dizayn, UX/UI, motion və AI kursları

> Akademiyanın adı DesTech-dir (rəsmi adı: DesTech Academy). DesTech Bakıda dizayn akademiyasıdır: qrafik dizayn, motion dizayn, UX/UI dizayn və AI Creator proqramları. Dərslər canlı keçir, həftədə 2 dəfə, hər biri 2 saat; tələbə onlayn və ya əyani (Cəfərov Qardaşları 16, Bakı) iştirakı özü seçir. Tədris dizayn düşüncəsinə (kompozisiya, tipoqrafiya, rəng, konsepsiya) əsaslanır, proqram öyrənmək bunun üzərində qurulur.

Əsas faktlar:
- Ünvan: Cəfərov Qardaşları 16, Bakı, Azərbaycan
- Telefon / WhatsApp: +994 55 590 36 95
- Instagram: https://instagram.com/destechcom
- Format: canlı dərslər həftədə 2 dəfə × 2 saat, onlayn və ya əyani
- Dəstək: dərs yazıları və PDF materiallar Google Classroom-da, həftəlik LAB saatı, dərsdənkənar 1:1 mentor görüşləri
- Qurucu: Solmaz Rzayeva — qrafik və UX/UI dizayner, 10 il təcrübə (https://www.destechedu.co/muellimler/solmaz-rzayeva)
- Motion dizayn müəllimi: Rəşad Əhməd — motion dizayner, 10 il təcrübə (https://www.destechedu.co/muellimler/resad-ehmed)

## Proqramlar

- [Qrafik dizayn](https://www.destechedu.co/qrafik-dizayn-kursu): 4 ay, sıfırdan, ayda 250 AZN. Kompozisiya, tipoqrafiya, rəng və konsepsiya — vizual düşüncənin təməli.
- [Motion dizayn](https://www.destechedu.co/motion-dizayn-kursu): 4 ay, ayda 250 AZN. Statik dizaynı hərəkətə gətirmək; qrafik dizaynla tanış olanlar üçün.
- [UX/UI dizayn](https://www.destechedu.co/ux-ui-dizayn-kursu): 4 ay, sıfırdan, ayda 250 AZN. İstifadəçini anlamaqdan prototipə: tədqiqat, wireframe, interfeys dizaynı.
- [AI Creator](https://www.destechedu.co/ai-creator): 2 ay, 16 dərs + 8 LAB, ayda 120 AZN. Süni intellektlə şəkil, poster, video, səsləndirmə, montaj, landing səhifə və Claude ilə avtomatlaşdırma. Kod, dizayn və ya AI təcrübəsi tələb olunmur.

## Akademiya

- [Müəllimlər](https://www.destechedu.co/#muellimler)
- [Tələbə işləri](https://www.destechedu.co/#isler): brend identikası, veb sayt və qablaşdırma layihələri
- [Tez-tez verilən suallar](https://www.destechedu.co/#faq)
- [Müraciət](https://www.destechedu.co/#muraciet)
- [Peşən üçün AI planı](https://www.destechedu.co/ai-plan): alət — peşəni yaz, Claude ilə hansı işləri avtomatlaşdıra biləcəyini gör.

## Tez-tez verilən suallar

- **Dərslər onlayndır, yoxsa oflayn?** Hər ikisi mümkündür. Dərslər həftədə 2 dəfə, hər biri 2 saat keçirilir — formatı müraciət zamanı seçirsən.
- **Dərsə qatıla bilməsəm nə olur?** Hər dərsin yazısı və PDF materialları Classroom-a yüklənir. Suallarını mentora və ya həftəlik LAB saatında verə bilərsən.
- **Mentor və LAB nədir?** Mentor dərsdənkənar saatlarda səninlə görüşür və suallarını cavablandırır. LAB həftədə bir dəfə keçirilən əlavə saatdır: tapşırıqlar üzərində işləyir, yerində kömək alırsan.
- **Sıfırdan başlaya bilərəmmi?** Bəli. Qrafik dizayn və UX/UI dizayn sıfırdan başlayanlar üçündür. Motion dizayn proqramı qrafik dizayn biliyi olanlar üçündür.
- **Ödəniş necədir?** Ödəniş aylıqdır. Qrafik, motion və UX/UI dizayn proqramları 4 ay davam edir, ayda 250 ₼. AI Creator 2 aydır, ayda 120 ₼.
- **Kurs sonunda diplom verilirmi?** Bəli. Proqramı bitirən və final layihəsini uğurla təqdim edən tələbəyə DesTech diplomu verilir.

`;

const TAIL = `## Optional

- [Sitemap](https://www.destechedu.co/sitemap.xml)
`;

function guidesSection(): string {
  if (guides.length === 0) return "";
  const lines = sortedGuides().map(
    (g) => `- [${g.title}](${PRODUCTION_SITE_URL}${guidePath(g)}): ${g.description}`,
  );
  return `## ${guidesPage.breadcrumbLabel}\n\n- [Bütün yazılar](${PRODUCTION_SITE_URL}/beledci)\n${lines.join("\n")}\n\n`;
}

/**
 * "## На русском": 4 rus kurs səhifəsi (Azərbaycan mətni bunun üstündə dəyişmir).
 * Təsvirlər `site.ru.ts`-dən gəlir (kartın qısa təsviri), ona görə kurs faktı yenilənəndə
 * burada ayrıca iş yoxdur.
 */
function russianSection(): string {
  const lines = [
    ...ruPrograms.map(
      (p) =>
        `- [${ruCourseName(p)}](${PRODUCTION_SITE_URL}${ruCoursePath(p.id)}): ${p.duration}, ${p.payment}. ${p.cardDescription}`,
    ),
    `- [${ruAiCreator.title}](${PRODUCTION_SITE_URL}${ruCoursePath("ai-creator")}): ${ruAiCreator.summary.durationValue}, 16 занятий + 8 LAB, ${AI_CREATOR_PRICE_AZN} ₼ в месяц. Работа с изображениями, видео, звуком, сайтами и автоматизацией с помощью Claude и AI-инструментов. Опыт в программировании, дизайне или AI не нужен.`,
  ];
  return `## На русском\n\n${llmsRuIntro}\n\n${lines.join("\n")}\n\n`;
}

const body = HEAD + guidesSection() + russianSection() + TAIL;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
