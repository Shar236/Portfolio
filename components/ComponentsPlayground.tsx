"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
} from "lucide-react";
import { componentItems } from "@/data/components";
import { DiagonalHatch } from "@/components/DiagonalHatch";
import { HoverPreview } from "@/components/HoverPreview";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function ComponentsPlayground() {
  return (
    <>
      <section className="p-4 sm:p-5">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to home</span>
        </Link>

        <div className="mt-3 flex items-baseline gap-2">
          <h1 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Components
          </h1>
          <span className="font-mono text-sm text-muted-foreground">
            ({componentItems.length})
          </span>
        </div>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-muted-foreground">
          Interactive UI primitives extracted from my shipped repositories
          (CO-PO Attainment Calculator, Passion Maths Study) and this
          portfolio&apos;s interface system.
        </p>
      </section>

      <DiagonalHatch />

      <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]">
        <aside className="hidden border-r border-line p-4 md:block">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Index
          </p>
          <ul className="sticky top-20 space-y-1">
            {componentItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="block rounded-md px-2 py-1 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="divide-y divide-line">
          {componentItems.map((item) => (
            <section
              key={item.id}
              id={item.id}
              className="scroll-mt-20 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    {item.name}
                  </h2>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    Source: {item.source}
                  </p>
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>

              <div className="mt-4 rounded-xl border border-line bg-card/60 p-4">
                <PlaygroundDemo id={item.id} />
              </div>
            </section>
          ))}
        </div>
      </div>

      <DiagonalHatch />
    </>
  );
}

function PlaygroundDemo({ id }: { id: string }) {
  const [tone, setTone] = useState<"default" | "success" | "warning">("success");
  const [activePill, setActivePill] = useState<"Home" | "Projects" | "Resume">("Projects");
  const [emptyResetCount, setEmptyResetCount] = useState(0);
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmedCount, setConfirmedCount] = useState(0);

  switch (id) {
    case "metric-card":
      return (
        <div className="space-y-3">
          <div className="flex gap-1.5 font-mono text-[11px]">
            {(["default", "success", "warning"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={cn(
                  "rounded-md border border-line px-2 py-0.5 capitalize",
                  tone === t
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative max-w-xs overflow-hidden rounded-2xl border border-line bg-card p-4 shadow-sm">
            <div
              className={cn(
                "absolute left-0 top-0 h-0.5 w-full opacity-80",
                tone === "success" && "bg-emerald-500",
                tone === "warning" && "bg-amber-500",
                tone === "default" && "bg-indigo-500"
              )}
            />
            <div className="flex items-start justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Direct CO Attainment
              </p>
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-xl",
                  tone === "success" && "bg-emerald-500/15 text-emerald-400",
                  tone === "warning" && "bg-amber-500/15 text-amber-400",
                  tone === "default" && "bg-indigo-500/15 text-indigo-400"
                )}
              >
                <TrendingUp className="size-4" />
              </div>
            </div>
            <p className="mt-2.5 text-2xl font-bold tracking-tight text-foreground">
              {tone === "success" ? "88.4%" : tone === "warning" ? "58.2%" : "2.74"}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              NBA Level 3 Threshold Met
            </p>
          </div>
        </div>
      );

    case "hover-preview":
      return (
        <p className="text-sm text-muted-foreground">
          Hover over{" "}
          <HoverPreview
            label="Apex Vouchers"
            href="https://apexvouchers.com/"
            title="Apex Vouchers"
            subtitle="apexvouchers.com"
            image="/images/projects/apex-vouchers.webp"
            accentClass="text-[#fe6e00]"
          />{" "}
          or{" "}
          <HoverPreview
            label="G3B Education"
            href="https://www.g3beducation.com/"
            title="G3B Education"
            subtitle="g3beducation.com"
            image="/images/projects/g3b-education.png"
            accentClass="text-[#00a5ef]"
          />{" "}
          to inspect cursor-tilted floating cards.
        </p>
      );

    case "lines-spotlight":
      return (
        <p className="font-mono text-xs text-muted-foreground">
          Move your cursor across the viewport edges — dual radial CSS masks
          bound to <code className="text-foreground">--spot-x</code> and{" "}
          <code className="text-foreground">--spot-y</code> illuminate the 1px
          architectural borders in real time.
        </p>
      );

    case "notch-nav":
      return (
        <div className="flex w-fit items-center gap-1 rounded-lg border border-line bg-background p-1.5">
          {(["Home", "Projects", "Resume"] as const).map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setActivePill(label)}
              className={cn(
                "flex h-8 items-center gap-1.5 rounded-md px-2.5 font-mono text-xs transition-all",
                activePill === label
                  ? "bg-muted-foreground/15 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <GraduationCap className="size-3.5" />
              {activePill === label && <span>{label}</span>}
            </button>
          ))}
        </div>
      );

    case "shimmer-button":
      return (
        <button
          type="button"
          className="shimmer-btn group relative inline-flex items-center gap-2.5 overflow-hidden rounded-lg border border-white/15 bg-neutral-950 py-2 pl-4 pr-2.5 text-sm font-medium text-neutral-50"
        >
          <span className="shimmer-streak pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <span className="relative z-10">Hover for Shimmer</span>
          <span className="relative z-10 flex size-5 items-center justify-center rounded bg-neutral-50 text-neutral-950">
            <ArrowRight className="size-3.5" />
          </span>
        </button>
      );

    case "empty-state":
      return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line px-5 py-8 text-center">
          <div className="flex size-10 items-center justify-center rounded-full border border-line bg-muted text-muted-foreground">
            <FolderOpen className="size-4" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              No Course Outcomes Mapped
            </p>
            <p className="max-w-xs text-xs text-muted-foreground">
              Add CO1–CO6 definitions to start tracking PO articulation and attainment scores.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEmptyResetCount((c) => c + 1)}
            className="rounded-md border border-line bg-muted px-3 py-1 font-mono text-[11px] text-foreground transition-colors hover:bg-muted/80"
          >
            {emptyResetCount > 0 ? `Initialized (${emptyResetCount})` : "Add Course Outcome"}
          </button>
        </div>
      );

    case "question-card":
      return (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">
              Class 10 · Exercise 5.2
            </span>
            <div className="flex gap-1 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={cn(
                  "rounded border border-line px-2 py-0.5",
                  lang === "en" && "bg-foreground text-background"
                )}
              >
                ENG
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={cn(
                  "rounded border border-line px-2 py-0.5",
                  lang === "hi" && "bg-foreground text-background"
                )}
              >
                हिन्दी
              </button>
            </div>
          </div>
          <p className="text-sm text-foreground">
            {lang === "en"
              ? "Find the 31st term of an AP whose 11th term is 38 and the 16th term is 73."
              : "उस A.P. का 31वाँ पद ज्ञात कीजिए, जिसका 11वाँ पद 38 है और 16वाँ पद 73 है।"}
          </p>
          <p className="rounded-md border border-line bg-muted/50 px-3 py-1.5 font-mono text-xs text-muted-foreground">
            a₃₁ = a + 30d = −32 + 30(7) = 178
          </p>
        </div>
      );

    case "confirm-dialog":
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="rounded-lg border border-line bg-muted px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted/80"
            >
              Archive Course Outcome
            </button>
            {confirmedCount > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400">
                <CheckCircle2 className="size-3.5" />
                Confirmed ({confirmedCount})
              </span>
            )}
          </div>
          {confirmOpen && (
            <div className="mt-2 rounded-lg border border-amber-500/40 bg-background p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-400" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-foreground">
                    Archive CO3 without hard delete?
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Existing question marks and CO-PO mappings remain preserved.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedCount((c) => c + 1);
                        setConfirmOpen(false);
                      }}
                      className="rounded bg-foreground px-2.5 py-1 font-mono text-[11px] text-background"
                    >
                      Confirm Archive
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmOpen(false)}
                      className="rounded border border-line px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      );

    default:
      return (
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span className="font-mono text-xs text-muted-foreground">
            Click to preview View Transitions circular light/dark reveal
          </span>
        </div>
      );
  }
}
