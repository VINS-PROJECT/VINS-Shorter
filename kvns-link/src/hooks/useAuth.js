
"use client";

import { useState, useEffect } from "react";
import { createSupabaseBrowser } from "../lib/supabase/client";


/* ========================================
   AUTHENTICATION HOOK
======================================== */

export default function useAuth() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  /* ========================================
     AUTH STATE LISTENER
  ======================================== */

  useEffect(() => {

    const supabase = createSupabaseBrowser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {

        setUser(session?.user ?? null);
        setLoading(false);

      }
    );


    return () => {

      subscription.unsubscribe();

    };

  }, []);


  /* ========================================
     SIGN OUT
  ======================================== */

  const signOut = async () => {

    const supabase = createSupabaseBrowser();

    const { error } = await supabase.auth.signOut({
      scope: "local",
    });

    if (error) {
      throw error;
    }

    window.location.replace("/");

  };


  return {
    user,
    loading,
    signOut,
  };

}
