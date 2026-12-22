import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { stackCategories } from "@/data/stack";
import { experienceEntries } from "@/data/experience";
import { projects } from "@/data/projects";
import { DiagonalHatch } from "@/components/DiagonalHatch";

export const metadata: Metadata = {
  title: "Resume — Sharvan Kumar",
  description:
    "Full Stack Developer resume for Sharvan Kumar — B.Tech CSE, internships, selected projects, and technical stack.",
};

export default function ResumePage() {
  return (
    <>
      <section className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to home</span>
          </Link>

          <a
            href={profile.resumePdf}
            download="Sharvan_Kumar_Resume.pdf"
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-white/15 bg-neutral-950 px-3 font-mono text-xs font-medium text-neutral-50 transition-colors hover:bg-neutral-900"
          >
            <Download className="size-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </section>

      <DiagonalHatch />

      <article className="space-y-8 p-4 text-sm leading-relaxed sm:p-6">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {profile.name}
          </h1>
          <p className="text-base text-muted-foreground">
            {profile.title} · {profile.location}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-xs text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-foreground"
            >
              {profile.email}
            </a>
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
            <a
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              leetcode.com/u/Sharvan236
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="space-y-2.5">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Summary
          </h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground/95">
            {profile.resumeSummary}
          </p>
        </section>

        {/* Education */}
        <section className="space-y-2.5">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Education
          </h2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground">
                {profile.education.degree}
              </h3>
              <p className="text-muted-foreground">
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
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Experience
          </h2>
          <div className="space-y-5">
            {experienceEntries.map((entry) =>
              entry.roles.map((role, idx) => (
                <div key={`${entry.id}-${idx}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {role.title} — {entry.company}
                      </h3>
                      {entry.location && (
                        <p className="font-mono text-xs text-muted-foreground">
                          {entry.location}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {role.period}
                      {role.duration ? ` (${role.duration})` : ""}
                    </span>
                  </div>

                  <ul className="space-y-1 text-muted-foreground/95">
                    {role.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1 shrink-0 bg-muted-foreground/60"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-3">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Selected Projects
          </h2>
          <div className="space-y-3.5">
            {projects.slice(0, 6).map((p) => (
              <div key={p.id} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{p.title}</h3>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      ({p.technologies.slice(0, 4).join(" · ")})
                    </span>
                  </div>
                  {(p.liveUrl || p.repoUrl) && (
                    <a
                      href={p.liveUrl || p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground hover:text-foreground"
                    >
                      <span>{p.liveUrl ? "Live" : "GitHub"}</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  )}
                </div>
                <p className="text-muted-foreground/95">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-2.5">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-muted-foreground">
            {stackCategories.map((cat) => (
              <p key={cat.index}>
                <span className="font-medium text-foreground">
                  {cat.category}:
                </span>{" "}
                {cat.items.map((i) => i.name).join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="space-y-2">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Achievements
          </h2>
          <ul className="space-y-1 text-muted-foreground/95">
            {profile.achievements.map((a) => (
              <li key={a} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1 shrink-0 bg-muted-foreground/60"
                />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <DiagonalHatch />
    </>
  );
}
