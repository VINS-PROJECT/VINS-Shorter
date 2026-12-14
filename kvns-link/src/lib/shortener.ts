
import "server-only";

import { randomBytes } from "node:crypto";


/* ========================================
   CONFIGURATION
======================================== */

export const RESERVED_SLUGS = new Set([
  "api",
  "about",
  "dashboard",
  "login",
  "register",
  "changelog",
  "roadmap",
  "legal",
  "admin",
  "auth",
  "settings",
  "forgot-password",
  "reset-password",
  "privacy",
  "terms",
  "contact",
  "report",
  "loading",
  "_next",
  "logos",
  "images",
]);


/* ========================================
   GENERATE RANDOM SLUG
======================================== */

export function generateSlug(): string {
  return randomBytes(5).toString("hex");
}


/* ========================================
   NORMALIZE SLUG
======================================== */

export function normalizeSlug(value: string): string {
  return value.trim().toLowerCase();
}


/* ========================================
   VALIDATE SLUG
======================================== */

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9_-]{3,32}$/.test(slug);
}


/* ========================================
   RESERVED SLUG
======================================== */

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug);
}


/* ========================================
   VALIDATE DESTINATION URL
======================================== */

export function validateDestinationURL(
  value: string
): string | null {

  const input = value.trim();

  if (!input || input.length > 8192) {
    return null;
  }

  try {

    const url = new URL(input);

    if (
      url.protocol !== "http:" &&
      url.protocol !== "https:"
    ) {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    const hostname = url.hostname
      .toLowerCase()
      .replace(/\.$/, "");

    if (
      hostname === "kvns.web.id" ||
      hostname.endsWith(".kvns.web.id") ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]"
    ) {
      return null;
    }

    if (url.href.length > 8192) {
      return null;
    }

    return url.href;

  } catch {

    return null;

  }
}


/* ========================================
   BUILD SHORT URL
======================================== */

export function buildShortURL(slug: string): string {

  const appURL =
    process.env.NEXT_PUBLIC_APP_URL ||
    "https://kvns.web.id";

  return new URL(`/${slug}`, appURL).href;
}
