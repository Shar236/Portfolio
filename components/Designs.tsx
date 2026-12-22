import Image from "next/image";
import { designs } from "@/data/designs";
import { ShimmerButton } from "./ShimmerButton";

export function Designs() {
  const featured = designs.slice(0, 4);

  return (
    <section id="designs" className="p-4 sm:p-5">
      <div className="flex items-baseline gap-2 pb-3">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Designs
        </h2>
        <span className="font-mono text-sm text-muted-foreground">
          ({designs.length})
        </span>
      </div>

      <div className="screen-line-top relative pt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featured.map((design, idx) => (
            <a
              key={design.id}
              href={design.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col gap-2.5 ${
                idx >= 2 ? "opacity-85 transition-opacity hover:opacity-100" : ""
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-muted">
                <Image
                  src={design.image}
                  alt={`${design.title} website design preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 353px"
                  className="object-cover object-top transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:object-[50%_20%]"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="truncate font-medium text-foreground">
                  {design.title}
                </span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {design.category} · {design.year}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom row smooth fade into CTA matching obuseklearns.dev */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background/95 via-background/55 to-transparent"
        />
      </div>

      <div className="relative z-10 mt-2 flex justify-center">
        <ShimmerButton href="/designs">All Designs</ShimmerButton>
      </div>
    </section>
  );
}
