import Link from "next/link";
import { componentItems, type ComponentShowcaseItem } from "@/data/components";
import { ShimmerButton } from "./ShimmerButton";

export function ComponentsShowcase() {
  return (
    <section id="components" className="pt-4 sm:pt-5">
      <div className="flex items-baseline gap-2 px-4 pb-3 sm:px-5">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Components
        </h2>
        <span className="font-mono text-sm text-muted-foreground">
          ({componentItems.length})
        </span>
      </div>

      {/* Hairline-divided grid: 2 cols mobile, 3 cols sm+ matching obuseklearns.dev */}
      <div className="screen-line-top grid grid-cols-2 sm:grid-cols-3">
        {componentItems.map((item) => (
          <Link
            key={item.id}
            href={`/components#${item.id}`}
            className="flex h-[62px] items-center gap-3 border-b border-r border-line px-4 py-3.5 transition-colors hover:bg-muted-foreground/5 sm:px-5 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:[&:nth-child(3n)]:border-r-0"
          >
            <div className="relative flex size-8 shrink-0 items-center justify-center rounded-md border border-line bg-muted/60 text-muted-foreground">
              <ComponentGlyph iconKey={item.iconKey} />
              {item.hasDot && (
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-sky-400"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {item.name}
              </p>
              <p className="truncate font-mono text-[10px] text-muted-foreground">
                {item.source}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex justify-center py-5">
        <ShimmerButton href="/components">All Components</ShimmerButton>
      </div>
    </section>
  );
}

function ComponentGlyph({
  iconKey,
}: {
  iconKey: ComponentShowcaseItem["iconKey"];
}) {
  switch (iconKey) {
    case "metric":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2" y="3" width="12" height="10" rx="2" />
          <path d="M5 10V7.5M8 10V6M11 10V8.5" strokeLinecap="round" />
        </svg>
      );
    case "hover-preview":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2" y="2.5" width="12" height="8" rx="1.5" />
          <path d="M4.5 13h7" strokeLinecap="round" />
        </svg>
      );
    case "spotlight":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M2 5.5h12M2 10.5h12M5.5 2v12M10.5 2v12" strokeLinecap="round" />
        </svg>
      );
    case "notch-nav":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="1.5" y="5" width="13" height="6" rx="3" />
          <circle cx="5" cy="8" r="1" fill="currentColor" />
          <path d="M8.5 8h3" strokeLinecap="round" />
        </svg>
      );
    case "shimmer":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2" y="4.5" width="12" height="7" rx="2" />
          <path d="M6.5 4.5 4.5 11.5M9.5 4.5l-2 7" strokeLinecap="round" />
        </svg>
      );
    case "matrix":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
          <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
          <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
          <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
        </svg>
      );
    case "question":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2.5" y="2.5" width="11" height="11" rx="2" />
          <path d="M5 6.5h6M5 9.5h4" strokeLinecap="round" />
        </svg>
      );
    case "dialog":
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="2" y="3.5" width="12" height="9" rx="2" />
          <path d="M5.5 9.5h2M9.5 9.5h1" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="8" cy="8" r="3.5" />
          <path d="M8 2v1.2M8 12.8V14M2 8h1.2M12.8 8H14" strokeLinecap="round" />
        </svg>
      );
  }
}
