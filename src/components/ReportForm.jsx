
"use client";

import { useState } from "react";

import Link from "next/link";
import Captcha from "./security/Captcha";
import useCaptcha from "../hooks/useCaptcha";

import {
  ShieldAlert,
  Flag,
  Link2,
  LoaderCircle,
  CircleCheck,
  AlertCircle,
  ArrowRight,
} from "lucide-react";


/* ========================================
   REPORT REASONS
======================================== */

const reasons = [

  {
    value: "phishing",
    label: "Phishing or impersonation",
    description:
      "Fake websites designed to steal personal information.",
  },

  {
    value: "malware",
    label: "Malware or harmful software",
    description:
      "Links containing harmful downloads or malicious software.",
  },

  {
    value: "spam",
    label: "Spam or unwanted content",
    description:
      "Unsolicited or misleading promotional content.",
  },

  {
    value: "scam",
    label: "Fraud or scam",
    description:
      "Deceptive websites or fraudulent activities.",
  },

  {
    value: "illegal",
    label: "Illegal or harmful content",
    description:
      "Content that may violate applicable laws or safety policies.",
  },

  {
    value: "other",
    label: "Other",
    description:
      "Other violations of VLINK's terms of service.",
  },

];


/* ========================================
   STYLES
======================================== */

const inputClass = `
  w-full rounded-md
  border border-border
  bg-background
  px-4 py-3.5
  text-sm outline-none
  transition-colors
  focus:border-brand
  disabled:opacity-60
`;

const primaryButton = `
  inline-flex items-center justify-center gap-2
  rounded-md bg-brand
  px-5 py-3.5
  text-sm font-semibold
  text-foreground
  transition-colors duration-200
  hover:bg-foreground hover:text-white
  disabled:opacity-50
`;


/* ========================================
   REPORT FORM
======================================== */

export default function ReportForm() {

  const captcha = useCaptcha();

  const [shortUrl, setShortUrl] = useState("");

  const [reason, setReason] = useState("");

  const [details, setDetails] = useState("");

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState("");


  /* ======================================
     SUBMIT REPORT
  ====================================== */

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (loading) return;

    setError("");

    if (!shortUrl.trim() || !reason || !captcha.token) {

      setError(
        !captcha.token
          ? "Please complete the security verification."
          : "Please provide a short link and select a reason."
      );

      return;

    }


    setLoading(true);

    try {

      const response = await fetch("/api/report", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          shortUrl: shortUrl.trim(),

          reason,

          details: details.trim(),

          captchaToken: captcha.token,

        }),

      });


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.error || "Unable to submit report."
        );

      }


      setSuccess(true);

      setDetails("");

    } catch (err) {

      setError(
        err.message || "Something went wrong."
      );

    } finally {

      setLoading(false);
      captcha.reset();

    }

  };


  /* ======================================
     RESET FORM
  ====================================== */

  const resetForm = () => {

    setShortUrl("");
    setReason("");
    setDetails("");
    setError("");
    setSuccess(false);

  };


  /* ======================================
     SUCCESS STATE
  ====================================== */

  if (success) {

    return (
      <div className="mx-auto max-w-lg py-16 text-center">

        <div
          className="
            mx-auto flex h-16 w-16
            items-center justify-center
            rounded-full bg-brand-soft
            text-[#9A6A25]
          "
        >

          <CircleCheck
            size={32}
            strokeWidth={1.7}
          />

        </div>


        <h1
          className="
            mt-6 text-[28px]
            font-semibold tracking-tight
            md:text-[36px]
          "
        >
          Report submitted.
        </h1>


        <p className="mt-4 text-sm leading-relaxed text-muted">

          Thank you for helping us keep VLINK safe.
          Your report has been received for review.

        </p>


        <p className="mt-4 break-all text-sm font-semibold">
          {shortUrl}
        </p>


        <div className="mt-8 flex flex-col gap-3">

          <Link
            href="/"
            className={primaryButton}
          >

            Back to Home

            <ArrowRight size={17} />

          </Link>


          <button
            type="button"
            onClick={resetForm}
            className="
              rounded-md border border-border
              px-5 py-3.5 text-sm font-medium
              transition-colors
              hover:bg-foreground hover:text-white
            "
          >

            Report Another Link

          </button>

        </div>

      </div>
    );

  }


  /* ======================================
     REPORT INTERFACE
  ====================================== */

  return (
    <div className="mx-auto w-full max-w-[560px]">


      {/* HEADER */}

      <div className="mb-10">

        <ShieldAlert
          size={36}
          strokeWidth={1.6}
          className="mb-5 text-[#9A6A25]"
        />


        <h1
          className="
            text-[30px]
            font-semibold tracking-tight
            md:text-[40px]
          "
        >
          Report a link.
        </h1>


        <p className="mt-4 text-sm leading-relaxed text-muted">

          Help us keep VLINK safe. Report shortened
          links that violate our terms or contain
          harmful content.

        </p>

      </div>


      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="space-y-8"
      >


        {/* SHORT URL */}

        <div>

          <label
            htmlFor="short-url"
            className="mb-2 block text-sm font-semibold"
          >

            Short link

          </label>


          <div className="relative">

            <Link2
              size={18}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2 text-muted
              "
            />


            <input
              id="short-url"
              type="text"
              value={shortUrl}
              onChange={(e) =>
                setShortUrl(e.target.value)
              }
              placeholder="https://kvns.web.id/example"
              maxLength={2048}
              required
              disabled={loading}
              className={`${inputClass} pl-11`}
            />

          </div>


          <p className="mt-2 text-xs text-muted">

            Enter a VLINK short URL or its alias.

          </p>

        </div>


        {/* REASON */}

        <fieldset disabled={loading}>

          <legend className="mb-4 text-sm font-semibold">

            Reason for reporting

          </legend>


          <div className="space-y-2">

            {reasons.map((item) => (

              <label
                key={item.value}
                className={`
                  flex cursor-pointer
                  items-start gap-3
                  rounded-md border p-4
                  transition-colors

                  ${
                    reason === item.value

                      ? "border-brand bg-brand-soft"

                      : "border-border hover:border-brand"
                  }
                `}
              >

                <input
                  type="radio"
                  name="reason"
                  value={item.value}
                  checked={reason === item.value}
                  onChange={() => setReason(item.value)}
                  required
                  className="
                    mt-1 h-4 w-4 shrink-0
                    accent-[#9A6A25]
                  "
                />


                <div>

                  <p className="text-sm font-medium">

                    {item.label}

                  </p>


                  <p className="mt-1 text-xs leading-relaxed text-muted">

                    {item.description}

                  </p>

                </div>

              </label>

            ))}

          </div>

        </fieldset>


        {/* ADDITIONAL DETAILS */}

        <div>

          <label
            htmlFor="details"
            className="mb-2 block text-sm font-semibold"
          >

            Additional details

            <span className="ml-2 text-xs font-normal text-muted">
              Optional
            </span>

          </label>


          <textarea
            id="details"
            rows={5}
            value={details}
            onChange={(e) =>
              setDetails(e.target.value)
            }
            maxLength={1000}
            disabled={loading}
            placeholder="Tell us more about the issue..."
            className={`${inputClass} resize-y`}
          />


          <div className="mt-2 flex justify-between gap-4">

            <p className="text-xs text-muted">
              Do not include passwords or sensitive personal information.
            </p>


            <span className="shrink-0 text-xs text-muted">

              {details.length}/1000

            </span>

          </div>

        </div>


        {/* ERROR */}

        {error && (

          <div
            role="alert"
            className="
              flex items-start gap-3
              rounded-md bg-red-50
              p-4 text-sm text-error
            "
          >

            <AlertCircle
              size={18}
              className="shrink-0"
            />

            <p>{error}</p>

          </div>

        )}


        {/* CAPTCHA */}

        <Captcha
          key={captcha.widgetKey}
          onVerify={captcha.setToken}
          action="report"
        />


        {/* SUBMIT */}

        <button
          type="submit"
          disabled={
            loading ||
            !reason ||
            !shortUrl.trim() ||
            !captcha.token
          }
          className={`${primaryButton} w-full`}
        >

          {loading ? (

            <LoaderCircle
              size={18}
              className="animate-spin"
            />

          ) : (

            <Flag size={18} />

          )}


          {loading
            ? "Submitting report..."
            : "Submit Report"}

        </button>


        {/* DISCLAIMER */}

        <p className="text-center text-xs leading-relaxed text-muted">

          Reports are reviewed manually. Submitting
          a report does not automatically disable a link.

        </p>

      </form>

    </div>
  );

}
