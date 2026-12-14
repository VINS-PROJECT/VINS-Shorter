
import type { Metadata } from "next";

import {
  Scale,
  ShieldCheck,
  ShieldAlert,
  Accessibility,
} from "lucide-react";

import {
  legal,
  legalVersion,
} from "../../src/data/legal";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Legal",

  description:
    "Explore VLINK's terms of service, privacy policy, acceptable use policy, and accessibility statement.",
};


/* ========================================
   ICON CONFIGURATION
======================================== */

const icons = {
  terms: Scale,
  privacy: ShieldCheck,
  "acceptable-use": ShieldAlert,
  accessibility: Accessibility,
};


/* ========================================
   LEGAL PAGE
======================================== */

export default function LegalPage() {
  return (
    <section
      className="
        w-full
        bg-background
        pt-12 pb-20

        md:pt-16 md:pb-24
      "
    >
      <div className="container-main">


        {/* ========================================
           PAGE HEADER
        ======================================== */}

        <div className="max-w-3xl">

          <h1
            className="
              text-[32px]
              font-semibold
              leading-tight
              tracking-tight

              md:text-[40px]
            "
          >
            Legal.
          </h1>

          <p
            className="
              mt-4
              max-w-2xl
              text-sm
              leading-relaxed
              text-muted

              md:text-base
            "
          >
            Learn more about our policies, terms,
            and commitments to responsible
            digital experiences.
          </p>

          <p className="mt-5 text-xs text-muted">
            Version {legalVersion} · Pre-release draft
          </p>

        </div>


        {/* ========================================
           LEGAL LAYOUT
        ======================================== */}

        <div
          className="
            mt-12
            grid
            grid-cols-1
            items-start
            gap-10

            md:mt-16
            lg:grid-cols-[240px_1fr]
            lg:gap-16
          "
        >


          {/* ========================================
             SIDEBAR NAVIGATION
          ======================================== */}

          <aside
            className="
              lg:sticky
              lg:top-10
            "
          >

            <nav aria-label="Legal navigation">

              <h2 className="text-sm font-semibold">
                On this page
              </h2>

              <ul className="mt-5 space-y-4">

                {legal.map((section) => (
                  <li key={section.id}>

                    <a
                      href={`#${section.id}`}
                      className="
                        block
                        text-sm
                        text-muted
                        transition-colors duration-200
                        hover:text-[#9A6A25]
                      "
                    >
                      {section.title}
                    </a>

                  </li>
                ))}

              </ul>

            </nav>

          </aside>


          {/* ========================================
             LEGAL CONTENT
          ======================================== */}

          <div className="min-w-0 space-y-16 md:space-y-20">

            {legal.map((section) => {

              const Icon =
                icons[section.id as keyof typeof icons]
                ?? Scale;

              return (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-12"
                >


                  {/* SECTION ICON */}

                  <div
                    className="
                      mb-5
                      flex h-11 w-11
                      items-center justify-center
                      rounded-md
                      bg-brand-soft
                      text-[#9A6A25]
                    "
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.8}
                    />
                  </div>


                  {/* SECTION TITLE */}

                  <h2
                    className="
                      text-2xl
                      font-semibold
                      tracking-tight

                      md:text-[28px]
                    "
                  >
                    {section.title}
                  </h2>

                  <p
                    className="
                      mt-3
                      text-sm
                      leading-relaxed
                      text-muted
                    "
                  >
                    {section.description}
                  </p>


                  {/* LEGAL SUBSECTIONS */}

                  <div className="mt-8 space-y-8">

                    {section.content.map((item) => (
                      <div key={item.title}>

                        <h3
                          className="
                            text-base
                            font-semibold
                            tracking-tight
                            text-foreground
                          "
                        >
                          {item.title}
                        </h3>

                        <div className="mt-3 space-y-3">

                          {item.paragraphs.map(
                            (paragraph, index) => (
                              <p
                                key={index}
                                className="
                                  max-w-3xl
                                  text-sm
                                  leading-loose
                                  text-muted
                                "
                              >
                                {paragraph}
                              </p>
                            )
                          )}

                        </div>

                      </div>
                    ))}

                  </div>

                </article>
              );
            })}


            {/* ========================================
               POLICY NOTICE
            ======================================== */}

            <div
              className="
                rounded-md
                bg-surface-alt
                p-5
                md:p-6
              "
            >

              <h2 className="text-sm font-semibold">
                Policy Updates
              </h2>

              <p
                className="
                  mt-2
                  text-sm
                  leading-relaxed
                  text-muted
                "
              >
                These policies are preliminary drafts
                prepared during platform development.
                They will be reviewed and updated
                before VLINK becomes publicly available.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
