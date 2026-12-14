
import { NextResponse } from "next/server";

import { createSupabaseAdmin } from "../../src/lib/supabase/server";

import {
  normalizeSlug,
  isValidSlug,
  isReservedSlug,
} from "../../src/lib/shortener";


/* ========================================
   ROUTE TYPES
======================================== */

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};


/* ========================================
   RESPONSE HEADERS
======================================== */

const responseHeaders = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
};


/* ========================================
   REDIRECT HANDLER
======================================== */

async function resolveLink(
  context: RouteContext,
  countClick: boolean
) {

  try {

    const { slug } = await context.params;

    const normalizedSlug = normalizeSlug(slug);


    /* ======================================
       VALIDATE SLUG
    ====================================== */

    if (
      !isValidSlug(normalizedSlug) ||
      isReservedSlug(normalizedSlug)
    ) {

      return new NextResponse(
        countClick ? "Short link not found." : null,
        {
          status: 404,
          headers: responseHeaders,
        }
      );

    }


    /* ======================================
       SUPABASE CLIENT
    ====================================== */

    const supabase = createSupabaseAdmin();


    /* ======================================
       RESOLVE DESTINATION
    ====================================== */

    const { data, error } = await supabase.rpc(
      "resolve_link",
      {
        p_slug: normalizedSlug,
        p_count: countClick,
      }
    );


    /* ======================================
       DATABASE ERROR
    ====================================== */

    if (error) {

      console.error(
        "VLINK redirect error:",
        error.code
      );

      return new NextResponse(
        countClick ? "Service unavailable." : null,
        {
          status: 503,
          headers: responseHeaders,
        }
      );

    }


    /* ======================================
       LINK NOT FOUND
    ====================================== */

    if (typeof data !== "string" || !data) {

      return new NextResponse(
        countClick ? "Short link not found." : null,
        {
          status: 404,
          headers: responseHeaders,
        }
      );

    }


    /* ======================================
       VALIDATE STORED URL
    ====================================== */

    const destination = new URL(data);

    if (
      destination.protocol !== "http:" &&
      destination.protocol !== "https:"
    ) {

      return new NextResponse(
        countClick ? "Invalid destination." : null,
        {
          status: 404,
          headers: responseHeaders,
        }
      );

    }


    /* ======================================
       REDIRECT
    ====================================== */

    return new NextResponse(null, {
      status: 302,
      headers: {
        ...responseHeaders,
        Location: destination.href,
      },
    });


  } catch {

    return new NextResponse(
      countClick ? "Something went wrong." : null,
      {
        status: 500,
        headers: responseHeaders,
      }
    );

  }
}


/* ========================================
   GET REQUEST
======================================== */

export async function GET(
  _request: Request,
  context: RouteContext
) {

  return resolveLink(context, true);

}


/* ========================================
   HEAD REQUEST
======================================== */

export async function HEAD(
  _request: Request,
  context: RouteContext
) {

  return resolveLink(context, false);

}
