
"use client";

import { motion } from "framer-motion";

import {
  Link2,
  PencilLine,
  QrCode,
  ChartNoAxesColumn,
  FolderOpen,
  Smartphone,
} from "lucide-react";


/* ========================================
   FEATURES DATA
======================================== */

const features = [
  {
    icon: Link2,
    title: "URL Shortening",
    description:
      "Turn long URLs into clean, simple, and shareable links in seconds.",
  },
  {
    icon: PencilLine,
    title: "Custom Links",
    description:
      "Personalize your links with unique and memorable custom aliases.",
  },
  {
    icon: QrCode,
    title: "QR Codes",
    description:
      "Generate scannable QR codes to share your links effortlessly.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Link Analytics",
    description:
      "Track link clicks and understand how your links are performing.",
  },
  {
    icon: FolderOpen,
    title: "Link Management",
    description:
      "Organize, access, and manage all your shortened links in one place.",
  },
  {
    icon: Smartphone,
    title: "Accessible Anywhere",
    description:
      "Create and share your links seamlessly from any device.",
  },
];


/* ========================================
   FEATURES SECTION
======================================== */

export default function Features() {
  return (
    <section
      id="features"
      className="
        w-full
        bg-surface-alt
        py-16
        md:py-20
      "
    >
      <div className="container-main">

        {/* SECTION HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-xl text-center"
        >

          <h2
            className="
              text-2xl
              font-semibold
              tracking-tight
              md:text-[30px]
            "
          >
            Everything you need.
          </h2>

          <p
            className="
              mt-3
              text-sm
              leading-relaxed
              text-muted
            "
          >
            Simple tools to make every link more powerful.
          </p>

        </motion.div>


        {/* FEATURES GRID */}

        <div
          className="
            mx-auto mt-12
            grid max-w-5xl
            grid-cols-1
            gap-x-10 gap-y-10
            sm:grid-cols-2
            lg:grid-cols-3
            md:mt-14
          "
        >

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                }}
                className="group"
              >

                {/* FEATURE ICON */}

                <div
                  className="
                    mb-4
                    flex h-11 w-11
                    items-center justify-center
                    rounded-md
                    bg-brand-soft
                    text-[#9A6A25]
                    transition-colors duration-200
                    group-hover:bg-brand
                    group-hover:text-foreground
                  "
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>


                {/* FEATURE TITLE */}

                <h3
                  className="
                    text-base
                    font-semibold
                    tracking-tight
                    text-foreground
                  "
                >
                  {feature.title}
                </h3>


                {/* FEATURE DESCRIPTION */}

                <p
                  className="
                    mt-2
                    max-w-xs
                    text-sm
                    leading-relaxed
                    text-muted
                  "
                >
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
