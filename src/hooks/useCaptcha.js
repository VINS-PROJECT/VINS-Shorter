
"use client";

import { useState } from "react";


/* ========================================
   CAPTCHA HOOK
======================================== */

export default function useCaptcha() {

  const [token, setToken] = useState("");

  const [widgetKey, setWidgetKey] =
    useState(0);


  /* RESET CAPTCHA */

  const reset = () => {

    setToken("");

    setWidgetKey(
      (previous) => previous + 1
    );

  };


  return {

    token,

    setToken,

    widgetKey,

    reset,

  };

}
