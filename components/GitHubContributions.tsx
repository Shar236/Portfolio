"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, Box } from "lucide-react";
import { githubContributions } from "@/data/github-contributions";
import { cn } from "@/lib/utils";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatRange(start: string, end: string) {
  if (!start || !end) return "";
  const fmt = (s: string) => {
    const d = new Date(`${s}T00:00:00`);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  return `${fmt(start)} — ${fmt(end)}`;
}

export function GitHubContributions() {
  const [year, setYear] = useState<number>(2026);
  const [view, setView] = useState<"skyline" | "heatmap">("skyline");

  const data = githubContributions[year] ?? githubContributions[2026];

  const weeks = useMemo(() => {
    const cols: { date: string; level: number; count: number }[][] = [];
    for (let i = 0; i < data.days.length; i += 7) {
      cols.push(data.days.slice(i, i + 7));
    }
    return cols;
  }, [data.days]);

  const maxDayCount = useMemo(
    () => Math.max(1, ...data.days.map((d) => d.count)),
    [data.days]
  );

  return (
    <section
      aria-label="GitHub contributions"
      className="p-4 sm:p-5"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="flex items-baseline gap-2">
          <h3 className="font-mono text-sm font-medium text-foreground">
            {data.total.toLocaleString()} contributions in {data.year}
          </h3>
          <a
            href="https://github.com/Shar236"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            @Shar236
          </a>
        </div>

        <div className="flex items-center gap-2">
          <select
            id="github-year-select"
            name="github-year-select"
            aria-label="Contribution year"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="h-7 rounded-md border border-line bg-muted px-2 font-mono text-xs text-foreground focus:outline-none"
          >
            <option value={2026}>2026</option>
            <option value={2025}>2025</option>
          </select>

          <div className="inline-flex rounded-md border border-line bg-muted/60 p-0.5">
            <button
              type="button"
              onClick={() => setView("heatmap")}
              aria-label="Flat heat map"
              aria-pressed={view === "heatmap"}
              title="Flat heat map"
              className={cn(
                "flex size-6 items-center justify-center rounded transition-colors",
                view === "heatmap"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView("skyline")}
              aria-label="3D skyline"
              aria-pressed={view === "skyline"}
              title="3D skyline"
              className={cn(
                "flex size-6 items-center justify-center rounded transition-colors",
                view === "skyline"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Box className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="relative overflow-hidden rounded-xl border border-line bg-card/40 p-3 sm:p-4">
        {view === "skyline" ? (
          <div className="relative">
            {/* Overlaid stats top-right & bottom-left matching obuseklearns.dev */}
            <div className="mb-2 flex flex-wrap items-start justify-between gap-3 sm:mb-0">
              <div className="sm:absolute sm:bottom-1 sm:left-1 sm:z-10">
                <p className="font-mono text-[10px] text-muted-foreground">
                  Longest streak
                </p>
                <p className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-[#00c758] sm:text-2xl">
                    {data.longestStreak}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    days
                  </span>
                </p>
                <p className="font-mono text-[10px] text-muted-foreground/80">
                  {formatRange(data.longestStart, data.longestEnd)}
                </p>
              </div>

              <div className="sm:absolute sm:right-1 sm:top-0 sm:z-10 sm:text-right">
                <p className="font-mono text-[10px] text-muted-foreground">
                  Year to date
                </p>
                <p className="flex items-baseline gap-1 sm:justify-end">
                  <span className="text-xl font-bold text-[#00c758] sm:text-2xl">
                    {data.total}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    contributions
                  </span>
                </p>
                <p className="font-mono text-[10px] text-muted-foreground/80">
                  Jan 1 — Dec 31, {data.year}
                </p>
              </div>
            </div>

            {/* Isometric 3D Skyline Visualization */}
            <div className="overflow-x-auto py-1">
              <svg
                viewBox="0 0 620 210"
                role="img"
                aria-label={`${data.total} contributions in ${data.year} shown as a 3D skyline`}
                className="mx-auto h-44 w-full min-w-[500px] sm:h-48"
              >
                {/* Isometric Grid Base */}
                <polygon
                  points="310,194 590,126 310,58 30,126"
                  fill="currentColor"
                  className="text-muted/30"
                  stroke="currentColor"
                  strokeOpacity="0.15"
                  strokeWidth="1"
                />
                {weeks.map((week, wi) =>
                  week.map((day, di) => {
                    // Isometric projection mapping week (0..52) and day (0..6)
                    const originX = 48;
                    const originY = 122;
                    const x = originX + wi * 9.5 + di * 6.2;
                    const y = originY - wi * 1.15 + di * 3.8;
                    const barH =
                      day.count === 0
                        ? 1.5
                        : Math.max(4, Math.min(46, (day.count / maxDayCount) * 44 + 4));

                    const topColor = `var(--contribution-${day.level})`;
                    const sideColor = `var(--contribution-side-${day.level})`;

                    return (
                      <g key={day.date}>
                        <title>{`${day.date}: ${day.count} contributions`}</title>
                        {/* Front extrusion */}
                        <polygon
                          points={`${x - 2.2},${y} ${x + 2.2},${y + 1.1} ${x + 2.2},${y + 1.1 - barH} ${x - 2.2},${y - barH}`}
                          fill={sideColor}
                        />
                        {/* Top diamond cap */}
                        <polygon
                          points={`${x},${y - barH - 1.3} ${x + 2.4},${y - barH} ${x},${y - barH + 1.3} ${x - 2.4},${y - barH}`}
                          fill={topColor}
                        />
                      </g>
                    );
                  })
                )}
              </svg>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
              <span>Jan — Dec {data.year}</span>
              <span>Longest streak: {data.longestStreak} days</span>
            </div>
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[540px]">
                <div className="mb-1 flex justify-between px-1 font-mono text-[10px] text-muted-foreground">
                  {MONTHS.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <div className="grid grid-flow-col gap-[3px]">
                  {weeks.map((week, wi) => (
                    <div key={wi} className="grid grid-rows-7 gap-[3px]">
                      {week.map((day) => (
                        <div
                          key={day.date}
                          title={`${day.date}: ${day.count} contributions`}
                          className={cn(
                            "size-[9px] rounded-[2px]",
                            day.level === 0 && "bg-muted",
                            day.level === 1 && "bg-[#9be9a8] dark:bg-[#0e4429]",
                            day.level === 2 && "bg-[#40c463] dark:bg-[#006d32]",
                            day.level === 3 && "bg-[#30a14e] dark:bg-[#26a641]",
                            day.level === 4 && "bg-[#216e39] dark:bg-[#00c758]"
                          )}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
