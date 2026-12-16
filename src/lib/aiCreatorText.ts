import { contact } from "@/content/site";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";

/**
 * `site.ts`-dəki `{price}` və `{address}` yer tutucularını real dəyərlə əvəz edir.
 * `address`: RU səhifələrində rus ünvanı ötürülür (default: Azərbaycan ünvanı).
 */
export function fillAiCreatorTemplate(
  template: string,
  address: string = contact.address,
): string {
  return template
    .replaceAll("{price}", String(AI_CREATOR_PRICE_AZN))
    .replaceAll("{address}", address);
}
