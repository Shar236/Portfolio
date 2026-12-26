import Link from "next/link";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { stackCategories } from "@/data/stack";
import { ShimmerButton } from "./ShimmerButton";

export function ResumePreview() {
  return (
    <section id="resume" className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Resume
        </h2>
        <a
          href={profile.resumePdf}
          download="Sharvan_Kumar_Resume.pdf"
          className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-line bg-muted/60 px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Download className="size-3.5" />
          <span>Download PDF</span>
        </a>
      </div>

      {/* Height-capped editorial resume preview matching obuseklearns.dev */}
      <div className="screen-line-top relative max-h-112 overflow-hidden pt-4 text-sm leading-relaxed text-pretty">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {profile.name}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {profile.title} · {profile.location}
          </p>

          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-foreground"
            >
              {profile.email}
            </a>
            <span>{profile.phone}</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              github.com/Shar236
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              linkedin.com/in/sharvankumar236
            </a>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-5">
          <h4 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Summary
          </h4>
          <p className="mt-2.5 text-[14px] leading-relaxed text-muted-foreground/95">
            {profile.resumeSummary}
          </p>
        </div>

        {/* Education */}
        <div className="mt-5">
          <h4 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Education
          </h4>
          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="font-medium text-foreground">
                {profile.education.degree}
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.education.institution} · {profile.education.location}
              </p>
              {profile.education.sgpa && (
                <p className="font-mono text-xs text-muted-foreground">
                  SGPA: {profile.education.sgpa}
                </p>
              )}
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {profile.education.period}
            </span>
          </div>
        </div>

        {/* Skills snapshot */}
        <div className="mt-5 pb-12">
          <h4 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Technical Skills
          </h4>
          <div className="mt-2.5 space-y-1 text-xs text-muted-foreground">
            {stackCategories.slice(0, 4).map((cat) => (
              <p key={cat.index}>
                <span className="font-medium text-foreground">
                  {cat.category}:
                </span>{" "}
                {cat.items.map((i) => i.name).join(", ")}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom fade into CTA */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/90 to-transparent"
        />
      </div>

      <div className="relative z-10 -mt-3 flex flex-wrap items-center justify-center gap-3 pb-1">
        <ShimmerButton href="/resume">View Resume</ShimmerButton>
        <Link
          href="/resume"
          className="sr-only"
        >
          Full Resume Page
        </Link>
      </div>
    </section>
  );
}
