
import type { Metadata } from "next";

import {
  Plus,
  ArrowUpRight,
  Wrench,
  Minus,
} from "lucide-react";

import {
  changelog,
  type ChangeCategory,
} from "../../src/data/changelog";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Changelog",

  description:
    "Explore the latest releases, improvements, fixes, and updates to VLINK.",
};


/* ========================================
   CATEGORY CONFIGURATION
======================================== */

const categoryConfig = {
  Added: {
    icon: Plus,
    color: "text-green-700",
  },

  Improved: {
    icon: ArrowUpRight,
    color: "text-blue-700",
  },

  Fixed: {
    icon: Wrench,
    color: "text-amber-700",
  },

  Removed: {
    icon: Minus,
    color: "text-red-700",
  },
} satisfies Record<
  ChangeCategory,
  {
    icon: typeof Plus;
    color: string;
  }
>;


/* ========================================
   CHANGELOG PAGE
======================================== */

export default function ChangelogPage() {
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
            Changelog.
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
            Discover the latest updates, improvements,
            and changes to VLINK as the platform
            continues to evolve.
          </p>

        </div>


        {/* ========================================
           CHANGELOG TIMELINE
        ======================================== */}

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">

          {changelog.map((release) => (
            <article
              key={release.version}
              className="
                grid
                grid-cols-1
                gap-6

                md:grid-cols-[200px_1fr]
                md:gap-12
              "
            >


              {/* VERSION INFORMATION */}

              <div>

                <h2
                  className="
                    text-2xl
                    font-semibold
                    tracking-tight

                    md:text-[28px]
                  "
                >
                  v{release.version}
                </h2>

                {release.date ? (
                  <p className="mt-2 text-sm text-muted">
                    {release.date}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    In development
                  </p>
                )}

              </div>


              {/* RELEASE CONTENT */}

              <div
                className="
                  relative
                  border-l-2
                  border-brand
                  pl-6

                  md:pl-10
                "
              >

                {/* TIMELINE DOT */}

                <span
                  aria-hidden="true"
                  className="
                    absolute
                    -left-[6px]
                    top-2
                    h-2.5 w-2.5
                    rounded-full
                    bg-brand
                  "
                />


                {/* RELEASE TITLE */}

                <h3
                  className="
                    text-xl
                    font-semibold
                    tracking-tight

                    md:text-2xl
                  "
                >
                  {release.title}
                </h3>


                {/* RELEASE DESCRIPTION */}

                <p
                  className="
                    mt-3
                    max-w-2xl
                    text-sm
                    leading-loose
                    text-muted
                  "
                >
                  {release.description}
                </p>


                {/* CHANGE CATEGORIES */}

                <div className="mt-8 space-y-8">

                  {release.changes.map((change) => {

                    const config =
                      categoryConfig[change.category];

                    const Icon = config.icon;

                    return (
                      <div key={change.category}>


                        {/* CATEGORY TITLE */}

                        <div
                          className={`
                            flex items-center gap-2
                            ${config.color}
                          `}
                        >
                          <Icon
                            size={17}
                            strokeWidth={2}
                          />

                          <h4 className="text-sm font-semibold">
                            {change.category}
                          </h4>

                        </div>


                        {/* CHANGE LIST */}

                        <ul
                          className="
                            mt-3
                            list-disc
                            space-y-2
                            pl-5
                            text-sm
                            leading-relaxed
                            text-muted
                            marker:text-neutral-400
                          "
                        >

                          {change.items.map((item) => (
                            <li key={item}>
                              {item}
                            </li>
                          ))}

                        </ul>

                      </div>
                    );
                  })}

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
