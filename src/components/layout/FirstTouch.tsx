"use client";

import { useEffect } from "react";
import { captureFirstTouch } from "@/lib/leadSource";

/**
 * Sessiyanın ilk səhifə baxışında lead mənbəyini (utm_*, xarici referrer,
 * giriş səhifəsi) sessionStorage-ə yazır. Heç nə render etmir.
 */
export function FirstTouch() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
