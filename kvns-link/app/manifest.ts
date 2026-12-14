
import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "../src/lib/seo";


/* ========================================
   WEB APP MANIFEST
======================================== */

export default function manifest(): MetadataRoute.Manifest {

  return {

    id: "/",

    name: "VLINK — URL Shortener",

    short_name: "VLINK",

    description: SITE_CONFIG.description,

    start_url: "/",

    scope: "/",

    display: "standalone",

    orientation: "any",

    background_color: "#FFFFFF",

    theme_color: "#EAB865",

    lang: "en",

    categories: [

      "productivity",

      "utilities",

    ],

    icons: [

      {

        src: "/logos/vlink.svg",

        sizes: "any",

        type: "image/svg+xml",

        purpose: "any",

      },

    ],

  };

}
