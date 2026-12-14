
"use client";

import { Turnstile } from "@marsidev/react-turnstile";


/* ========================================
   CLOUDFLARE TURNSTILE
======================================== */

export default function Captcha({
  onVerify,
  action = "auth",
}) {

  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;


  /* MISSING CONFIGURATION */

  if (!siteKey) {

    return (
      <p
        role="alert"
        className="text-xs text-error"
      >
        Security verification is unavailable.
      </p>
    );

  }


  return (
    <div className="w-full">

      <Turnstile
        siteKey={siteKey}

        onSuccess={(token) => {
          onVerify(token);
        }}

        onExpire={() => {
          onVerify("");
        }}

        onError={() => {
          onVerify("");
        }}

        onTimeout={() => {
          onVerify("");
        }}

        options={{
          theme: "light",
          size: "flexible",
          action,
          refreshExpired: "auto",
          retry: "auto",
          appearance: "always",
        }}
      />

    </div>
  );

}
