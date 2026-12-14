
import type { Metadata } from "next";

import {
  CircleCheck,
  LoaderCircle,
  CircleDashed,
  Lightbulb,
} from "lucide-react";

import {
  roadmap,
  type RoadmapStatus,
} from "../../src/data/roadmap";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Roadmap",

  description:
    "Explore upcoming features, ongoing development, and the future direction of VLINK.",
};


/* ========================================
   ROADMAP CONFIGURATION
======================================== */

const sections = [
  {
    status: "completed",
    title: "Completed",
    description:
      "Features and improvements that have been implemented.",
    icon: CircleCheck,
    color: "text-green-700",
  },

  {
    status: "in-progress",
    title: "In Progress",
    description:
      "Features currently under active development.",
    icon: LoaderCircle,
    color: "text-[#9A6A25]",
  },

  {
    status: "planned",
    title: "Planned",
    description:
      "Upcoming features scheduled for future development.",
    icon: CircleDashed,
    color: "text-blue-700",
  },

  {
    status: "future",
    title: "Future Consideration",
    description:
      "Ideas and opportunities for long-term improvements.",
    icon: Lightbulb,
    color: "text-muted",
  },
] satisfies {
  status: RoadmapStatus;
  title: string;
  description: string;
  icon: typeof CircleCheck;
  color: string;
}[];


/* ========================================
   ROADMAP PAGE
======================================== */

export default function RoadmapPage() {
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
            Roadmap.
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
            Explore what we&apos;re building,
            what&apos;s coming next, and the
            future direction of VLINK.
          </p>

        </div>


        {/* ========================================
           ROADMAP SECTIONS
        ======================================== */}

        <div
          className="
            mt-14
            space-y-14

            md:mt-20
            md:space-y-20
          "
        >

          {sections.map((section) => {

            const Icon = section.icon;

            const items = roadmap.filter(
              (item) => item.status === section.status
            );

            return (
              <section
                key={section.status}
                className="
                  grid
                  grid-cols-1
                  gap-6

                  md:grid-cols-[250px_1fr]
                  md:gap-12
                "
              >


                {/* SECTION INFORMATION */}

                <div>

                  <div
                    className={`
                      flex items-center gap-2.5
                      ${section.color}
                    `}
                  >

                    <Icon
                      size={22}
                      strokeWidth={1.8}
                    />

                    <h2
                      className="
                        text-lg
                        font-semibold
                        tracking-tight
                      "
                    >
                      {section.title}
                    </h2>

                  </div>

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

                  <p className="mt-3 text-xs text-muted">
                    {items.length}{" "}
                    {items.length === 1 ? "item" : "items"}
                  </p>

                </div>


                {/* ROADMAP ITEMS */}

                <div className="space-y-7">

                  {items.length === 0 && (
                    <p className="text-sm text-muted">
                      No items at the moment.
                    </p>
                  )}

                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="flex items-start gap-4"
                    >


                      {/* STATUS ICON */}

                      <div
                        className={`
                          mt-1 shrink-0
                          ${section.color}
                        `}
                      >
                        <Icon
                          size={17}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>


                      {/* ITEM CONTENT */}

                      <div>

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

                        <p
                          className="
                            mt-2
                            max-w-xl
                            text-sm
                            leading-relaxed
                            text-muted
                          "
                        >
                          {item.description}
                        </p>

                      </div>

                    </article>
                  ))}

                </div>

              </section>
            );
          })}

        </div>


        {/* ========================================
           ROADMAP DISCLAIMER
        ======================================== */}

        <div
          className="
            mt-16
            rounded-md
            bg-surface-alt
            p-5

            md:mt-20 md:p-6
          "
        >

          <h2 className="text-sm font-semibold">
            A continuously evolving platform.
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              leading-relaxed
              text-muted
            "
          >
            This roadmap reflects the current development
            direction of VLINK. Features, priorities, and
            release schedules may change as the platform
            evolves.
          </p>

        </div>

      </div>
    </section>
  );
}
