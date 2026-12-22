"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HoverPreviewProps {
  label: string;
  href: string;
  title: string;
  subtitle: string;
  image?: string;
  accentClass?: string;
  external?: boolean;
}

export function HoverPreview({
  label,
  href,
  title,
  subtitle,
  image,
  accentClass = "text-sky-400",
  external = true,
}: HoverPreviewProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, tilt: 0 });
  const prevX = useRef(0);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const dx = e.clientX - prevX.current;
    prevX.current = e.clientX;
    const clampedTilt = Math.max(-5, Math.min(5, dx * 0.35));
    setPos({
      x: e.clientX,
      y: e.clientY,
      tilt: clampedTilt,
    });
  };

  return (
    <span className="relative inline-block">
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onMouseEnter={(e) => {
          prevX.current = e.clientX;
          setPos({ x: e.clientX, y: e.clientY, tilt: 0 });
          setOpen(true);
        }}
        onMouseMove={handleMove}
        onMouseLeave={() => setOpen(false)}
        className={cn(
          "relative inline-flex items-center font-medium no-underline transition-opacity hover:opacity-90 after:absolute after:inset-x-0 after:-bottom-[0.06em] after:h-0.5 after:bg-current",
          accentClass
        )}
      >
        {label}
      </a>

      {open && (
        <span
          role="tooltip"
          style={{
            left: `${Math.min(pos.x + 14, (typeof window !== "undefined" ? window.innerWidth : 1200) - 270)}px`,
            top: `${Math.max(12, pos.y - 175)}px`,
            transform: `rotate(${pos.tilt}deg)`,
          }}
          className="pointer-events-none fixed z-50 hidden w-60 overflow-hidden rounded-xl border border-line bg-popover p-1.5 shadow-2xl transition-transform duration-150 sm:block"
        >
          {image ? (
            <span className="relative block aspect-[16/10] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src={image}
                alt={title}
                fill
                sizes="240px"
                className="object-cover object-top"
              />
            </span>
          ) : (
            <span className="flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-line bg-muted/60 font-mono text-xs text-muted-foreground">
              {title}
            </span>
          )}
          <span className="flex items-center justify-between gap-2 px-1.5 pt-1.5 pb-0.5">
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-foreground">{title}</span>
              <span className="block truncate font-mono text-[10px] text-muted-foreground">
                {subtitle}
              </span>
            </span>
            <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
          </span>
        </span>
      )}
    </span>
  );
}
