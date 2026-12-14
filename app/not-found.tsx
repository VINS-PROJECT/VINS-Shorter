
import Link from "next/link";
import { ArrowLeft } from "lucide-react";


/* ========================================
   NOT FOUND PAGE
======================================== */

export default function NotFound() {
  return (
    <section
      className="
        flex
        min-h-[65vh]
        w-full
        items-center
        justify-center
        bg-background
        py-16
      "
    >
      <div className="container-main">

        <div className="mx-auto max-w-md text-center">


          {/* ERROR CODE */}

          <p
            className="
              text-[64px]
              font-semibold
              leading-none
              tracking-tight
              text-brand

              md:text-[80px]
            "
          >
            404
          </p>


          {/* TITLE */}

          <h1
            className="
              mt-5
              text-2xl
              font-semibold
              tracking-tight
              text-foreground

              md:text-[32px]
            "
          >
            Page not found.
          </h1>


          {/* DESCRIPTION */}

          <p
            className="
              mx-auto mt-4
              max-w-sm
              text-sm
              leading-relaxed
              text-muted
            "
          >
            The page or shortened link you're looking
            for may have been removed, expired,
            or never existed.
          </p>


          {/* BACK TO HOME */}

          <Link
            href="/"
            className="
              mt-7
              inline-flex
              items-center
              justify-center
              gap-2
              rounded-md
              bg-brand
              px-5 py-3
              text-sm
              font-semibold
              text-foreground
              transition-colors duration-200

              hover:bg-foreground
              hover:text-white
            "
          >
            <ArrowLeft size={16} />

            Back to Home
          </Link>


        </div>

      </div>
    </section>
  );
}
