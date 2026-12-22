"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="screen-line-top">
      <div className="flex flex-col items-center gap-3 px-4 py-5 text-center font-mono text-xs text-muted-foreground sm:px-5">
        <p className="text-foreground/90">
          {profile.name} · {profile.title}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
          <a
            href={`mailto:${profile.email}`}
            className="transition-colors hover:text-foreground"
          >
            {profile.email}
          </a>
          <span aria-hidden="true" className="text-line">
            ·
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <span aria-hidden="true" className="text-line">
            ·
          </span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <span aria-hidden="true" className="text-line">
            ·
          </span>
          <a
            href={profile.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LeetCode
          </a>
        </div>

        <div className="flex items-center gap-4 pt-1 text-[11px] text-muted-foreground/80">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span aria-hidden="true" className="text-line">
            |
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3" />
          </button>
        </div>
      </div>

      {/* Subtle architectural monochrome developer skyline strip echoing obuseklearns.dev */}
      <div
        aria-hidden="true"
        className="screen-line-top overflow-hidden px-4 pt-3 text-muted-foreground/25"
      >
        <svg
          viewBox="0 0 760 56"
          className="mx-auto block w-full max-w-[760px]"
          fill="none"
        >
          <path
            d="M0 55H760"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          {[
            22, 58, 92, 130, 168, 205, 245, 286, 326, 365, 405, 444, 484, 524,
            562, 602, 642, 682, 722,
          ].map((x, idx) => {
            const h = 18 + ((idx * 13) % 14);
            const r = 6 + (idx % 3);
            return (
              <g key={x} opacity={0.45 + (idx % 3) * 0.18}>
                <circle
                  cx={x}
                  cy={55 - h - r - 2}
                  r={r}
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d={`M${x - 10} 55 C${x - 10} ${55 - h}, ${x + 10} ${55 - h}, ${x + 10} 55`}
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </footer>
  );
}
