"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

/** The whole address. Call it in the browser, never while rendering on the server. */
export const joinEmail = () => `${site.emailUser}@${site.emailDomain}`;

const never = () => () => {};

/**
 * The address for rendering: null in the static HTML, the address once the
 * page runs. Scrapers that read the HTML without running it find no address.
 */
export function useEmail() {
  return useSyncExternalStore(never, joinEmail, () => null);
}
