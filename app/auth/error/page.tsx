
import Link from "next/link";

import {
  AlertCircle,
  ArrowLeft,
} from "lucide-react";


/* ========================================
   AUTH ERROR PAGE
======================================== */

export default function AuthErrorPage() {

  return (

    <section
      className="
        flex min-h-svh
        items-center justify-center
        bg-background
        px-6 py-12
      "
    >

      <div className="mx-auto max-w-sm text-center">

        <div
          className="
            mx-auto mb-6
            flex h-16 w-16
            items-center justify-center
            rounded-full
            bg-brand-soft
            text-[#9A6A25]
          "
        >
          <AlertCircle size={30} strokeWidth={1.7} />
        </div>

        <h1
          className="
            text-[28px]
            font-semibold
            tracking-tight
          "
        >
          Verification failed.
        </h1>

        <p
          className="
            mt-4
            text-sm
            leading-relaxed
            text-muted
          "
        >
          Your verification link may be invalid,
          expired, or already used.
        </p>

        <Link
          href="/login"
          className="
            mt-7
            inline-flex items-center gap-2
            rounded-md
            bg-brand
            px-5 py-3
            text-sm font-semibold
            text-foreground
            transition-colors

            hover:bg-foreground
            hover:text-white
          "
        >

          <ArrowLeft size={16} />

          Back to Sign In

        </Link>

      </div>

    </section>

  );

}
