
import "server-only";

import { createSupabaseAdmin } from "./supabase/server";


/* ========================================
   RATE LIMIT TYPES
======================================== */

type RateLimitResult = {

  allowed: boolean;

  unavailable: boolean;

};


/* ========================================
   RATE LIMIT CONFIGURATION
======================================== */

const LIMITS = {

  guestCreate: 30,

  userCreate: 10,

  userManage: 20,

};


/* ========================================
   CONSUME RATE LIMIT
======================================== */

async function consumeRateLimit(

  bucket: string,

  limit: number

): Promise<RateLimitResult> {

  try {

    const supabase = createSupabaseAdmin();

    const { data, error } = await supabase.rpc(

      "consume_rate_limit",

      {
        p_bucket: bucket,
        p_limit: limit,
      }

    );


    if (error) {

      console.error(
        "Rate limit error:",
        error.code
      );

      return {
        allowed: false,
        unavailable: true,
      };

    }


    return {

      allowed: data === true,

      unavailable: false,

    };


  } catch {

    return {
      allowed: false,
      unavailable: true,
    };

  }

}


/* ========================================
   CREATE LINK LIMIT
======================================== */

export async function limitCreateLink(

  userId: string | null

) {

  if (userId) {

    return consumeRateLimit(

      `shorten:user:${userId}`,

      LIMITS.userCreate

    );

  }


  return consumeRateLimit(

    "shorten:guest",

    LIMITS.guestCreate

  );

}


/* ========================================
   MANAGE LINK LIMIT
======================================== */

export async function limitManageLink(

  userId: string

) {

  return consumeRateLimit(

    `manage:user:${userId}`,

    LIMITS.userManage

  );

}


/* ========================================
   REPORT ABUSE RATE LIMIT
======================================== */

export async function limitReportAbuse() {

  return consumeRateLimit(

    "report:public",

    20

  );

}
