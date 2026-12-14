
import type { Metadata } from "next";

import { Suspense } from "react";
import { redirect } from "next/navigation";

import DashboardSidebar from "../../../src/components/dashboard/DashboardSidebar";
import LinkAnalytics from "../../../src/components/dashboard/LinkAnalytics";

import { createSupabaseAuth } from "../../../src/lib/supabase/auth";


/* ========================================
   METADATA
======================================== */

export const metadata: Metadata = {
  title: "Analytics",

  description:
    "Understand and monitor your short link performance.",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   TYPES
======================================== */

type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

type AnalyticsData = {

  total_clicks: number;

  clicks_today: number;

  selected_slug: string | null;

  daily: {
    date: string;
    clicks: number;
  }[];

  top_links: {
    id: string;
    slug: string;
    clicks: number;
  }[];

};


/* ========================================
   ANALYTICS CONTENT
======================================== */

async function AnalyticsContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {

  const supabase = await createSupabaseAuth();


  /* VERIFY USER */

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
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


  /* SEARCH PARAMETERS */

  const params = await searchParams;

  const requestedDays =
    typeof params.days === "string"
      ? Number(params.days)
      : 7;

  const days = [7, 30, 90].includes(requestedDays)
    ? requestedDays
    : 7;


  /* INDIVIDUAL LINK FILTER */

  const linkId =
    typeof params.link === "string"
      ? params.link
      : null;

  if (
    linkId &&
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(linkId)
  ) {
    redirect("/dashboard/analytics");
  }


  /* FETCH ANALYTICS */

  const { data, error } = await supabase.rpc(
    "link_analytics",
    {
      p_days: days,
      p_link_id: linkId,
    }
  );

  const analytics = data as AnalyticsData | null;


  /* VERIFY SELECTED LINK */

  if (
    !error &&
    linkId &&
    !analytics?.selected_slug
  ) {
    redirect("/dashboard/analytics");
  }


  return (
    <div
      className="
        flex min-h-svh
        flex-col
        bg-background
        lg:flex-row
      "
    >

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

          <LinkAnalytics
            analytics={analytics}
            days={days}
            linkId={linkId}
            hasError={!!error || !analytics}
          />

        </div>

      </main>

    </div>
  );

}


/* ========================================
   ANALYTICS PAGE
======================================== */

export default function AnalyticsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {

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

      <AnalyticsContent
        searchParams={searchParams}
      />

    </Suspense>
  );

}
