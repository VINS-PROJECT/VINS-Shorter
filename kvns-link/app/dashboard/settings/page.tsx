
import type { Metadata } from "next";

import { Suspense } from "react";
import { redirect } from "next/navigation";

import DashboardSidebar from "../../../src/components/dashboard/DashboardSidebar";
import AccountSettings from "../../../src/components/dashboard/AccountSettings";

import { createSupabaseAuth } from "../../../src/lib/supabase/auth";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Account Settings",

  description:
    "Manage your VLINK account and security settings.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   PROTECTED CONTENT
======================================== */

async function SettingsContent() {

  const supabase = await createSupabaseAuth();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }


  /* USER INFORMATION */

  const metadataName =
    user.user_metadata?.full_name;

  const fullName =
    (
      typeof metadataName === "string"
        ? metadataName.trim()
        : ""
    ) ||
    user.email?.split("@")[0] ||
    "User";

  const memberSince =
    new Intl.DateTimeFormat("en-GB", {
      dateStyle: "long",
      timeZone: "Asia/Jakarta",
    }).format(new Date(user.created_at));


  return (
    <div className="flex min-h-svh flex-col bg-background lg:flex-row">

      <DashboardSidebar
        fullName={fullName}
        email={user.email ?? ""}
      />

      <main
        className="
          min-w-0 flex-1
          px-6 py-8
          md:px-10 md:py-10
          xl:px-14
        "
      >

        <div className="mx-auto max-w-6xl">

          <AccountSettings
            key={user.id}
            fullName={fullName}
            email={user.email ?? ""}
            memberSince={memberSince}
          />

        </div>

      </main>

    </div>
  );

}


/* ========================================
   SETTINGS PAGE
======================================== */

export default function SettingsPage() {

  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading"
          className="flex min-h-svh items-center justify-center"
        >
          <div
            className="
              h-9 w-9 animate-spin
              rounded-full border-[3px]
              border-border border-t-brand
              motion-reduce:animate-none
            "
          />
        </div>
      }
    >

      <SettingsContent />

    </Suspense>
  );

}
