
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  CircleCheck,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";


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


/* ========================================
   PASSWORD FIELD
======================================== */

function PasswordField({
  id,
  label,
  value,
  onChange,
  disabled,
  placeholder,
}) {

  const [visible, setVisible] = useState(false);

  return (
    <div>

      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold"
      >
        {label}
      </label>

      <div className={inputWrapper}>

        <LockKeyhole
          size={18}
          className="shrink-0 text-muted"
        />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder={placeholder}
          minLength={8}
          required
          disabled={disabled}
          className={inputClass}
        />

        <button
          type="button"
          onClick={() =>
            setVisible((previous) => !previous)
          }
          aria-label={
            visible ? "Hide password" : "Show password"
          }
          aria-pressed={visible}
          className="
            shrink-0
            text-muted
            transition-colors
            hover:text-foreground
          "
        >

          {visible ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}

        </button>

      </div>

    </div>
  );

}


/* ========================================
   RESET PASSWORD FORM
======================================== */

export default function ResetPasswordForm() {

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [error, setError] = useState("");


  /* ========================================
     HANDLE RESET PASSWORD
  ======================================== */

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (loading) return;

    setError("");

    if (password.length < 8) {

      setError(
        "Password must contain at least 8 characters."
      );

      return;

    }


    if (password !== confirmPassword) {

      setError("Passwords do not match.");
      return;

    }


    setLoading(true);


    try {

      const supabase = createSupabaseBrowser();

      const { error: authError } =
        await supabase.auth.updateUser({
          password,
        });


      if (authError) {

        if (authError.code === "same_password") {

          setError(
            "Please choose a different password."
          );

        } else if (authError.code === "weak_password") {

          setError(
            "Please choose a stronger password."
          );

        } else {

          setError(
            "Unable to update your password. Your session may have expired."
          );

        }

        return;

      }


      /* PASSWORD UPDATED */

      setPassword("");
      setConfirmPassword("");
      setSuccess(true);


      /* SIGN OUT RECOVERY SESSION */

      const { error: signOutError } =
        await supabase.auth.signOut({
          scope: "local",
        });

      setSignedOut(!signOutError);


    } catch {

      setError(
        "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };


  /* ========================================
     SUCCESS STATE
  ======================================== */

  if (success) {

    return (
      <div className="mx-auto w-full max-w-[400px] text-center">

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
          <CircleCheck size={30} strokeWidth={1.7} />
        </div>

        <h1
          className="
            text-[28px]
            font-semibold
            tracking-tight
            md:text-[32px]
          "
        >
          Password updated.
        </h1>

        <p
          role="status"
          className="mt-4 text-sm leading-relaxed text-muted"
        >
          Your password has been successfully updated.
        </p>

        {loading ? (

          <p className="mt-5 text-sm text-muted">
            Completing your request...
          </p>

        ) : (

          <Link
            href={signedOut ? "/login" : "/dashboard"}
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

            {signedOut
              ? "Sign In"
              : "Continue to Dashboard"}

            <ArrowRight size={17} />

          </Link>

        )}

      </div>
    );

  }


  /* ========================================
     RESET PASSWORD INTERFACE
  ======================================== */

  return (
    <div className="mx-auto w-full max-w-[400px]">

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
          Reset password.
        </h1>

        <p className="mt-3 text-sm text-muted">
          Create a new password for your account.
        </p>

      </div>


      {/* RESET PASSWORD FORM */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <PasswordField
          id="new-password"
          label="New password"
          placeholder="Enter your new password"
          value={password}
          onChange={setPassword}
          disabled={loading}
        />

        <PasswordField
          id="confirm-password"
          label="Confirm password"
          placeholder="Confirm your new password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          disabled={loading}
        />

        <p className="text-xs text-muted">
          Use at least 8 characters for your password.
        </p>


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
              text-xs text-error
            "
          >
            <AlertCircle
              size={16}
              className="mt-0.5 shrink-0"
            />

            <p>{error}</p>
          </div>

        )}


        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          disabled={loading}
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

              Updating password...
            </>

          ) : (

            <>
              Update Password

              <ArrowRight size={17} />
            </>

          )}

        </button>

      </form>

    </div>
  );

}
