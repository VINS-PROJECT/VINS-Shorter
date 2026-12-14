
"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";
import Captcha from "../security/Captcha";
import useCaptcha from "../../hooks/useCaptcha";


/* ========================================
   LOGIN FORM
======================================== */

export default function LoginForm() {

  const captcha = useCaptcha();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  /* ========================================
     HANDLE LOGIN
  ======================================== */

  const handleLogin = async (event) => {

    event.preventDefault();

    if (loading) return;

    setError("");

    if (!captcha.token) {
      setError("Please complete the security verification.");
      return;
    }

    setLoading(true);

    try {

      const supabase = createSupabaseBrowser();

      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
          options: {
            captchaToken: captcha.token,
          },
        });


      if (authError) {

        if (authError.code === "email_not_confirmed") {

          setError(
            "Please verify your email address before signing in."
          );

        } else if (authError.code === "invalid_credentials") {

          setError(
            "Invalid email address or password."
          );

        } else {

          setError(
            "Unable to sign in. Please try again."
          );

        }

        return;

      }


      /* SUCCESS REDIRECT */

      window.location.replace("/dashboard");


    } catch {

      setError(
        "Something went wrong. Please try again."
      );

    } finally {
      captcha.reset();
      setLoading(false);
    }

  };


  return (
    <div className="mx-auto w-full max-w-[400px]">


      {/* ========================================
         AUTH HEADER
      ======================================== */}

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
          Welcome back.
        </h1>


        <p className="mt-3 text-sm text-muted">
          Sign in to manage your links.
        </p>

      </div>


      {/* ========================================
         LOGIN FORM
      ======================================== */}

      <form
        onSubmit={handleLogin}
        className="space-y-5"
      >


        {/* EMAIL ADDRESS */}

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


        {/* PASSWORD */}

        <div>

          <div
            className="
              mb-2
              flex items-center
              justify-between gap-2
            "
          >

            <label
              htmlFor="password"
              className="text-sm font-semibold"
            >
              Password
            </label>

            <Link
              href="/forgot-password"
              className="
                text-xs
                font-medium
                text-[#9A6A25]
                transition-colors
                hover:text-foreground
              "
            >
              Forgot password?
            </Link>

          </div>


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

            <LockKeyhole
              size={18}
              className="shrink-0 text-muted"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              placeholder="Enter your password"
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
                rounded-sm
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


        <Captcha
          key={captcha.widgetKey}
          onVerify={captcha.setToken}
          action="login"
        />


        {/* SIGN IN BUTTON */}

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

              Signing in...
            </>
          ) : (
            <>
              Sign In

              <ArrowRight size={17} />
            </>
          )}

        </button>

      </form>


      {/* ========================================
         REGISTER LINK
      ======================================== */}

      <p
        className="
          mt-6
          text-center
          text-sm
          text-muted
        "
      >

        Don&apos;t have an account?{" "}

        <Link
          href="/register"
          className="
            font-semibold
            text-[#9A6A25]
            transition-colors
            hover:text-foreground
          "
        >
          Create account
        </Link>

      </p>


      {/* ========================================
         BACK TO HOME
      ======================================== */}

      <div className="mt-10 text-center">

        <Link
          href="/"
          className="
            inline-flex items-center gap-2
            text-xs
            font-medium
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
