
import type { MetadataRoute } from "next";

import {
  SITE_CONFIG,
  PUBLIC_ROUTES,
} from "../src/lib/seo";


/* ========================================
   VLINK SITEMAP
======================================== */

export default function sitemap(): MetadataRoute.Sitemap {

  return PUBLIC_ROUTES.map((path) => ({

    url: new URL(
      path,
      SITE_CONFIG.url
    ).toString(),

  }));

}
