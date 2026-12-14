
"use client";

import { useState } from "react";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Link2,
  ChartNoAxesCombined,
  Plus,
  Settings,
  House,
  LogOut,
  LoaderCircle,
  Menu,
  X,
} from "lucide-react";

import { createSupabaseBrowser } from "../../lib/supabase/client";


/* ========================================
   NAVIGATION
======================================== */

const navigation = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Links",
    href: "/dashboard/links",
    icon: Link2,
  },
  {
    label: "Analytics",
    href: "/dashboard/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Create Link",
    href: "/dashboard/links#create-link",
    icon: Plus,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Homepage",
    href: "/",
    icon: House,
  },
];


/* ========================================
   DASHBOARD SIDEBAR
======================================== */

export default function DashboardSidebar({
  fullName,
  email,
}) {

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const pathname = usePathname();


  const initial =
    fullName.charAt(0).toUpperCase();


  /* ======================================
     LOGOUT
  ====================================== */

  const handleLogout = async () => {

    if (loading) return;

    setLoading(true);
    setError("");

    try {

      const supabase = createSupabaseBrowser();

      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) throw error;

      window.location.replace("/");

    } catch {

      setError("Unable to sign out.");
      setLoading(false);

    }

  };


  return (
    <aside
      className="
        w-full
        bg-surface-alt

        lg:sticky lg:top-0
        lg:flex lg:h-svh
        lg:w-[250px] lg:shrink-0
        lg:flex-col
      "
    >

      {/* BRAND */}

      <div
        className="
          flex items-center justify-between
          px-6 py-6
          lg:py-8
        "
      >

        <Link
          href="/"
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

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="dashboard-navigation"
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>


      {/* SIDEBAR CONTENT */}

      <div
        id="dashboard-navigation"
        className={`
          ${open ? "flex" : "hidden"}
          min-h-0 flex-1 flex-col
          px-4 pb-6
          lg:flex
        `}
      >

        {/* USER PROFILE */}

        <div className="mb-7 flex items-center gap-3 px-2">

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full
              bg-brand
              text-sm font-semibold
            "
          >
            {initial}
          </div>

          <div className="min-w-0">

            <p className="truncate text-sm font-semibold">
              {fullName}
            </p>

            <p className="truncate text-xs text-muted">
              {email}
            </p>

          </div>

        </div>


        {/* NAVIGATION */}

        <nav
          aria-label="Dashboard navigation"
          className="space-y-1.5"
        >

          {navigation.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`
                  flex items-center gap-3
                  rounded-md
                  px-4 py-3
                  text-sm font-medium
                  transition-colors duration-200

                  ${
                    pathname === item.href
                      ? "bg-brand-soft text-[#9A6A25]"
                      : "text-muted hover:bg-white hover:text-foreground"
                  }
                `}
              >

                <Icon size={18} strokeWidth={1.8} />

                {item.label}

              </Link>
            );

          })}

        </nav>


        {/* BOTTOM SIDEBAR */}

        <div className="mt-auto pt-10">

          <button
            type="button"
            onClick={handleLogout}
            disabled={loading}
            className="
              flex w-full items-center gap-3
              rounded-md
              px-4 py-3
              text-sm text-muted
              transition-colors
              hover:bg-white
              hover:text-error
              disabled:opacity-60
            "
          >

            {loading ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
              />
            ) : (
              <LogOut size={18} />
            )}

            {loading ? "Signing out..." : "Sign Out"}

          </button>

          {error && (
            <p role="alert" className="px-4 text-xs text-error">
              {error}
            </p>
          )}

          <Link
            href="/changelog"
            className="
              mt-5 block px-4
              text-xs text-muted
              hover:text-foreground
            "
          >
            Version 1.0.0
          </Link>

        </div>

      </div>

    </aside>
  );

}
