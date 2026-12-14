
import { Suspense } from "react";
import { redirect } from "next/navigation";

import DashboardSidebar from "../../../src/components/dashboard/DashboardSidebar";
import MyLinks from "../../../src/components/dashboard/MyLinks";

import { createSupabaseAuth } from "../../../src/lib/supabase/auth";
import { buildShortURL } from "../../../src/lib/shortener";


/* ========================================
   METADATA
======================================== */

export const metadata = {
  title: "My Links",

  robots: {
    index: false,
    follow: false,
  },
};


/* ========================================
   CONFIGURATION
======================================== */

const PAGE_SIZE = 20;

type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

type LinkRow = {
  id: string;
  slug: string;
  title: string | null;
  destination_url: string;
  clicks: number;
  is_active: boolean;
  moderation_blocked_at: string | null;
  expires_at: string | null;
  created_at: string;
};

/* ========================================
   PROTECTED CONTENT
======================================== */

async function MyLinksContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {

  const supabase = await createSupabaseAuth();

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

  const search =
    typeof params.q === "string"
      ? params.q.trim().toLowerCase()
          .replace(/[^a-z0-9_-]/g, "")
          .slice(0, 32)
      : "";

  const status =
    typeof params.status === "string" &&
    ["active", "inactive", "expired", "blocked"].includes(
      params.status
    )
      ? params.status
      : "all";

  const requestedPage = Number(params.page);

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? Math.min(requestedPage, 100000)
      : 1;

  const from = (page - 1) * PAGE_SIZE;

  const now = new Date().toISOString();


  /* FETCH OWNED LINKS */

  let query = supabase
    .from("links")
    .select(
      `
        id,
        slug,
        title,
        destination_url,
        clicks,
        is_active,
        moderation_blocked_at,
        expires_at,
        created_at
      `,
      { count: "exact" }
    )
    .eq("user_id", user.id)
    .is("deleted_at", null);


  /* SEARCH */

  if (search) {
    query = query.ilike(
      "slug",
      `%${search.replace(/_/g, "\\_")}%`
    );
  }


  /* STATUS FILTER */

  if (status === "active") {

    query = query
      .eq("is_active", true)
      .or(
        `expires_at.is.null,expires_at.gt.${now}`
      );

  }

  if (status === "inactive") {

    query = query
      .eq("is_active", false)
      .is("moderation_blocked_at", null);

  }

  if (status === "blocked") {

    query = query.not(
      "moderation_blocked_at",
      "is",
      null
    );

  }

  if (status === "expired") {

    query = query
      .eq("is_active", true)
      .lte("expires_at", now);

  }


  /* PAGINATION */

  const { data, error, count } = await query
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);


  const links = ((data ?? []) as LinkRow[]).map((link: LinkRow) => ({

    ...link,

    shortUrl: buildShortURL(link.slug),

    status: link.moderation_blocked_at
      ? "blocked"
      : !link.is_active
      ? "inactive"
      : link.expires_at &&
        new Date(link.expires_at).getTime() <=
        new Date(now).getTime()
        ? "expired"
        : "active",

  }));


  return (
    <div className="flex min-h-svh flex-col lg:flex-row">

      <DashboardSidebar
        fullName={fullName}
        email={user.email ?? ""}
      />

      <main className="min-w-0 flex-1 px-6 py-8 md:px-10 xl:px-14">

        <div className="mx-auto max-w-6xl">

          <MyLinks
            links={links}
            total={count ?? 0}
            page={page}
            pageSize={PAGE_SIZE}
            search={search}
            status={status}
            hasError={!!error}
          />

        </div>

      </main>

    </div>
  );

}


/* ========================================
   MY LINKS PAGE
======================================== */

export default function MyLinksPage({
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
          className="flex min-h-svh items-center justify-center"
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

      <MyLinksContent
        searchParams={searchParams}
      />

    </Suspense>
  );

}
