
/* ========================================
   RESERVED ALIASES
======================================== */

const RESERVED_ALIASES = new Set([

  "api",
  "admin",
  "dashboard",
  "login",
  "register",
  "logout",
  "signin",
  "signup",

  "auth",
  "confirm",
  "forgot-password",
  "reset-password",

  "about",
  "contact",
  "features",
  "pricing",
  "changelog",
  "roadmap",

  "legal",
  "privacy",
  "terms",
  "security",
  "report",
  "support",
  "help",

  "settings",
  "analytics",
  "links",
  "qr",

  "robots.txt",
  "robots",
  "sitemap.xml",
  "sitemap",
  "manifest.json",
  "favicon.ico",
  "manifest.webmanifest",
  "opengraph-image",
  "twitter-image",
  "apple-icon",
  "icon",

  "_next",
  "assets",
  "images",
  "logos",

  "www",
  "vlink",

]);


/* ========================================
   CHECK RESERVED ALIAS
======================================== */

export function isReservedAlias(

  alias: string

): boolean {

  return RESERVED_ALIASES.has(

    alias.trim().toLowerCase()

  );

}


/* ========================================
   VALIDATE PUBLIC DESTINATION
======================================== */

export function isSafeDestination(

  input: string

): boolean {

  if (

    typeof input !== "string" ||

    input.length > 2048

  ) {

    return false;

  }


  try {

    const url = new URL(input);


    /* ALLOWED PROTOCOLS */

    if (

      url.protocol !== "https:" &&

      url.protocol !== "http:"

    ) {

      return false;

    }


    /* BLOCK URL CREDENTIALS */

    if (url.username || url.password) {

      return false;

    }


    /* NORMALIZE HOSTNAME */

    const hostname = url.hostname

      .toLowerCase()

      .replace(/\.$/, "");


    /* BLOCK LOCAL HOSTNAMES */

    if (

      hostname === "localhost" ||

      hostname.endsWith(".localhost") ||

      hostname.endsWith(".local") ||

      hostname.endsWith(".internal") ||

      !hostname.includes(".")

    ) {

      return false;

    }


    /* BLOCK RAW IP ADDRESSES */

    if (

      hostname.includes(":") ||

      /^\d+\.\d+\.\d+\.\d+$/.test(hostname)

    ) {

      return false;

    }


    /* PREVENT VLINK REDIRECT LOOPS */

    if (

      hostname === "kvns.web.id" ||

      hostname.endsWith(".kvns.web.id")

    ) {

      return false;

    }


    return true;


  } catch {

    return false;

  }

}
