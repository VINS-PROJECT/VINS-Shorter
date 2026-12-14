
import { NextResponse } from "next/server";

import { createSupabaseAuth } from "../../../../src/lib/supabase/auth";
import { createSupabaseAdmin } from "../../../../src/lib/supabase/server";
import { limitManageLink } from "../../../../src/lib/rate-limit";

import {
  validateDestinationURL,
} from "../../../../src/lib/shortener";
import {
  isSafeDestination,
} from "../../../../src/lib/security";


/* ========================================
   ROUTE TYPES
======================================== */

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};


/* ========================================
   VALIDATE LINK ID
======================================== */

function isValidID(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}


/* ========================================
   UPDATE LINK
======================================== */

async function manageLink(
  request: Request,
  context: RouteContext,
  method: "PATCH" | "DELETE"
) {

  try {

    /* VERIFY REQUEST ORIGIN */

    const origin = request.headers.get("origin");

    const allowedOrigin = new URL(
      process.env.NEXT_PUBLIC_APP_URL ||
      request.url
    ).origin;

    if (origin !== allowedOrigin) {
      return NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 }
      );
    }


    /* VERIFY AUTHENTICATION */

    const authClient = await createSupabaseAuth();

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const rateLimit = await limitManageLink(user.id);

    if (rateLimit.unavailable) {
      return NextResponse.json(
        { error: "Service temporarily unavailable." },
        { status: 503 }
      );
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
          },
        }
      );
    }


    /* VALIDATE ID */

    const { id } = await context.params;

    if (!isValidID(id)) {
      return NextResponse.json(
        { error: "Invalid link ID." },
        { status: 400 }
      );
    }


    /* UPDATE DATA */

    let updates: Record<
      string,
      string | boolean | null
    > = {};


    if (method === "DELETE") {

      updates = {
        is_active: false,
        deleted_at: new Date().toISOString(),
      };

    } else {

      let body;

      try {
        body = await request.json();
      } catch {
        return NextResponse.json(
          { error: "Invalid request body." },
          { status: 400 }
        );
      }

      if (!body || typeof body !== "object") {
        return NextResponse.json(
          { error: "Invalid request." },
          { status: 400 }
        );
      }


      /* EDIT LINK */

      if (body.action === "edit") {

        if (
          typeof body.title !== "string" ||
          body.title.trim().length > 100 ||
          typeof body.url !== "string"
        ) {
          return NextResponse.json(
            { error: "Invalid title or URL." },
            { status: 400 }
          );
        }

        const destinationURL =
          validateDestinationURL(body.url);

        if (
          !destinationURL ||
          !isSafeDestination(destinationURL)
        ) {
          return NextResponse.json(
            {
              error: "This destination URL is not allowed.",
            },
            { status: 400 }
          );
        }

        updates = {
          title: body.title.trim() || null,
          destination_url: destinationURL,
        };


      /* UPDATE STATUS */

      } else if (body.action === "status") {

        if (typeof body.isActive !== "boolean") {
          return NextResponse.json(
            { error: "Invalid link status." },
            { status: 400 }
          );
        }

        updates = {
          is_active: body.isActive,
        };

      } else {

        return NextResponse.json(
          { error: "Invalid action." },
          { status: 400 }
        );

      }

    }


    /* ======================================
       UPDATE OWNED LINK
    ====================================== */

    const supabase = createSupabaseAdmin();

    let query = supabase
      .from("links")
      .update(updates)
      .eq("id", id)
      .eq("user_id", user.id)
      .is("deleted_at", null);

    /* BLOCK MODIFICATION OF MODERATED LINKS */

    if (method === "PATCH") {
      query = query.is(
        "moderation_blocked_at",
        null
      );
    }

    const { data, error } = await query
      .select("id")
      .maybeSingle();


    if (error) {

      console.error(
        "VLINK management error:",
        error.code
      );

      return NextResponse.json(
        { error: "Unable to update link." },
        { status: 500 }
      );

    }


    if (!data) {

      return NextResponse.json(
        {
          error:
            "Link not found or restricted by moderation.",
        },
        { status: 404 }
      );

    }


    return NextResponse.json({
      success: true,
    });


  } catch {

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );

  }

}


/* ========================================
   PATCH REQUEST
======================================== */

export async function PATCH(
  request: Request,
  context: RouteContext
) {

  return manageLink(request, context, "PATCH");

}


/* ========================================
   DELETE REQUEST
======================================== */

export async function DELETE(
  request: Request,
  context: RouteContext
) {

  return manageLink(request, context, "DELETE");

}
