
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import ResetPasswordForm from "../../src/components/auth/ResetPasswordForm";

import { createSupabaseAuth } from "../../src/lib/supabase/auth";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Reset Password",

  description:
    "Create a new password for your VLINK account.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   PROTECTED RESET PASSWORD
======================================== */

async function ResetPasswordContent() {

  const supabase = await createSupabaseAuth();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();


  if (error || !user) {

    redirect("/forgot-password");

  }


  return (
    <section
      className="
        flex min-h-svh
        w-full
        items-center justify-center
        bg-background
        px-6 py-12
      "
    >

      <ResetPasswordForm />

    </section>
  );

}


/* ========================================
   RESET PASSWORD PAGE
======================================== */

export default function ResetPasswordPage() {

  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading"
          className="
            flex min-h-svh
            items-center justify-center
          "
        >
          <div
            className="
              h-9 w-9
              animate-spin
              rounded-full
              border-[3px]
              border-border
              border-t-brand
              motion-reduce:animate-none
            "
          />
        </div>
      }
    >

      <ResetPasswordContent />

    </Suspense>
  );

}
