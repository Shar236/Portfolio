import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { designs } from "@/data/designs";
import { DiagonalHatch } from "@/components/DiagonalHatch";

export const metadata: Metadata = {
  title: "Designs — Sharvan Kumar",
  description:
    "Website designs, production storefronts, and UI concepts crafted by Sharvan Kumar.",
};

export default function DesignsPage() {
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
            Designs
          </h1>
          <span className="font-mono text-sm text-muted-foreground">
            ({designs.length})
          </span>
        </div>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-muted-foreground">
          Production storefronts, client websites, and landing page concepts.
          Hover a shot to inspect the scroll framing, or open the live site.
        </p>
      </section>

      <DiagonalHatch />

      <section className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {designs.map((design) => (
            <article key={design.id} className="group flex flex-col gap-3">
              <a
                href={design.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-muted"
              >
                <Image
                  src={design.image}
                  alt={`${design.title} preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:object-[50%_22%]"
                />
                {design.badge && (
                  <span className="absolute right-2.5 top-2.5 rounded-full border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
                    {design.badge}
                  </span>
                )}
              </a>

              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-medium text-foreground">
                    {design.title}
                  </h2>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {design.category} · {design.year}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {design.description}
                </p>
                <a
                  href={design.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-0.5 font-mono text-xs text-foreground/80 underline decoration-line underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  <span>
                    {design.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <DiagonalHatch />
    </>
  );
}
