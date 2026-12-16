"use client";

import { useEffect } from "react";
import { aiCreator } from "@/content/site";

/**
 * Köhnə reklam/Instagram bio linki `/#ai-creator-qeydiyyat` → `/ai-creator#qeydiyyat`.
 * Yalnız `hashRegister` yönləndirilir; sadə `#ai-creator` ana səhifədəki
 * banner anchor-u olaraq qalır. Heç nə render etmir.
 */
export function AiCreatorHashRedirect() {
  useEffect(() => {
    const redirect = () => {
      if (window.location.hash === aiCreator.hashRegister) {
        window.location.replace(
          `${aiCreator.pagePath}${window.location.search}#${aiCreator.registerId}`,
        );
      }
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, []);

  return null;
}
