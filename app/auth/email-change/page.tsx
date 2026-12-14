
import type { Metadata } from "next";

import Link from "next/link";

import {
  MailCheck,
  ArrowRight,
} from "lucide-react";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Email Confirmation",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   EMAIL CHANGE CONFIRMATION
======================================== */

export default function EmailChangePage() {

  return (
    <section
      className="
        flex min-h-svh
        items-center justify-center
        bg-background px-6 py-12
      "
    >

      <div className="mx-auto w-full max-w-[420px] text-center">

        <div
          className="
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-full bg-brand-soft
            text-[#9A6A25]
          "
        >

          <MailCheck
            size={30}
            strokeWidth={1.7}
          />

        </div>

        <h1
          className="
            mt-6 text-[28px]
            font-semibold tracking-tight
            md:text-[32px]
          "
        >
          Email confirmation received.
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-muted">

          Your confirmation has been processed.
          If you have another confirmation email,
          please confirm that address as well.

        </p>

        <p className="mt-3 text-xs leading-relaxed text-muted">

          Your email address will be updated after
          all required confirmations are completed.

        </p>

        <Link
          href="/dashboard/settings"
          className="
            mt-8 flex w-full
            items-center justify-center gap-2
            rounded-md bg-brand
            px-5 py-3.5
            text-sm font-semibold
            transition-colors
            hover:bg-foreground hover:text-white
          "
        >

          Account Settings

          <ArrowRight size={17} />

        </Link>

        <Link
          href="/login"
          className="mt-5 inline-block text-xs text-muted hover:text-foreground"
        >
          Back to Sign In
        </Link>

      </div>

    </section>
  );

}
