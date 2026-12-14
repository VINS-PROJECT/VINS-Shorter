
import { createServerClient } from "@supabase/ssr";

import {
  NextResponse,
  type NextRequest,
} from "next/server";


/* ========================================
   AUTHENTICATION PROXY
======================================== */

export async function proxy(request: NextRequest) {

  let response = NextResponse.next({
    request,
  });


  /* ======================================
     SUPABASE CLIENT
  ====================================== */

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,

    {
      cookies: {

        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet, headers) {

          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(
            ({ name, value, options }) => {
              response.cookies.set(name, value, options);
            }
          );

          Object.entries(headers ?? {}).forEach(
            ([name, value]) => {
              response.headers.set(name, value);
            }
          );

        },

      },
    }
  );


  /* ======================================
     REFRESH AUTH SESSION
  ====================================== */

  await supabase.auth.getClaims();

  response.headers.set(
    "Cache-Control",
    "private, no-store"
  );

  return response;

}


/* ========================================
   MATCHER CONFIGURATION
======================================== */

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/api/shorten",
    "/api/links/:path*",
  ],
};
