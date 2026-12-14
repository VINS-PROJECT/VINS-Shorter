
import type { Metadata } from "next";

import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  Plus,
  Link2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

import DashboardSidebar from "../../src/components/dashboard/DashboardSidebar";

import DashboardStats from "../../src/components/dashboard/DashboardStats";

import { createSupabaseAuth } from "../../src/lib/supabase/auth";

import { buildShortURL } from "../../src/lib/shortener";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Dashboard",

  description:
    "Manage your shortened links and monitor your link performance.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   DASHBOARD CONTENT
======================================== */

async function DashboardContent() {

  const supabase = await createSupabaseAuth();


  /* ======================================
     VERIFY USER
  ====================================== */

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }


  /* ======================================
     USER INFORMATION
  ====================================== */

  const metadataName = user.user_metadata?.full_name;

  const fullName =
    (typeof metadataName === "string"
      ? metadataName.trim()
      : "") ||
    user.email?.split("@")[0] ||
    "User";

  const firstName = fullName.split(/\s+/)[0];


  /* ======================================
     FETCH DASHBOARD DATA
  ====================================== */

  const [summaryResult, linksResult] =
    await Promise.all([

      supabase
        .rpc("dashboard_summary")
        .single(),

      supabase
        .from("links")
        .select(`
          id,
          slug,
          destination_url,
          clicks,
          created_at
        `)
        .eq("user_id", user.id)
        .order("created_at", {
          ascending: false,
        })
        .limit(10),

    ]);


  const hasError =
    !!summaryResult.error ||
    !!linksResult.error;


  const summary = summaryResult.data as {
    total_links: number;
    total_clicks: number;
    active_links: number;
  } | null;


  const links = linksResult.data ?? [];


  return (
    <div
      className="
        flex min-h-svh
        flex-col
        bg-background
        lg:flex-row
      "
    >

      {/* SIDEBAR */}

      <DashboardSidebar
        fullName={fullName}
        email={user.email ?? ""}
      />


      {/* ======================================
         MAIN DASHBOARD
      ====================================== */}

      <div
        className="
          min-w-0 flex-1
          px-6 py-8

          md:px-10 md:py-10
          xl:px-14
        "
      >

        <div className="mx-auto max-w-6xl">


          {/* DASHBOARD HEADER */}

          <div
            className="
              flex flex-col gap-5

              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <div>

              <h1
                className="
                  text-[28px]
                  font-semibold
                  tracking-tight
                  md:text-[32px]
                "
              >
                Overview
              </h1>

              <p className="mt-2 text-sm text-muted">
                Welcome back, {firstName}.
                Here&apos;s what&apos;s happening with your links.
              </p>

            </div>

            <Link
              href="/dashboard/links#create-link"
              className="
                inline-flex
                shrink-0
                items-center justify-center gap-2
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

              <Plus size={18} />

              Create Link

            </Link>

          </div>


          {/* DATABASE ERROR */}

          {hasError ? (

            <div
              role="alert"
              className="
                mt-8 flex items-start gap-3
                rounded-md bg-red-50
                p-4 text-sm text-error
              "
            >
              <AlertCircle size={18} className="shrink-0" />

              Unable to load dashboard data.
              Please refresh the page.

            </div>

          ) : (

            <>

              {/* STATISTICS */}

              <div className="mt-8">

                <DashboardStats
                  totalLinks={summary?.total_links ?? 0}
                  totalClicks={summary?.total_clicks ?? 0}
                  activeLinks={summary?.active_links ?? 0}
                />

              </div>


              {/* ==================================
                 RECENT LINKS
              ================================== */}

              <section
                id="recent-links"
                className="mt-12 scroll-mt-8"
              >

                <div className="flex items-start justify-between gap-4">

                  <h2
                    className="
                      text-xl
                      font-semibold
                      tracking-tight
                    "
                  >
                    Recent Links
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    Your most recently created shortened links.
                  </p>

                  <Link
                    href="/dashboard/links"
                    className="
                      text-sm font-medium
                      text-[#9A6A25]
                      transition-colors
                      hover:text-foreground
                    "
                  >
                    View All Links
                  </Link>

                </div>


                {/* EMPTY STATE */}

                {links.length === 0 ? (

                  <div
                    className="
                      mt-6
                      flex min-h-[250px]
                      flex-col
                      items-center justify-center
                      rounded-lg
                      border border-border
                      p-6 text-center
                    "
                  >

                    <div
                      className="
                        flex h-12 w-12
                        items-center justify-center
                        rounded-md
                        bg-brand-soft
                        text-[#9A6A25]
                      "
                    >
                      <Link2 size={24} />
                    </div>

                    <h3 className="mt-4 text-base font-semibold">
                      No links yet.
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                      Create your first shortened link to get started.
                    </p>

                    <Link
                      href="/dashboard/links#create-link"
                      className="
                        mt-5 rounded-md
                        bg-brand px-5 py-2.5
                        text-sm font-semibold
                        transition-colors
                        hover:bg-foreground
                        hover:text-white
                      "
                    >
                      Create Your First Link
                    </Link>

                  </div>

                ) : (

                  <div
                    className="
                      mt-6
                      overflow-x-auto
                      rounded-lg
                      border border-border
                    "
                  >

                    <table className="w-full min-w-[640px] text-left">

                      <thead className="bg-surface-alt">

                        <tr className="text-xs text-muted">

                          <th className="px-5 py-4 font-medium">
                            Short Link
                          </th>

                          <th className="px-5 py-4 font-medium">
                            Destination
                          </th>

                          <th className="px-5 py-4 font-medium">
                            Clicks
                          </th>

                          <th className="px-5 py-4 font-medium">
                            Created
                          </th>

                        </tr>

                      </thead>


                      <tbody>

                        {links.map((link) => {

                          const shortURL =
                            buildShortURL(link.slug);

                          return (

                            <tr
                              key={link.id}
                              className="
                                border-t border-border
                                text-sm
                                transition-colors
                                hover:bg-surface-alt
                              "
                            >

                              <td className="px-5 py-4">

                                <a
                                  href={shortURL}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="
                                    inline-flex
                                    items-center gap-2
                                    font-medium
                                    hover:text-[#9A6A25]
                                  "
                                >

                                  {shortURL.replace(/^https?:\/\//, "")}

                                  <ExternalLink
                                    size={13}
                                    className="shrink-0 text-muted"
                                  />

                                </a>

                              </td>

                              <td className="px-5 py-4">

                                <p
                                  title={link.destination_url}
                                  className="max-w-[220px] truncate text-muted"
                                >
                                  {link.destination_url}
                                </p>

                              </td>

                              <td className="px-5 py-4 tabular-nums">
                                {link.clicks}
                              </td>

                              <td
                                className="
                                  whitespace-nowrap
                                  px-5 py-4
                                  text-xs text-muted
                                "
                              >
                                {new Intl.DateTimeFormat(
                                  "en-GB",
                                  {
                                    dateStyle: "medium",
                                    timeZone: "Asia/Jakarta",
                                  }
                                ).format(
                                  new Date(link.created_at)
                                )}
                              </td>

                            </tr>

                          );

                        })}

                      </tbody>

                    </table>

                  </div>

                )}

              </section>

            </>

          )}

        </div>

      </div>

    </div>
  );

}


/* ========================================
   DASHBOARD PAGE
======================================== */

export default function DashboardPage() {

  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading"
          className="
            flex min-h-svh
            items-center justify-center
          "
        >

          <div
            className="
              h-9 w-9
              animate-spin
              rounded-full
              border-[3px]
              border-border
              border-t-brand
              motion-reduce:animate-none
            "
          />

        </div>
      }
    >

      <DashboardContent />

    </Suspense>
  );

}
