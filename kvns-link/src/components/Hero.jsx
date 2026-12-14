
"use client";

import { motion } from "framer-motion";


/* ========================================
   HERO SECTION
======================================== */

export default function Hero() {
  return (
    <section
      className="
        relative
        w-full
        bg-background
        pt-16 pb-10
        md:pt-24 md:pb-12
      "
    >
      <div className="container-main">

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="
            mx-auto
            max-w-2xl
            text-center
          "
        >

          {/* TITLE */}

          <h1
            className="
              text-[32px]
              font-semibold
              leading-tight
              tracking-tight

              md:text-[40px]
            "
          >
            Short links.

            <br />

            <span className="text-brand">
              Endless possibilities.
            </span>
          </h1>


          {/* DESCRIPTION */}

          <p
            className="
              mx-auto mt-5
              max-w-lg
              text-sm
              leading-relaxed
              text-muted

              md:text-base
            "
          >
            Transform long URLs into short, memorable,
            and shareable links. Simple, fast,
            and built for everyone.
          </p>

        </motion.div>

      </div>
    </section>
  );
}
