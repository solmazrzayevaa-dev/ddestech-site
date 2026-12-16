import { contact } from "@/content/site";
import { AI_CREATOR_PRICE_AZN } from "@/lib/aiCreatorPrice";

/** `site.ts`-dəki `{price}` və `{address}` yer tutucularını real dəyərlə əvəz edir. */
export function fillAiCreatorTemplate(template: string): string {
  return template
    .replaceAll("{price}", String(AI_CREATOR_PRICE_AZN))
    .replaceAll("{address}", contact.address);
}
