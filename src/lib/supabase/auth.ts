
import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";


/* ========================================
   SUPABASE AUTH CLIENT
======================================== */

export async function createSupabaseAuth() {

  /* ======================================
     REQUEST-TIME RENDERING
  ====================================== */

  await io();


  /* ======================================
     COOKIE STORE
  ====================================== */

  const cookieStore = await cookies();


  /* ======================================
     CREATE SUPABASE CLIENT
  ====================================== */

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,

    {
      cookies: {

        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {

          try {

            cookiesToSet.forEach(
              ({ name, value, options }) => {
                cookieStore.set(name, value, options);
              }
            );

          } catch {
            // Cookie refresh is handled by the proxy.
          }

        },

      },
    }
  );

}
