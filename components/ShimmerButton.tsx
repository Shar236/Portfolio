import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  download?: boolean;
}

export function ShimmerButton({
  href,
  children,
  className,
  external,
  download,
}: ShimmerButtonProps) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="shimmer-streak pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full"
      />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 flex size-5 items-center justify-center rounded bg-neutral-50 text-neutral-950 transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="size-3.5" />
      </span>
    </>
  );

  const classes = cn(
    "shimmer-btn group relative inline-flex items-center gap-2.5 overflow-hidden rounded-lg border border-white/15 bg-neutral-950 py-2 pl-4 pr-2.5 text-sm font-medium text-neutral-50 shadow-sm transition-colors hover:bg-neutral-900 dark:border-white/15",
    className
  );

  if (external || download) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
