
"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
  MailCheck,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";
import Captcha from "../security/Captcha";
import useCaptcha from "../../hooks/useCaptcha";


/* ========================================
   INPUT STYLES
======================================== */

const inputWrapper = `
  flex items-center gap-3
  rounded-md
  border border-border
  px-4
  transition-colors
  focus-within:border-brand
`;

const inputClass = `
  min-w-0 w-full
  bg-transparent
  py-3.5
  text-sm
  outline-none
  focus-visible:outline-none
  placeholder:text-neutral-400
`;

const labelClass =
  "mb-2 block text-sm font-semibold";


/* ========================================
   REGISTER FORM
======================================== */

export default function RegisterForm() {

  const captcha = useCaptcha();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [accepted, setAccepted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");


  /* ========================================
     HANDLE REGISTER
  ======================================== */

  const handleRegister = async (event) => {

    event.preventDefault();

    if (loading) return;

    setError("");


    /* VALIDATE NAME */

    if (fullName.trim().length < 2) {

      setError("Please enter your full name.");
      return;

    }


    /* VALIDATE PASSWORD */

    if (password.length < 8) {

      setError(
        "Password must contain at least 8 characters."
      );

      return;

    }


    /* CONFIRM PASSWORD */

    if (password !== confirmPassword) {

      setError("Passwords do not match.");
      return;

    }


    /* TERMS AGREEMENT */

    if (!accepted) {

      setError(
        "Please accept the Terms of Service and Privacy Policy."
      );

      return;

    }


    if (!captcha.token) {

      setError("Please complete the security verification.");

      return;

    }


    setLoading(true);


    try {

      const supabase = createSupabaseBrowser();

      const { data, error: authError } =
        await supabase.auth.signUp({

          email: email.trim(),

          password,

          options: {

            data: {
              full_name: fullName.trim(),
            },

            emailRedirectTo:
              `${window.location.origin}/auth/confirm`,

            captchaToken: captcha.token,

          },

        });


      if (authError) {

        if (
          authError.code === "over_email_send_rate_limit"
        ) {

          setError(
            "Too many email requests. Please try again later."
          );

        } else if (
          authError.code === "email_address_not_authorized"
        ) {

          setError(
            "Email delivery is not available for this address during testing."
          );

        } else if (
          authError.code === "weak_password"
        ) {

          setError(
            "Please choose a stronger password."
          );

        } else {

          setError(
            "Unable to create an account. Please try again."
          );

        }

        return;

      }


      /* EMAIL CONFIRMATION DISABLED */

      if (data.session) {

        window.location.replace("/dashboard");
        return;

      }


      /* EMAIL VERIFICATION REQUIRED */

      setPassword("");
      setConfirmPassword("");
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

      <div
        className="
          mx-auto
          w-full max-w-[400px]
          text-center
        "
      >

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
          If registration is available for this address,
          you will receive an email with instructions
          to confirm your account.
        </p>


        <p
          className="
            mt-4
            break-all
            text-sm
            font-semibold
            text-foreground
          "
        >
          {email}
        </p>


        <p className="mt-4 text-xs text-muted">
          Please check your spam or junk folder
          if you cannot find the email.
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

      </div>

    );
  }


  /* ========================================
     REGISTER INTERFACE
  ======================================== */

  return (
    <div className="mx-auto w-full max-w-[400px]">


      {/* AUTH HEADER */}

      <div className="mb-9 text-center">

        <Link
          href="/"
          className="
            mb-7
            inline-flex
            items-center gap-2.5
          "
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
            leading-tight
            tracking-tight
            md:text-[32px]
          "
        >
          Create an account.
        </h1>

        <p className="mt-3 text-sm text-muted">
          Start managing your links with VLINK.
        </p>

      </div>


      {/* REGISTER FORM */}

      <form
        onSubmit={handleRegister}
        className="space-y-5"
      >


        {/* FULL NAME */}

        <div>

          <label
            htmlFor="full-name"
            className={labelClass}
          >
            Full name
          </label>

          <div className={inputWrapper}>

            <UserRound
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="full-name"
              name="full-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(event) =>
                setFullName(event.target.value)
              }
              placeholder="Enter your full name"
              minLength={2}
              maxLength={100}
              required
              disabled={loading}
              className={inputClass}
            />

          </div>

        </div>


        {/* EMAIL */}

        <div>

          <label
            htmlFor="email"
            className={labelClass}
          >
            Email address
          </label>

          <div className={inputWrapper}>

            <Mail
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              placeholder="you@example.com"
              required
              disabled={loading}
              className={inputClass}
            />

          </div>

        </div>


        {/* PASSWORD */}

        <div>

          <label
            htmlFor="password"
            className={labelClass}
          >
            Password
          </label>

          <div className={inputWrapper}>

            <LockKeyhole
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Create a password"
              minLength={8}
              required
              disabled={loading}
              aria-describedby="password-help"
              className={inputClass}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              aria-pressed={showPassword}
              className="
                shrink-0
                text-muted
                transition-colors
                hover:text-foreground
              "
            >

              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}

            </button>

          </div>

          <p
            id="password-help"
            className="mt-2 text-xs text-muted"
          >
            Use at least 8 characters.
          </p>

        </div>


        {/* CONFIRM PASSWORD */}

        <div>

          <label
            htmlFor="confirm-password"
            className={labelClass}
          >
            Confirm password
          </label>

          <div className={inputWrapper}>

            <LockKeyhole
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="confirm-password"
              name="confirm-password"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              placeholder="Confirm your password"
              required
              disabled={loading}
              className={inputClass}
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  (previous) => !previous
                )
              }
              aria-label={
                showConfirmPassword
                  ? "Hide confirmation password"
                  : "Show confirmation password"
              }
              aria-pressed={showConfirmPassword}
              className="
                shrink-0
                text-muted
                transition-colors
                hover:text-foreground
              "
            >

              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}

            </button>

          </div>

        </div>


        {/* TERMS AGREEMENT */}

        <div className="flex items-start gap-3">

          <input
            id="terms"
            name="terms"
            type="checkbox"
            checked={accepted}
            onChange={(event) =>
              setAccepted(event.target.checked)
            }
            required
            disabled={loading}
            className="
              mt-1
              h-4 w-4
              shrink-0
              cursor-pointer
              accent-brand
            "
          />

          <div
            className="
              text-xs
              leading-relaxed
              text-muted
            "
          >

            <label htmlFor="terms">
              I agree to the{" "}
            </label>

            <Link
              href="/legal#terms"
              target="_blank"
              rel="noopener noreferrer"
              className="
                font-medium
                text-[#9A6A25]
                hover:underline
              "
            >
              Terms of Service
            </Link>

            {" "}and{" "}

            <Link
              href="/legal#privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="
                font-medium
                text-[#9A6A25]
                hover:underline
              "
            >
              Privacy Policy.
            </Link>

          </div>

        </div>


        {/* ERROR MESSAGE */}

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
              leading-relaxed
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


        {/* REGISTER BUTTON */}

        <Captcha
          key={captcha.widgetKey}
          onVerify={captcha.setToken}
          action="register"
        />

        <button
          type="submit"
          disabled={loading || !captcha.token || !accepted}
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
                className="
                  animate-spin
                  motion-reduce:animate-none
                "
              />

              Creating account...
            </>

          ) : (

            <>
              Create Account

              <ArrowRight size={17} />
            </>

          )}

        </button>

      </form>


      {/* LOGIN LINK */}

      <p className="mt-6 text-center text-sm text-muted">

        Already have an account?{" "}

        <Link
          href="/login"
          className="
            font-semibold
            text-[#9A6A25]
            transition-colors
            hover:text-foreground
          "
        >
          Sign in
        </Link>

      </p>


      {/* BACK TO HOME */}

      <div className="mt-10 text-center">

        <Link
          href="/"
          className="
            inline-flex items-center gap-2
            text-xs font-medium
            text-muted
            transition-colors
            hover:text-foreground
          "
        >

          <ArrowLeft size={15} />

          Back to Home

        </Link>

      </div>

    </div>
  );
}
