
import type { Metadata } from "next";

import RegisterForm from "../../src/components/auth/RegisterForm";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {

  title: "Create Account",

  description:
    "Create your VLINK account and start managing shortened links.",

  robots: {
    index: false,
    follow: false,
  },

};


/* ========================================
   REGISTER PAGE
======================================== */

export default function RegisterPage() {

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

      <RegisterForm />

    </section>

  );

}
