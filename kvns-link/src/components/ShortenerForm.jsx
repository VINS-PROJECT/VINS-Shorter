
"use client";

import { useState } from "react";
import Captcha from "./security/Captcha";
import useCaptcha from "../hooks/useCaptcha";

import {
  Link2,
  ArrowRight,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";


/* ========================================
   CONFIGURATION
======================================== */

const DOMAIN = "kvns.web.id";


/* ========================================
   SHORTENER FORM
======================================== */

/**
 * @param {{ onCreated?: () => void }} [props]
 */
export default function ShortenerForm({ onCreated } = {}) {
  const captcha = useCaptcha();
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");

  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);


  /* ========================================
     HANDLE SUBMIT
  ======================================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setResult("");
    setCopied(false);

    const destination = url.trim();
    const customAlias = alias.trim();

    if (!destination) {
      setError("Please enter a destination URL.");
      return;
    }

    try {
      const parsedURL = new URL(destination);

      if (
        parsedURL.protocol !== "https:" &&
        parsedURL.protocol !== "http:"
      ) {
        throw new Error("Invalid protocol");
      }
    } catch {
      setError("Please enter a valid HTTP or HTTPS URL.");
      return;
    }

    if (
      customAlias &&
      !/^[a-zA-Z0-9_-]{3,32}$/.test(customAlias)
    ) {
      setError(
        "Custom alias must contain 3–32 letters, numbers, hyphens, or underscores."
      );
      return;
    }

    if (!captcha.token) {
      setError("Please complete the security verification.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          url: destination,
          alias: customAlias,
          captchaToken: captcha.token,
        }),
      });

      if (response.status === 404) {
        throw new Error(
          "The URL shortening service is not available yet."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to shorten the URL."
        );
      }

      if (!data.shortUrl) {
        throw new Error("Invalid response from the server.");
      }

      setResult(data.shortUrl);
      onCreated?.();

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
      captcha.reset();
    }
  };


  /* ========================================
     COPY LINK
  ======================================== */

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      setError("Unable to copy the link.");
    }
  };


  /* ========================================
     RESET FORM
  ======================================== */

  const handleReset = () => {
    setUrl("");
    setAlias("");
    setResult("");
    setError("");
    setCopied(false);
  };


  return (
    <section
      id="shortener"
      className="w-full scroll-mt-8 pb-16 md:pb-24"
    >

      <div className="container-main">

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mx-auto max-w-xl"
        >

          <form
            onSubmit={handleSubmit}
            noValidate
            className="
              space-y-5
              rounded-lg
              border border-border
              bg-surface
              p-5
              md:p-7
            "
          >

            {/* DESTINATION URL */}

            <div>

              <label
                htmlFor="destination-url"
                className="mb-2 block text-sm font-semibold"
              >
                Destination URL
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
                <Link2
                  size={18}
                  className="shrink-0 text-muted"
                />

                <input
                  id="destination-url"
                  type="url"
                  value={url}
                  onChange={(event) =>
                    setUrl(event.target.value)
                  }
                  placeholder="https://example.com/your-long-url"
                  disabled={loading}
                  required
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


            {/* CUSTOM ALIAS */}

            <div>

              <label
                htmlFor="custom-alias"
                className="mb-2 block text-sm font-semibold"
              >
                Custom alias

                <span className="ml-1 font-normal text-muted">
                  (optional)
                </span>
              </label>

              <div
                className="
                  flex items-center
                  overflow-hidden
                  rounded-md
                  border border-border
                  transition-colors
                  focus-within:border-brand
                "
              >

                <span
                  className="
                    shrink-0
                    border-r border-border
                    bg-surface-alt
                    px-3 py-3.5
                    text-xs text-muted
                    sm:px-4 sm:text-sm
                  "
                >
                  {DOMAIN}/
                </span>

                <input
                  id="custom-alias"
                  type="text"
                  value={alias}
                  onChange={(event) =>
                    setAlias(event.target.value)
                  }
                  placeholder="your-link"
                  disabled={loading}
                  maxLength={32}
                  aria-describedby="alias-help"
                  className="
                    min-w-0 w-full
                    bg-transparent
                    px-3 py-3.5
                    text-sm
                    outline-none
                    focus-visible:outline-none
                    placeholder:text-neutral-400
                  "
                />

              </div>

              <p
                id="alias-help"
                className="mt-2 text-xs leading-relaxed text-muted"
              >
                Leave blank to generate a random short link.
              </p>

            </div>


            {/* ERROR MESSAGE */}

            <AnimatePresence>

              {error && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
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

                </motion.div>
              )}

            </AnimatePresence>


            {/* SUBMIT BUTTON */}

            <Captcha
              key={captcha.widgetKey}
              onVerify={captcha.setToken}
              action="shorten"
            />

            <button
              type="submit"
              disabled={loading || !captcha.token}
              className="
                flex w-full
                items-center justify-center gap-2.5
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
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />

                  Shortening...
                </>
              ) : (
                <>
                  <Link2 size={18} />

                  Shorten Link

                  <ArrowRight size={16} />
                </>
              )}

            </button>

          </form>


          {/* RESULT SECTION */}

          <AnimatePresence>

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                aria-live="polite"
                className="
                  mt-4
                  rounded-lg
                  border border-border
                  bg-surface
                  p-5 md:p-6
                "
              >

                <div className="mb-4 flex items-center gap-2">

                  <Check
                    size={17}
                    className="text-success"
                  />

                  <h2 className="text-sm font-semibold">
                    Your link is ready!
                  </h2>

                </div>

                <div
                  className="
                    flex items-center gap-2
                    rounded-md
                    bg-surface-alt
                    p-3
                  "
                >

                  <a
                    href={result}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      flex min-w-0 flex-1
                      items-center gap-2
                      text-sm font-medium
                      hover:underline
                    "
                  >
                    <span className="truncate">
                      {result}
                    </span>

                    <ExternalLink
                      size={14}
                      className="shrink-0 text-muted"
                    />

                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={copied ? "Copied" : "Copy link"}
                    className="
                      flex shrink-0
                      items-center justify-center gap-2
                      rounded-md
                      bg-foreground
                      px-3 py-2
                      text-xs font-medium
                      text-white
                      transition-colors
                      hover:bg-brand
                      hover:text-foreground
                    "
                  >

                    {copied ? (
                      <Check size={15} />
                    ) : (
                      <Copy size={15} />
                    )}

                    {copied ? "Copied" : "Copy"}

                  </button>

                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="
                    mt-4
                    text-xs font-medium
                    text-muted
                    transition-colors
                    hover:text-foreground
                  "
                >
                  Create another link
                </button>

              </motion.div>
            )}

          </AnimatePresence>

        </motion.div>

      </div>

    </section>
  );
}
