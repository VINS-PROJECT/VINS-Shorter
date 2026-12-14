
import {
  Link2,
  MousePointerClick,
  CircleCheck,
} from "lucide-react";


/* ========================================
   DASHBOARD STATISTICS
======================================== */

export default function DashboardStats({
  totalLinks = 0,
  totalClicks = 0,
  activeLinks = 0,
}) {

  const stats = [
    {
      label: "Total Links",
      value: totalLinks,
      icon: Link2,
      description: "All created links",
    },
    {
      label: "Total Clicks",
      value: totalClicks,
      icon: MousePointerClick,
      description: "Recorded link visits",
    },
    {
      label: "Active Links",
      value: activeLinks,
      icon: CircleCheck,
      description: "Currently available links",
    },
  ];

  return (
    <div
      className="
        grid grid-cols-1
        gap-4
        sm:grid-cols-3
        md:gap-5
      "
    >

      {stats.map((stat) => {

        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className="
              rounded-lg
              border border-border
              bg-surface
              p-5
              md:p-6
            "
          >

            <div className="flex items-center justify-between">

              <p className="text-sm font-medium text-muted">
                {stat.label}
              </p>

              <Icon
                size={19}
                strokeWidth={1.8}
                className="text-[#9A6A25]"
              />

            </div>

            <p
              className="
                mt-5
                text-[32px]
                font-semibold
                leading-none
                tracking-tight
                tabular-nums
              "
            >
              {new Intl.NumberFormat("en-US").format(stat.value)}
            </p>

            <p className="mt-3 text-xs text-muted">
              {stat.description}
            </p>

          </article>
        );

      })}

    </div>
  );

}
