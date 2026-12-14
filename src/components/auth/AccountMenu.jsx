
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ChevronDown,
  LayoutDashboard,
  Settings,
  LogOut,
  LoaderCircle,
} from "lucide-react";


/* ========================================
   ACCOUNT MENU
======================================== */

export default function AccountMenu({
  user,
  signOut,
  mobile = false,
  onNavigate,
}) {

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");


  /* ========================================
     USER INFORMATION
  ======================================== */

  const metadataName = user?.user_metadata?.full_name;

  const fullName =
    (typeof metadataName === "string"
      ? metadataName.trim()
      : "") ||
    user?.email?.split("@")[0] ||
    "User";

  const firstName = fullName.split(/\s+/)[0];

  const initial = fullName
    .charAt(0)
    .toUpperCase();


  /* ========================================
     HANDLE LOGOUT
  ======================================== */

  const handleLogout = async () => {

    if (loggingOut) return;

    setError("");
    setLoggingOut(true);

    try {

      await signOut();

    } catch {

      setError("Unable to complete sign out. Please try again.");
      setLoggingOut(false);

    }

  };


  return (
    <details
      className={`
        group relative
        ${mobile ? "w-full" : ""}
      `}
    >

      {/* ACCOUNT BUTTON */}

      <summary
        className="
          flex cursor-pointer
          list-none items-center gap-2.5
          rounded-md
          px-2 py-2
          transition-colors
          hover:bg-surface-alt
          [&::-webkit-details-marker]:hidden
        "
      >

        <span
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-full
            bg-brand
            text-sm font-semibold
            text-foreground
          "
        >
          {initial}
        </span>

        <span className="max-w-28 truncate text-sm font-medium">
          {firstName}
        </span>

        <ChevronDown
          size={15}
          className="
            text-muted
            transition-transform
            group-open:rotate-180
          "
        />

      </summary>


      {/* ========================================
         DROPDOWN MENU
      ======================================== */}

      <div
        className={`
          z-50
          rounded-lg
          border border-border
          bg-background
          p-3

          ${
            mobile
              ? "mt-2 w-full"
              : "absolute right-0 top-full mt-2 w-64"
          }
        `}
      >

        {/* USER INFORMATION */}

        <div className="px-2 py-3">

          <p className="truncate text-sm font-semibold">
            {fullName}
          </p>

          <p className="mt-1 truncate text-xs text-muted">
            {user.email}
          </p>

        </div>


        {/* MENU ITEMS */}

        <div className="mt-2 space-y-1">

          <Link
            href="/dashboard"
            onClick={(event) => {
              const menu =
                event.currentTarget.closest("details");

              if (menu) menu.open = false;

              onNavigate?.();
            }}
            className="
              flex items-center gap-3
              rounded-md
              px-3 py-2.5
              text-sm
              text-muted
              transition-colors
              hover:bg-surface-alt
              hover:text-foreground
            "
          >
            <LayoutDashboard size={17} />

            Dashboard
          </Link>


          <Link
            href="/dashboard/settings"
            onClick={(event) => {
              const menu =
                event.currentTarget.closest("details");

              if (menu) menu.open = false;

              onNavigate?.();
            }}
            className="
              flex items-center gap-3
              rounded-md px-3 py-2.5
              text-sm text-muted
              transition-colors
              hover:bg-surface-alt
              hover:text-foreground
            "
          >
            <Settings size={17} />

            Account Settings
          </Link>


          {/* SIGN OUT */}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="
              flex w-full
              items-center gap-3
              rounded-md
              px-3 py-2.5
              text-left text-sm
              text-error
              transition-colors
              hover:bg-red-50
              disabled:opacity-60
            "
          >

            {loggingOut ? (

              <LoaderCircle
                size={17}
                className="animate-spin"
              />

            ) : (

              <LogOut size={17} />

            )}

            {loggingOut ? "Signing out..." : "Sign Out"}

          </button>

          {error && (
            <p role="alert" className="px-3 text-xs text-error">
              {error}
            </p>
          )}

        </div>

      </div>

    </details>
  );

}
