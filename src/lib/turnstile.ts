
import "server-only";


/* ========================================
   TURNSTILE RESPONSE
======================================== */

type TurnstileResponse = {

  success: boolean;

  hostname?: string;

  action?: string;

  "error-codes"?: string[];

};


/* ========================================
   VALIDATE CAPTCHA TOKEN
======================================== */

export async function verifyCaptcha(

  token: unknown,

  expectedAction: string

): Promise<boolean> {

  const secretKey =
    process.env.TURNSTILE_SECRET_KEY;

  const appURL =
    process.env.NEXT_PUBLIC_APP_URL;


  if (

    !secretKey ||

    !appURL ||

    typeof token !== "string" ||

    !token ||

    token.length > 2048

  ) {

    return false;

  }


  try {

    const formData = new URLSearchParams();

    formData.set("secret", secretKey);

    formData.set("response", token);


    /* CLOUDFLARE SITEVERIFY */

    const response = await fetch(

      "https://challenges.cloudflare.com/turnstile/v0/siteverify",

      {

        method: "POST",

        headers: {
          "Content-Type":
            "application/x-www-form-urlencoded",
        },

        body: formData,

        cache: "no-store",

        signal: AbortSignal.timeout(5000),

      }

    );


    if (!response.ok) {

      return false;

    }


    const data =
      await response.json() as TurnstileResponse;


    /* VERIFY HOSTNAME AND ACTION */

    const expectedHostname =
      new URL(appURL).hostname;


    return (

      data.success === true &&

      data.hostname === expectedHostname &&

      data.action === expectedAction

    );


  } catch {

    return false;

  }

}
