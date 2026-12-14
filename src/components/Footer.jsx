
"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";


/* ========================================
   CONFIGURATION
======================================== */

const LOGO = "/logos/vlink.svg";
const VERSION = "1.0.0";
const CURRENT_YEAR = 2026;


/* ========================================
   SOCIAL LINKS
======================================== */

const socials = [
  {
    label: "LinkedIn",
    icon: "mdi:linkedin",
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  },
  {
    label: "GitHub",
    icon: "mdi:github",
    href: process.env.NEXT_PUBLIC_GITHUB_URL,
  },
  {
    label: "Instagram",
    icon: "mdi:instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  },
];


/* ========================================
   FOOTER NAVIGATION
======================================== */

const navigation = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },

  {
    title: "Updates",
    links: [
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },

  {
    title: "Legal",
    links: [
      {
        label: "Terms of Service",
        href: "/legal#terms",
      },
      {
        label: "Privacy Policy",
        href: "/legal#privacy",
      },
      {
        label: "Acceptable Use Policy",
        href: "/legal#acceptable-use",
      },
      {
        label: "Accessibility Statement",
        href: "/legal#accessibility",
      },
      {
        label: "Report Abuse",
        href: "/report",
      },
    ],
  },
];


/* ========================================
   FOOTER
======================================== */

export default function Footer() {
  return (
    <footer
      className="
        w-full
        bg-black
        text-white
      "
    >
      <div className="container-main">

        {/* ========================================
           MAIN FOOTER
        ======================================== */}

        <div
          className="
            grid
            grid-cols-2
            gap-x-8 gap-y-10
            pt-14 pb-12

            md:grid-cols-5
            md:gap-x-10
            md:pt-16 md:pb-16
          "
        >

          {/* BRAND */}

          <div className="col-span-2">

            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="VLINK homepage"
            >
              <Image
                src={LOGO}
                alt=""
                width={30}
                height={30}
                className="object-contain"
              />

              <span
                className="
                  text-xl
                  font-bold
                  tracking-tight
                  text-white
                "
              >
                VLINK
              </span>
            </Link>


            {/* DESCRIPTION */}

            <p
              className="
                mt-4
                max-w-xs
                text-sm
                leading-relaxed
                text-neutral-400
              "
            >
              A simple and modern URL shortening
              platform designed to make every
              link more meaningful.
            </p>


            {/* SOCIAL MEDIA */}

            <div className="mt-6 flex items-center gap-5">

              {socials
                .filter((social) => social.href)
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="
                      text-neutral-300
                      transition-colors duration-200
                      hover:text-brand
                    "
                  >
                    <Icon
                      icon={social.icon}
                      width={22}
                      height={22}
                    />
                  </a>
                ))}

            </div>

          </div>


          {/* ========================================
             NAVIGATION GROUPS
          ======================================== */}

          {navigation.map((section) => (
            <div key={section.title}>

              <h3 className="text-sm font-semibold text-white">
                {section.title}
              </h3>

              <ul className="mt-5 space-y-3">

                {section.links.map((item) => (
                  <li key={item.href}>

                    <Link
                      href={item.href}
                      className="
                        text-sm
                        leading-relaxed
                        text-neutral-400
                        transition-colors duration-200
                        hover:text-brand
                      "
                    >
                      {item.label}
                    </Link>

                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>


        {/* ========================================
           BOTTOM FOOTER
        ======================================== */}

        <div
          className="
            flex
            flex-col
            gap-3
            pb-8

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >

          {/* COPYRIGHT */}

          <p className="text-xs text-neutral-400">
            © {CURRENT_YEAR} VLINK. All rights reserved.
          </p>


          {/* VERSION */}

          <Link
            href="/changelog"
            className="
              text-xs
              text-neutral-400
              transition-colors duration-200
              hover:text-brand
            "
          >
            Version {VERSION}
          </Link>

        </div>

      </div>

    </footer>
  );
}
