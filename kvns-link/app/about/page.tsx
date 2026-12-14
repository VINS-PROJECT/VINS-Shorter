
import type { Metadata } from "next";
import Link from "next/link";

import {
  Zap,
  ShieldCheck,
  Accessibility,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "About",

  description:
    "Learn more about VLINK, its purpose, principles, and the vision behind the platform.",
};


/* ========================================
   CORE PRINCIPLES
======================================== */

const principles = [
  {
    icon: Zap,
    title: "Simplicity",
    description:
      "Focused on essential functionality without unnecessary complexity. Every interaction should feel natural and straightforward.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Security",
    description:
      "Committed to responsible data handling and building a trustworthy link-sharing experience.",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "Designed with inclusivity in mind, making link-sharing tools easier to access across different devices.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "An evolving platform shaped by learning, feedback, and ongoing development.",
  },
];


/* ========================================
   ABOUT PAGE
======================================== */

export default function AboutPage() {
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
            About VLINK.
          </h1>

          <p
            className="
              mt-4
              text-base
              font-medium
              text-[#9A6A25]

              md:text-lg
            "
          >
            Small links. Meaningful connections.
          </p>

          <p
            className="
              mt-5
              max-w-2xl
              text-sm
              leading-loose
              text-muted

              md:text-base
            "
          >
            VLINK is a modern URL shortening platform
            designed to simplify the way people create,
            manage, and share links. Built around
            simplicity and accessibility, VLINK aims
            to make everyday digital interactions
            more efficient.
          </p>

        </div>


        {/* ========================================
           OUR PURPOSE
        ======================================== */}

        <div className="mt-14 max-w-3xl md:mt-20">

          <h2
            className="
              text-xl
              font-semibold
              tracking-tight

              md:text-2xl
            "
          >
            Our Purpose
          </h2>

          <p className="mt-4 text-sm leading-loose text-muted">
            Sharing information should be simple.
            Long and complicated URLs can make digital
            communication less convenient, especially
            when sharing content across different
            platforms.
          </p>

          <p className="mt-4 text-sm leading-loose text-muted">
            VLINK was created to address this challenge
            through a clean and intuitive platform that
            transforms lengthy URLs into shorter,
            more memorable links. The platform is
            designed to grow beyond URL shortening
            by introducing useful tools for managing
            and understanding shared links.
          </p>

        </div>


        {/* ========================================
           CORE PRINCIPLES
        ======================================== */}

        <div className="mt-14 md:mt-20">

          <h2
            className="
              text-xl
              font-semibold
              tracking-tight

              md:text-2xl
            "
          >
            What We Believe In
          </h2>

          <p className="mt-3 text-sm text-muted">
            The principles that guide the development
            of VLINK.
          </p>


          {/* PRINCIPLES GRID */}

          <div
            className="
              mt-8
              grid
              grid-cols-1
              gap-x-12 gap-y-10

              sm:grid-cols-2
              md:mt-10
            "
          >

            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div key={principle.title}>

                  <div
                    className="
                      mb-4
                      flex h-11 w-11
                      items-center justify-center
                      rounded-md
                      bg-brand-soft
                      text-[#9A6A25]
                    "
                  >
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-base font-semibold">
                    {principle.title}
                  </h3>

                  <p
                    className="
                      mt-2
                      max-w-md
                      text-sm
                      leading-relaxed
                      text-muted
                    "
                  >
                    {principle.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>


        {/* ========================================
           BEHIND VLINK
        ======================================== */}

        <div
          className="
            mt-14
            rounded-lg
            bg-surface-alt
            p-6

            md:mt-20 md:p-10
          "
        >

          <h2
            className="
              text-xl
              font-semibold
              tracking-tight

              md:text-2xl
            "
          >
            Behind VLINK
          </h2>

          <div className="mt-5">

            <h3 className="text-base font-semibold">
              Kevin Simorangkir
            </h3>

            <p className="mt-1 text-sm text-[#9A6A25]">
              Creator & Developer
            </p>

            <p
              className="
                mt-4
                max-w-2xl
                text-sm
                leading-loose
                text-muted
              "
            >
              VLINK is an independent digital product
              developed as part of the VINS ecosystem,
              combining interests in user experience,
              technology, and digital product development
              to create practical solutions for everyday use.
            </p>

          </div>

        </div>


        {/* ========================================
           PLATFORM DEVELOPMENT
        ======================================== */}

        <div className="mt-14 md:mt-20">

          <h2
            className="
              text-xl
              font-semibold
              tracking-tight

              md:text-2xl
            "
          >
            Always Evolving.
          </h2>

          <p
            className="
              mt-4
              max-w-2xl
              text-sm
              leading-loose
              text-muted
            "
          >
            VLINK is continuously being developed
            to improve its functionality, accessibility,
            and overall user experience. Explore our
            latest updates and future development plans.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">

            <Link
              href="/changelog"
              className="
                inline-flex
                items-center gap-2
                rounded-md
                bg-brand
                px-5 py-3
                text-sm font-semibold
                text-foreground
                transition-colors duration-200

                hover:bg-foreground
                hover:text-white
              "
            >
              Changelog

              <ArrowUpRight size={16} />

            </Link>

            <Link
              href="/roadmap"
              className="
                inline-flex
                items-center gap-2
                rounded-md
                border border-border
                px-5 py-3
                text-sm font-semibold
                text-foreground
                transition-colors duration-200

                hover:border-foreground
                hover:bg-foreground
                hover:text-white
              "
            >
              Roadmap

              <ArrowUpRight size={16} />

            </Link>

          </div>

        </div>


      </div>
    </section>
  );
}
