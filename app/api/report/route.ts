
import { NextResponse } from "next/server";

import { createSupabaseAdmin } from "../../../src/lib/supabase/server";

import { limitReportAbuse } from "../../../src/lib/rate-limit";

import { isReservedAlias } from "../../../src/lib/security";


/* ========================================
   REPORT CONFIGURATION
======================================== */

const REPORT_REASONS = new Set([

  "phishing",
  "malware",
  "spam",
  "scam",
  "illegal",
  "other",

]);


/* ========================================
   EXTRACT SHORT LINK ALIAS
======================================== */

function extractSlug(
  input: string
): string | null {

  const value = input.trim();

  let slug = value;


  /* FULL SHORT URL */

  if (value.includes("://")) {

    try {

      const url = new URL(value);

      const appURL =
        process.env.NEXT_PUBLIC_APP_URL ||
        "http://localhost:3000";

      const allowedOrigins = new Set([

        new URL(appURL).origin,

        "https://kvns.web.id",

      ]);


      if (
        !allowedOrigins.has(url.origin) ||
        url.username ||
        url.password
      ) {
        return null;
      }


      slug = url.pathname
        .replace(/^\/+|\/+$/g, "");

    } catch {

      return null;

    }

  }


  /* VALIDATE ALIAS */

  slug = slug.toLowerCase();

  if (
    !/^[a-z0-9_-]{1,32}$/.test(slug) ||
    isReservedAlias(slug)
  ) {

    return null;

  }

  return slug;

}


/* ========================================
   REPORT ABUSE ENDPOINT
======================================== */

export async function POST(request: Request) {

  try {

    /* ====================================
       VERIFY REQUEST ORIGIN
    ==================================== */

    const origin = request.headers.get("origin");

    const appURL =
      process.env.NEXT_PUBLIC_APP_URL;

    if (!appURL) {

      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );

    }

    if (origin !== new URL(appURL).origin) {

      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 }
      );

    }


    /* ====================================
       RATE LIMIT
    ==================================== */

    const rateLimit = await limitReportAbuse();

    if (rateLimit.unavailable) {

      return NextResponse.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );

    }

    if (!rateLimit.allowed) {

      return NextResponse.json(
        { error: "Too many reports. Please try again later." },
        {
          status: 429,

          headers: {
            "Retry-After": "60",
          },
        }
      );

    }


    /* ====================================
       VALIDATE REQUEST BODY
    ==================================== */

    let body;

    try {

      body = await request.json();

    } catch {

      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );

    }


    if (
      !body ||
      typeof body.shortUrl !== "string" ||
      body.shortUrl.length > 2048 ||
      typeof body.reason !== "string" ||
      !REPORT_REASONS.has(body.reason) ||
      (
        body.details !== undefined &&
        typeof body.details !== "string"
      )
    ) {

      return NextResponse.json(
        { error: "Invalid report information." },
        { status: 400 }
      );

    }


    const details =
      typeof body.details === "string"
        ? body.details.trim()
        : "";


    if (details.length > 1000) {

      return NextResponse.json(
        { error: "Additional details are too long." },
        { status: 400 }
      );

    }


    /* ====================================
       VALIDATE SHORT LINK
    ==================================== */

    const slug = extractSlug(body.shortUrl);

    if (!slug) {

      return NextResponse.json(
        { error: "Please enter a valid VLINK short URL or alias." },
        { status: 400 }
      );

    }


    /* ====================================
       FIND REPORTED LINK
    ==================================== */

    const supabase = createSupabaseAdmin();

    const { data: link, error: linkError } =
      await supabase

        .from("links")

        .select("id")

        .eq("slug", slug)

        .is("deleted_at", null)

        .maybeSingle();


    if (linkError) {

      return NextResponse.json(
        { error: "Unable to process your report." },
        { status: 500 }
      );

    }

    if (!link) {

      return NextResponse.json(
        { error: "The reported short link could not be found." },
        { status: 404 }
      );

    }


    /* ====================================
       CREATE REPORT
    ==================================== */

    const { error: reportError } =
      await supabase

        .from("link_reports")

        .insert({

          link_id: link.id,

          reason: body.reason,

          details: details || null,

          status: "pending",

        });


    if (reportError) {

      console.error(
        "VLINK report error:",
        reportError.code
      );

      return NextResponse.json(
        { error: "Unable to submit your report." },
        { status: 500 }
      );

    }


    return NextResponse.json(

      {
        success: true,
        message: "Your report has been submitted.",
      },

      { status: 201 }

    );


  } catch {

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );

  }

}
