
"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import useAuth from "../hooks/useAuth";
import AccountMenu from "./auth/AccountMenu";


/* ========================================
   NAVIGATION
======================================== */

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Dashboard",
    href: "/dashboard",
  },
];


/* ========================================
   SIGN IN BUTTON
======================================== */

const signInClass = `
  inline-flex
  items-center justify-center gap-2
  rounded-md
  bg-brand
  px-5 py-2.5
  text-sm font-semibold
  text-foreground
  transition-colors duration-200
  hover:bg-foreground
  hover:text-white
`;


/* ========================================
   NAVBAR
======================================== */

export default function Navbar() {

  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const {
    user,
    loading,
    signOut,
  } = useAuth() as {
    user: { id: string } | null;
    loading: boolean;
    signOut: () => Promise<void>;
  };


  /* ========================================
     ACTIVE NAVIGATION
  ======================================== */

  const isActive = (href: string) =>

    href === "/"

      ? pathname === "/"

      : pathname === href ||
        pathname?.startsWith(`${href}/`);


  return (
    <header className="relative z-50 w-full bg-background">

      <nav
        aria-label="Main navigation"
        className="
          container-main
          flex h-20
          items-center justify-between
        "
      >

        {/* LOGO */}

        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5"
        >

          <Image
            src="/logos/vlink.svg"
            alt=""
            width={30}
            height={30}
          />

          <span className="text-xl font-bold tracking-tight">
            VLINK
          </span>

        </Link>


        {/* ========================================
           DESKTOP NAVIGATION
        ======================================== */}

        <div className="hidden items-center gap-8 md:flex">

          {navigation.map((item) => (

            <Link
              key={item.href}
              href={item.href}
              aria-current={
                isActive(item.href)
                  ? "page"
                  : undefined
              }
              className={`
                text-sm font-medium
                transition-colors duration-200

                ${
                  isActive(item.href)
                    ? "text-[#9A6A25]"
                    : "text-muted hover:text-foreground"
                }
              `}
            >

              {item.label}

            </Link>

          ))}


          {/* AUTHENTICATION STATE */}

          {loading ? (

            <div
              role="status"
              aria-label="Checking session"
              className="
                flex h-10 min-w-24
                items-center justify-center
              "
            >
              <LoaderCircle
                size={19}
                className="animate-spin text-brand"
              />
            </div>

          ) : user ? (

            <AccountMenu
              key={user.id}
              user={user}
              signOut={signOut}
              onNavigate={() => setOpen(false)}
            />

          ) : (

            <Link
              href="/login"
              className={signInClass}
            >

              Sign In

              <ArrowUpRight size={15} />

            </Link>

          )}

        </div>


        {/* ========================================
           MOBILE TOGGLE
        ======================================== */}

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="
            flex h-10 w-10
            items-center justify-center
            rounded-md
            transition-colors
            hover:bg-surface-alt
            md:hidden
          "
        >

          {open ? <X size={23} /> : <Menu size={23} />}

        </button>

      </nav>


      {/* ========================================
         MOBILE NAVIGATION
      ======================================== */}

      <AnimatePresence initial={false}>

        {open && (

          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="
              overflow-hidden
              bg-background
              md:hidden
            "
          >

            <div className="container-main flex flex-col gap-1 pb-6">

              {navigation.map((item) => (

                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={
                    isActive(item.href)
                      ? "page"
                      : undefined
                  }
                  className={`
                    rounded-md px-4 py-3
                    text-sm font-medium
                    transition-colors

                    ${
                      isActive(item.href)
                        ? "bg-brand-soft text-[#9A6A25]"
                        : "text-muted hover:bg-surface-alt"
                    }
                  `}
                >

                  {item.label}

                </Link>

              ))}


              {/* MOBILE AUTHENTICATION */}

              <div className="mt-3">

                {loading ? (

                  <div
                    role="status"
                    aria-label="Checking session"
                    className="flex justify-center py-3"
                  >
                    <LoaderCircle
                      size={19}
                      className="animate-spin text-brand"
                    />
                  </div>

                ) : user ? (

                  <AccountMenu
                    key={user.id}
                    user={user}
                    signOut={signOut}
                    mobile
                    onNavigate={() => setOpen(false)}
                  />

                ) : (

                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className={`${signInClass} w-full`}
                  >

                    Sign In

                    <ArrowUpRight size={15} />

                  </Link>

                )}

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </header>
  );

}
