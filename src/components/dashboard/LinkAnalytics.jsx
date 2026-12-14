
import Link from "next/link";

import {
  MousePointerClick,
  CalendarDays,
  TrendingUp,
  ChartNoAxesCombined,
  ArrowUpRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";


/* ========================================
   CONFIGURATION
======================================== */

const periods = [
  { label: "7 Days", value: 7 },
  { label: "30 Days", value: 30 },
  { label: "90 Days", value: 90 },
];

const numberFormat = new Intl.NumberFormat("en-US");


/* ========================================
   DATE FORMAT
======================================== */

function formatDate(date) {

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(
    new Date(`${date}T00:00:00Z`)
  );

}


/* ========================================
   ANALYTICS URL
======================================== */

function analyticsURL(days, linkId) {

  const params = new URLSearchParams();

  params.set("days", String(days));

  if (linkId) {
    params.set("link", linkId);
  }

  return `/dashboard/analytics?${params.toString()}`;

}


/* ========================================
   STAT CARD
======================================== */

function StatCard({
  label,
  value,
  description,
  icon: Icon,
}) {

  return (
    <article
      className="
        min-w-0
        rounded-lg
        border border-border
        bg-surface
        p-5 md:p-6
      "
    >

      <div className="flex items-center justify-between gap-3">

        <p className="text-sm font-medium text-muted">
          {label}
        </p>

        <Icon
          size={19}
          strokeWidth={1.8}
          className="shrink-0 text-[#9A6A25]"
        />

      </div>

      <p
        title={String(value)}
        className="
          mt-5 truncate
          text-[28px]
          font-semibold
          leading-none
          tracking-tight
          md:text-[32px]
        "
      >
        {value}
      </p>

      <p className="mt-3 text-xs text-muted">
        {description}
      </p>

    </article>
  );

}


/* ========================================
   CLICK PERFORMANCE CHART
======================================== */

function ClickChart({ daily, days }) {

  const maxClicks = Math.max(
    1,
    ...daily.map((item) => Number(item.clicks))
  );

  const step = Math.max(
    1,
    Math.ceil(maxClicks / 4)
  );

  const chartMax = step * 4;

  const ticks = [
    chartMax,
    chartMax * 0.75,
    chartMax * 0.5,
    chartMax * 0.25,
    0,
  ];

  const hasClicks = daily.some(
    (item) => Number(item.clicks) > 0
  );


  return (
    <section
      className="
        mt-8
        rounded-lg
        border border-border
        bg-surface
        p-5 md:p-7
      "
    >

      {/* CHART HEADER */}

      <div className="flex items-center justify-between gap-4">

        <div>

          <h2 className="text-lg font-semibold tracking-tight">
            Click Performance
          </h2>

          <p className="mt-2 text-xs text-muted">
            Daily link clicks over the last {days} days.
          </p>

        </div>

        <ChartNoAxesCombined
          size={21}
          className="shrink-0 text-[#9A6A25]"
        />

      </div>


      {/* CHART LEGEND */}

      <div className="mt-6 flex items-center gap-2">

        <span className="h-2.5 w-2.5 rounded-sm bg-brand" />

        <span className="text-xs text-muted">
          Total clicks
        </span>

      </div>


      {/* CHART CONTAINER */}

      <div className="mt-6">

        <div
          className="flex gap-3"
          role="img"
          aria-label={`Daily click chart for the last ${days} days`}
        >

          {/* Y AXIS */}

          <div
            className="
              flex h-[220px]
              w-12 shrink-0
              flex-col
              justify-between
              text-right
              text-[11px]
              text-muted
            "
          >

            {ticks.map((tick) => (

              <span key={tick}>
                {numberFormat.format(tick)}
              </span>

            ))}

          </div>


          {/* GRAPH */}

          <div className="relative min-w-0 flex-1">

            {/* GRID LINES */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                flex flex-col justify-between
              "
            >

              {ticks.map((tick) => (

                <div
                  key={tick}
                  className="w-full border-t border-border"
                />

              ))}

            </div>


            {/* BARS */}

            <div
              className="
                relative
                flex h-[220px]
                items-end
                justify-around
                gap-[2px]
              "
            >

              {daily.map((item) => {

                const clicks = Number(item.clicks);

                const height =
                  (clicks / chartMax) * 100;

                return (

                  <div
                    key={item.date}
                    title={`${formatDate(item.date)}: ${clicks} clicks`}
                    className="
                      group relative
                      flex h-full
                      min-w-0 flex-1
                      items-end justify-center
                    "
                  >

                    <div
                      className="
                        w-full max-w-9
                        rounded-t-sm
                        bg-brand
                        transition-colors
                        hover:bg-foreground
                      "
                      style={{
                        height: `${height}%`,
                      }}
                    />

                  </div>

                );

              })}

            </div>

          </div>

        </div>


        {/* X AXIS */}

        {daily.length > 0 && (

          <div
            className="
              ml-[60px] mt-3
              flex justify-between gap-2
              text-[10px] text-muted
            "
          >

            <span>
              {formatDate(daily[0].date)}
            </span>

            {daily.length > 2 && (

              <span>
                {formatDate(
                  daily[Math.floor(daily.length / 2)].date
                )}
              </span>

            )}

            <span>
              {formatDate(daily[daily.length - 1].date)}
            </span>

          </div>

        )}

      </div>


      {/* EMPTY STATE */}

      {!hasClicks && (

        <p className="mt-6 text-center text-sm text-muted">
          No clicks recorded during this period.
        </p>

      )}


      {/* ACCESSIBLE DAILY BREAKDOWN */}

      <details className="mt-6">

        <summary className="cursor-pointer text-xs font-medium text-muted">

          View daily breakdown

        </summary>

        <div className="mt-4 max-h-64 overflow-y-auto">

          <table className="w-full text-left text-xs">

            <thead>

              <tr className="text-muted">

                <th className="py-3 font-medium">
                  Date
                </th>

                <th className="py-3 text-right font-medium">
                  Clicks
                </th>

              </tr>

            </thead>

            <tbody>

              {daily.map((item) => (

                <tr
                  key={item.date}
                  className="border-t border-border"
                >

                  <td className="py-3">
                    {formatDate(item.date)}
                  </td>

                  <td className="py-3 text-right tabular-nums">
                    {numberFormat.format(item.clicks)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </details>

    </section>
  );

}


/* ========================================
   TOP PERFORMING LINKS
======================================== */

function TopLinks({ links, days }) {

  const maxClicks = Math.max(
    1,
    ...links.map((link) => Number(link.clicks))
  );


  return (
    <section className="mt-10">

      <h2 className="text-lg font-semibold tracking-tight">
        Top Performing Links
      </h2>

      <p className="mt-2 text-sm text-muted">
        Your most visited links during this period.
      </p>


      {links.length === 0 ? (

        <div
          className="
            mt-5 rounded-lg
            border border-border
            py-12 text-center
          "
        >

          <TrendingUp
            size={28}
            className="mx-auto text-muted"
          />

          <p className="mt-4 text-sm text-muted">
            No link performance data available yet.
          </p>

        </div>

      ) : (

        <div className="mt-6 space-y-6">

          {links.map((link, index) => (

            <div
              key={link.id}
              className="flex items-center gap-4"
            >

              <span className="w-6 shrink-0 text-sm text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 flex-1">

                <div className="flex items-center justify-between gap-3">

                  <Link
                    href={analyticsURL(days, link.id)}
                    className="
                      flex min-w-0 items-center gap-2
                      text-sm font-medium
                      hover:text-[#9A6A25]
                    "
                  >

                    <span className="truncate">
                      {link.slug}
                    </span>

                    <ArrowUpRight
                      size={14}
                      className="shrink-0"
                    />

                  </Link>

                  <span className="shrink-0 text-xs text-muted">
                    {numberFormat.format(link.clicks)} clicks
                  </span>

                </div>

                <div
                  className="
                    mt-3 h-1.5
                    overflow-hidden rounded-full
                    bg-surface-alt
                  "
                >

                  <div
                    className="h-full rounded-full bg-brand"
                    style={{
                      width: `${
                        (Number(link.clicks) / maxClicks) * 100
                      }%`,
                    }}
                  />

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </section>
  );

}


/* ========================================
   MAIN ANALYTICS COMPONENT
======================================== */

export default function LinkAnalytics({
  analytics,
  days,
  linkId,
  hasError,
}) {

  const daily = analytics?.daily ?? [];

  const topLinks = analytics?.top_links ?? [];

  const totalClicks = analytics?.total_clicks ?? 0;

  const clicksToday = analytics?.clicks_today ?? 0;

  const selectedSlug = analytics?.selected_slug;

  const topLink = topLinks[0]?.slug ?? "—";


  return (
    <div>

      {/* BACK TO OVERALL ANALYTICS */}

      {linkId && (

        <Link
          href={analyticsURL(days, null)}
          className="
            mb-6 inline-flex items-center gap-2
            text-xs font-medium text-muted
            hover:text-foreground
          "
        >

          <ArrowLeft size={15} />

          All Links Analytics

        </Link>

      )}


      {/* PAGE HEADER */}

      <div
        className="
          flex flex-col gap-5
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >

        <div className="min-w-0">

          <h1
            className="
              break-all
              text-[28px]
              font-semibold tracking-tight
              md:text-[32px]
            "
          >
            {selectedSlug
              ? `Analytics: ${selectedSlug}`
              : "Analytics"}
          </h1>

          <p className="mt-2 text-sm text-muted">

            {selectedSlug
              ? "Monitor the performance of this short link."
              : "Understand how your links perform."}

          </p>

        </div>


        {/* PERIOD FILTER */}

        <div
          className="
            inline-flex shrink-0
            items-center gap-1
            self-start
            rounded-md
            border border-border
            p-1
          "
        >

          {periods.map((period) => (

            <Link
              key={period.value}
              href={analyticsURL(period.value, linkId)}
              aria-current={
                days === period.value
                  ? "page"
                  : undefined
              }
              className={`
                rounded-sm px-3 py-2
                text-xs font-medium
                transition-colors

                ${
                  days === period.value
                    ? "bg-brand text-foreground"
                    : "text-muted hover:bg-foreground hover:text-white"
                }
              `}
            >

              {period.label}

            </Link>

          ))}

        </div>

      </div>


      {/* ERROR STATE */}

      {hasError ? (

        <div
          role="alert"
          className="
            mt-8 flex items-start gap-3
            rounded-md bg-red-50
            p-4 text-sm text-error
          "
        >

          <AlertCircle size={18} />

          Unable to load analytics.
          Please refresh the page.

        </div>

      ) : (

        <>

          {/* STATISTICS */}

          <div
            className="
              mt-8 grid grid-cols-1
              gap-4 sm:grid-cols-3
              md:gap-5
            "
          >

            <StatCard
              label="Period Clicks"
              value={numberFormat.format(totalClicks)}
              description={`Total clicks in the last ${days} days`}
              icon={MousePointerClick}
            />

            <StatCard
              label="Clicks Today"
              value={numberFormat.format(clicksToday)}
              description="Recorded clicks today"
              icon={CalendarDays}
            />

            <StatCard
              label={linkId ? "Average Daily Clicks" : "Top Link"}
              value={
                linkId
                  ? (totalClicks / days).toFixed(1)
                  : topLink
              }
              description={
                linkId
                  ? "Average clicks per day"
                  : "Best performing short link"
              }
              icon={TrendingUp}
            />

          </div>


          {/* CLICK PERFORMANCE */}

          <ClickChart
            daily={daily}
            days={days}
          />


          {/* TOP LINKS */}

          {!linkId && (

            <TopLinks
              links={topLinks}
              days={days}
            />

          )}


          {/* INFORMATION */}

          <p className="mt-10 text-xs leading-relaxed text-muted">

            Analytics are recorded in Asia/Jakarta
            time (UTC+7). Data is available from the
            date click tracking was enabled.

          </p>

        </>

      )}

    </div>
  );

}
