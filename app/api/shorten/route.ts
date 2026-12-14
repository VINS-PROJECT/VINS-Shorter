
import { NextResponse } from "next/server";

import { createSupabaseAdmin } from "../../../src/lib/supabase/server";
import { createSupabaseAuth } from "../../../src/lib/supabase/auth";
import { limitCreateLink } from "../../../src/lib/rate-limit";
import { verifyCaptcha } from "../../../src/lib/turnstile";
import {
  isSafeDestination,
  isReservedAlias,
} from "../../../src/lib/security";

import {
  generateSlug,
  normalizeSlug,
  isValidSlug,
  isReservedSlug,
  validateDestinationURL,
  buildShortURL,
} from "../../../src/lib/shortener";


/* ========================================
   SHORTENER API
======================================== */

export async function POST(request: Request) {

  try {

    /* ======================================
       REQUEST BODY
    ====================================== */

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
      typeof body !== "object" ||
      typeof body.url !== "string" ||
      (
        body.alias !== undefined &&
        typeof body.alias !== "string"
      )
    ) {

      return NextResponse.json(
        { error: "Invalid URL or alias." },
        { status: 400 }
      );

    }


    /* ========================================
       CAPTCHA VERIFICATION
    ======================================== */

    const captchaValid = await verifyCaptcha(

      body.captchaToken,

      "shorten"

    );

    if (!captchaValid) {

      return NextResponse.json(

        {
          error:
            "Security verification failed. Please try again.",
        },

        { status: 403 }

      );

    }


    /* ======================================
       VALIDATE DESTINATION URL
    ====================================== */

    const destinationURL =
      validateDestinationURL(body.url);

    if (!destinationURL) {

      return NextResponse.json(
        {
          error:
            "Please enter a valid external HTTP or HTTPS URL.",
        },
        { status: 400 }
      );

    }

    if (!isSafeDestination(destinationURL)) {

      return NextResponse.json(
        {
          error: "This destination URL is not allowed.",
        },
        { status: 400 }
      );

    }


    /* ======================================
       CUSTOM ALIAS
    ====================================== */

    const customAlias = normalizeSlug(
      body.alias || ""
    );

    if (customAlias) {

      if (!isValidSlug(customAlias)) {

        return NextResponse.json(
          {
            error:
              "Custom alias must contain 3–32 letters, numbers, hyphens, or underscores.",
          },
          { status: 400 }
        );

      }

      if (isReservedSlug(customAlias)) {

        return NextResponse.json(
          {
            error:
              "This custom alias is reserved.",
          },
          { status: 400 }
        );

      }

      if (isReservedAlias(customAlias)) {

        return NextResponse.json(
          {
            error:
              "This alias is reserved. Please choose another alias.",
          },
          { status: 400 }
        );

      }

    }


    /* ======================================
       SUPABASE CLIENT
    ====================================== */

    /* ========================================
       AUTHENTICATED USER
    ======================================== */

    const authClient = await createSupabaseAuth();

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser();

    if (
      authError &&
      authError.name !== "AuthSessionMissingError"
    ) {
      return NextResponse.json(
        {
          error: "Unable to verify your session. Please try again.",
        },
        { status: 503 }
      );
    }

    const userId = user?.id ?? null;

    /* ========================================
       RATE LIMIT PROTECTION
    ======================================== */

    const rateLimit = await limitCreateLink(userId);

    if (rateLimit.unavailable) {

      return NextResponse.json(

        {
          error:
            "Service temporarily unavailable. Please try again.",
        },

        { status: 503 }

      );

    }

    if (!rateLimit.allowed) {

      return NextResponse.json(

        {
          error:
            "Too many requests. Please try again in a minute.",
        },

        {
          status: 429,

          headers: {
            "Retry-After": "60",
          },
        }

      );

    }

    /* ========================================
       SUPABASE ADMIN CLIENT
    ======================================== */

    const supabase = createSupabaseAdmin();


    /* ======================================
       CREATE SHORT LINK
    ====================================== */

    const maxAttempts = customAlias ? 1 : 5;

    for (
      let attempt = 0;
      attempt < maxAttempts;
      attempt++
    ) {

      const slug =
        customAlias || generateSlug();

      const shortURL = buildShortURL(slug);


      const { data, error } = await supabase
        .from("links")
        .insert({
          user_id: userId,
          slug: slug,
          destination_url: destinationURL,
          is_active: true,
        })
        .select(`
          id,
          slug,
          destination_url,
          clicks,
          created_at
        `)
        .single();


      /* ====================================
         DUPLICATE SLUG
      ==================================== */

      if (error?.code === "23505") {

        if (customAlias) {

          return NextResponse.json(
            {
              error:
                "This custom alias is already taken.",
            },
            { status: 409 }
          );

        }

        continue;

      }


      /* ====================================
         DATABASE ERROR
      ==================================== */

      if (error) {

        console.error(
          "VLINK database error:",
          error.code
        );

        return NextResponse.json(
          {
            error:
              "Unable to create a short link.",
          },
          { status: 500 }
        );

      }


      /* ====================================
         SUCCESS RESPONSE
      ==================================== */

      return NextResponse.json(
        {
          success: true,

          shortUrl: shortURL,

          link: {
            id: data.id,
            slug: data.slug,
            destinationUrl: data.destination_url,
            clicks: data.clicks,
            createdAt: data.created_at,
          },
        },
        { status: 201 }
      );

    }


    /* ======================================
       GENERATION FAILED
    ====================================== */

    return NextResponse.json(
      {
        error:
          "Unable to generate a unique short link. Please try again.",
      },
      { status: 503 }
    );


  } catch (error) {

    console.error(
      "VLINK API error:",
      error instanceof Error
        ? error.name
        : "Unknown error"
    );

    return NextResponse.json(
      {
        error:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );

  }
}
