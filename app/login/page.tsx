
import type { Metadata } from "next";

import LoginForm from "../../src/components/auth/LoginForm";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Sign In",

  description:
    "Sign in to your VLINK account and manage your shortened links.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   LOGIN PAGE
======================================== */

export default function LoginPage() {
  return (
    <section
      className="
        flex min-h-svh
        w-full
        items-center
        justify-center
        bg-background
        px-6 py-12
      "
    >

      <LoginForm />

    </section>
  );
}
