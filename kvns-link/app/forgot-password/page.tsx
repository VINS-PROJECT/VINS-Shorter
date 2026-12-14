
import type { Metadata } from "next";

import ForgotPasswordForm from "../../src/components/auth/ForgotPasswordForm";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Forgot Password",

  description:
    "Recover access to your VLINK account.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   FORGOT PASSWORD PAGE
======================================== */

export default function ForgotPasswordPage() {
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

      <ForgotPasswordForm />

    </section>
  );
}
