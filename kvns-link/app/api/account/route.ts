
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

import { createSupabaseAuth } from "../../../src/lib/supabase/auth";
import { createSupabaseAdmin } from "../../../src/lib/supabase/server";


/* ========================================
   DELETE ACCOUNT
======================================== */

export async function DELETE(request: Request) {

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
       VERIFY AUTHENTICATED USER
    ==================================== */

    const authClient = await createSupabaseAuth();

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser();

    if (authError || !user || !user.email) {

      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );

    }


    /* ====================================
       VALIDATE REQUEST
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
      body.confirmation !== "DELETE" ||
      typeof body.password !== "string" ||
      !body.password ||
      body.password.length > 1024
    ) {

      return NextResponse.json(
        { error: "Invalid account confirmation." },
        { status: 400 }
      );

    }


    /* ====================================
       VERIFY CURRENT PASSWORD
    ==================================== */

    const verificationClient = createClient(

      process.env.NEXT_PUBLIC_SUPABASE_URL!,

      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,

      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }

    );

    const {
      data: verified,
      error: verificationError,
    } = await verificationClient.auth.signInWithPassword({

      email: user.email,

      password: body.password,

    });

    if (
      verificationError ||
      verified.user?.id !== user.id
    ) {

      if (verified.session) {

        await verificationClient.auth.signOut({
          scope: "local",
        });

      }

      return NextResponse.json(
        {
          error:
            verificationError?.status === 429
              ? "Too many attempts. Please try again later."
              : "Unable to verify your current password.",
        },
        {
          status:
            verificationError?.status === 429
              ? 429
              : 403,
        }
      );

    }


    /* END TEMPORARY VERIFICATION SESSION */

    await verificationClient.auth.signOut({
      scope: "local",
    });


    /* ====================================
       DELETE AUTH USER
    ==================================== */

    const admin = createSupabaseAdmin();

    const { error: deleteError } =
      await admin.auth.admin.deleteUser(
        user.id,
        false
      );

    if (deleteError) {

      console.error(
        "VLINK account deletion error:",
        deleteError.code
      );

      return NextResponse.json(
        { error: "Unable to delete your account." },
        { status: 500 }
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
