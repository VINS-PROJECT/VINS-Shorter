
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Mail,
  MailCheck,
  ArrowRight,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";
import Captcha from "../security/Captcha";
import useCaptcha from "../../hooks/useCaptcha";


/* ========================================
   FORGOT PASSWORD FORM
======================================== */

export default function ForgotPasswordForm() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const captcha = useCaptcha();


  /* ========================================
     HANDLE PASSWORD RESET REQUEST
  ======================================== */

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (loading) return;

    if (!captcha.token) {
      setError("Please complete the security verification.");
      return;
    }

    setError("");
    setLoading(true);

    try {

      const supabase = createSupabaseBrowser();

      const { error: authError } =
        await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo:
              `${window.location.origin}/auth/confirm`,
            captchaToken: captcha.token,
          }
        );


      if (authError) {

        if (
          authError.status === 429 ||
          authError.code === "over_email_send_rate_limit"
        ) {

          setError(
            "Too many requests. Please try again later."
          );

        } else {

          setError(
            "Unable to process your request. Please try again."
          );

        }

        return;

      }


      setSuccess(true);

    } catch {

      setError(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);
      captcha.reset();

    }

  };


  /* ========================================
     SUCCESS STATE
  ======================================== */

  if (success) {

    return (
      <div className="mx-auto w-full max-w-100 text-center">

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
          <MailCheck size={30} strokeWidth={1.7} />
        </div>

        <h1
          className="
            text-[28px]
            font-semibold
            tracking-tight
            md:text-[32px]
          "
        >
          Check your email.
        </h1>

        <p
          role="status"
          className="
            mt-4
            text-sm
            leading-relaxed
            text-muted
          "
        >
          If an account exists for this email address,
          you will receive a link to reset your password.
        </p>

        <p
          className="
            mt-4
            break-all
            text-sm
            font-semibold
          "
        >
          {email}
        </p>

        <p className="mt-4 text-xs text-muted">
          Remember to check your spam or junk folder.
        </p>

        <Link
          href="/login"
          className="
            mt-8
            flex w-full
            items-center justify-center gap-2
            rounded-md
            bg-brand
            px-5 py-3.5
            text-sm font-semibold
            text-foreground
            transition-colors
            hover:bg-foreground
            hover:text-white
          "
        >
          Back to Sign In

          <ArrowRight size={17} />
        </Link>

        <button
          type="button"
          onClick={() => {
            setSuccess(false);
            setError("");
          }}
          className="
            mt-5
            text-xs
            font-medium
            text-muted
            hover:text-foreground
          "
        >
          Try another email address
        </button>

      </div>
    );

  }


  /* ========================================
     FORGOT PASSWORD INTERFACE
  ======================================== */

  return (
    <div className="mx-auto w-full max-w-100">

      {/* AUTH HEADER */}

      <div className="mb-9 text-center">

        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2.5"
        >
          <Image
            src="/logos/vlink.svg"
            alt=""
            width={32}
            height={32}
          />

          <span className="text-xl font-bold tracking-tight">
            VLINK
          </span>
        </Link>

        <h1
          className="
            text-[28px]
            font-semibold
            tracking-tight
            md:text-[32px]
          "
        >
          Forgot password?
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          Enter your email address to receive a password
          reset link.
        </p>

      </div>


      {/* FORM */}

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>

          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>

          <div
            className="
              flex items-center gap-3
              rounded-md
              border border-border
              px-4
              transition-colors
              focus-within:border-brand
            "
          >

            <Mail
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="you@example.com"
              required
              disabled={loading}
              className="
                min-w-0 w-full
                bg-transparent
                py-3.5
                text-sm
                outline-none
                focus-visible:outline-none
                placeholder:text-neutral-400
              "
            />

          </div>

        </div>


        {/* ERROR */}

        {error && (
          <div
            role="alert"
            className="
              flex items-start gap-2.5
              rounded-md
              border border-red-100
              bg-red-50
              p-3
              text-xs
              text-error
            "
          >
            <AlertCircle
              size={16}
              className="mt-0.5 shrink-0"
            />

            <p>{error}</p>
          </div>
        )}


        <Captcha
          key={captcha.widgetKey}
          onVerify={captcha.setToken}
          action="forgot_password"
        />


        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={loading || !captcha.token}
          aria-busy={loading}
          className="
            flex w-full
            items-center justify-center gap-2
            rounded-md
            bg-brand
            px-5 py-3.5
            text-sm font-semibold
            text-foreground
            transition-colors duration-200
            hover:bg-foreground
            hover:text-white
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {loading ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin motion-reduce:animate-none"
              />

              Sending...
            </>
          ) : (
            <>
              Send Reset Link

              <ArrowRight size={17} />
            </>
          )}
        </button>

      </form>


      {/* BACK TO LOGIN */}

      <div className="mt-8 text-center">

        <Link
          href="/login"
          className="
            inline-flex items-center gap-2
            text-xs font-medium
            text-muted
            transition-colors
            hover:text-foreground
          "
        >
          <ArrowLeft size={15} />

          Back to Sign In
        </Link>

      </div>

    </div>
  );
}
