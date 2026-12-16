/**
 * Dil tipləri. Yalnız tip — runtime kodu yoxdur, ona görə həm `site.ts`,
 * həm `site.ru.ts` həm də klient komponentləri etibarla import edə bilər.
 */

export type Locale = "az" | "ru";

/**
 * `as const` obyektinin "genişləndirilmiş" forması: literal mətnlər `string`,
 * `readonly` massivlər adi massiv olur. Rus məzmunu `Widen<typeof azObject>`-ə
 * qarşı yazılır — beləcə Azərbaycan versiyasında olan hər açar rus versiyasında
 * da MƏCBURİDİR (çatışmayan açar tip xətası verir).
 */
export type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends (...args: infer A) => infer R
        ? (...args: A) => R
        : T extends readonly (infer U)[]
          ? Widen<U>[]
          : T extends object
            ? { -readonly [K in keyof T]: Widen<T[K]> }
            : T;

type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends (infer U)[]
    ? readonly DeepReadonly<U>[]
    : T extends object
      ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
      : T;

/** `Widen` + `readonly`: həm `as const` Azərbaycan obyekti, həm rus obyekti bu tipə uyğundur. */
export type Copy<T> = DeepReadonly<Widen<T>>;
