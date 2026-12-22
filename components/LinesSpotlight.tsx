"use client";

import { useEffect } from "react";

export function LinesSpotlight() {
  useEffect(() => {
    const root = document.documentElement;
    const handleMove = (e: PointerEvent) => {
      root.style.setProperty("--spot-x", `${e.clientX}px`);
      root.style.setProperty("--spot-y", `${e.clientY}px`);
    };
    const handleLeave = () => {
      root.style.setProperty("--spot-x", "-9999px");
      root.style.setProperty("--spot-y", "-9999px");
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <>
      {/* Cursor-reactive subtle radial spotlight illuminating architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        style={{
          background:
            "radial-gradient(240px circle at var(--spot-x) var(--spot-y), rgba(255,255,255,0.035), transparent 80%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-60 overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(220px circle at var(--spot-x) var(--spot-y), black, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(220px circle at var(--spot-x) var(--spot-y), black, transparent 80%)",
        }}
      >
        <div className="mx-auto h-full max-w-(--layout-max-width) border-x border-foreground/15" />
      </div>
      {/* Bottom viewport vignette matching obuseklearns.dev */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-28 bg-background mask-[linear-gradient(to_top,black,transparent)]"
      />
    </>
  );
}
