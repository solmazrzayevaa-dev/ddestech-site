/**
 * Bələdçi yazılarının slug siyahısı. `src/proxy.ts` yalnız bunu import edir ki,
 * bütün məqalə mətni proxy bundle-ına düşməsin. `guides.ts`-dəki siyahı ilə
 * uyğunluq `src/lib/guides.ts`-də yoxlanılır; yeni yazı əlavə edəndə hər ikisini yenilə.
 */
export const guideSlugs: readonly string[] = [
  "qrafik-dizayni-sifirdan-oyrenmek",
  "qrafik-dizayn-kursu-secmek",
  "ux-ui-yoxsa-qrafik-dizayn",
  "suni-intellekti-iste-istifade-etmek",
  "ai-ile-sosial-media-vizuali",
];
