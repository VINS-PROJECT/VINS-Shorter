
import "server-only";

import { createClient } from "@supabase/supabase-js";


/* ========================================
   SUPABASE SERVER CLIENT
======================================== */

export function createSupabaseAdmin() {

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const supabaseSecretKey =
    process.env.SUPABASE_SECRET_KEY;


  /* ======================================
     ENVIRONMENT VALIDATION
  ====================================== */

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
      "Missing Supabase environment variables."
    );
  }


  /* ======================================
     CREATE CLIENT
  ====================================== */

  return createClient(
    supabaseUrl,
    supabaseSecretKey,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    }
  );
}
