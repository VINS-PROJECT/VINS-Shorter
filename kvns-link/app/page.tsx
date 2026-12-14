
import type { Metadata } from "next";

import Hero from "../src/components/Hero";
import ShortenerForm from "../src/components/ShortenerForm";
import Features from "../src/components/Features";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {

  alternates: {

    canonical: "/",

  },

};


/* ========================================
   HOME PAGE
======================================== */

export default function HomePage() {

  return (
    <>

      <Hero />

      <ShortenerForm />

      <Features />

    </>
  );

}
