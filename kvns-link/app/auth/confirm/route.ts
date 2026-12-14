
import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  createSupabaseAuth,
} from "../../../src/lib/supabase/auth";


/* ========================================
   EMAIL CONFIRMATION HANDLER
======================================== */

export async function GET(request: NextRequest) {

  const tokenHash =
    request.nextUrl.searchParams.get("token_hash");

  const type =
    request.nextUrl.searchParams.get("type");

  const appURL =
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000";


  /* ========================================
     REDIRECT RESPONSE
  ======================================== */

  const redirectTo = (path: string) => {

    const response = NextResponse.redirect(
      new URL(path, appURL)
    );

    response.headers.set(
      "Cache-Control",
      "private, no-store"
    );

    response.headers.set(
      "Referrer-Policy",
      "no-referrer"
    );

    return response;

  };


  /* ========================================
     VALIDATE REQUEST
  ======================================== */

  if (
    !tokenHash ||
    (
      type !== "email" &&
      type !== "recovery" &&
      type !== "email_change"
    )
  ) {

    return redirectTo("/auth/error");

  }


  /* ========================================
     VERIFY TOKEN
  ======================================== */

  try {

    const supabase = await createSupabaseAuth();

    const { data, error } =
      await supabase.auth.verifyOtp({

        token_hash: tokenHash,

        type,

      });


    if (error) {

      return redirectTo("/auth/error");

    }


    /* PASSWORD RECOVERY */

    if (type === "recovery") {

      if (!data.session) {
        return redirectTo("/auth/error");
      }

      return redirectTo("/reset-password");

    }


    /* EMAIL CHANGE */

    if (type === "email_change") {

      return redirectTo(
        "/auth/email-change"
      );

    }


    /* SIGN UP & MAGIC LINK */

    if (!data.session) {

      return redirectTo("/login");

    }

    return redirectTo("/dashboard");


  } catch {

    return redirectTo("/auth/error");

  }

}
