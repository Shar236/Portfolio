import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { stackCategories } from "@/data/stack";
import { experienceEntries } from "@/data/experience";
import { DiagonalHatch } from "@/components/DiagonalHatch";

export const metadata: Metadata = {
  title: "Resume — Sharvan Kumar",
  description:
    "Software Development Engineer Intern & Full-Stack Developer resume for Sharvan Kumar — B.Tech CSE, internships, selected projects, and technical stack.",
};

const resumeProjects = [
  {
    title: "Apex Vouchers — Exam-Voucher E-Commerce Platform",
    meta: "MERN",
    linkLabel: "apexvouchers.com",
    href: "https://apexvouchers.com/",
    bullets: [
      "Leading a custom MERN rebuild of a WordPress/WooCommerce store selling PTE, IELTS, TOEFL, GRE and other vouchers.",
      "Building an admin dashboard (inventory, orders, customers, CMS, SEO, campaigns) and improving technical SEO.",
    ],
  },
  {
    title: "Jane-Trade — Blockchain Invoice Financing",
    linkLabel: "jane-trade.vercel.app",
    href: "https://jane-trade.vercel.app/",
    bullets: [
      "Built secure REST APIs for invoices, authentication and transactions with blockchain-based invoice verification.",
    ],
  },
  {
    title: "NFT Exchange Marketplace — 1st Place, Hack-the-Block",
    linkLabel: "github.com/Shar236/ChainVerseNexus",
    href: "https://github.com/Shar236/ChainVerseNexus",
    bullets: [
      "Built minting, buying and selling of digital assets with wallet authentication and smart contracts.",
    ],
  },
];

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
            {profile.title}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-mono text-xs text-muted-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-foreground"
            >
              {profile.email}
            </a>
            <span>{profile.phone}</span>
            <span>{profile.location}</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              linkedin.com/in/sharvankumar236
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
              href={profile.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              leetcode.com/u/Sharvan236
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-2.5">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Professional Summary
          </h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground/95">
            {profile.resumeSummary}
          </p>
        </section>

        {/* Technical Skills */}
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
                        {role.title} | {entry.company}
                      </h3>
                      {entry.location && (
                        <p className="font-mono text-xs text-muted-foreground">
                          {entry.location}
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {role.period}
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

        {/* Projects */}
        <section className="space-y-3">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Projects
          </h2>
          <div className="space-y-4">
            {resumeProjects.map((p) => (
              <div key={p.title} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-semibold text-foreground">{p.title}</h3>
                    {p.meta && (
                      <span className="font-mono text-[11px] text-muted-foreground">
                        | {p.meta}
                      </span>
                    )}
                  </div>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground hover:text-foreground"
                  >
                    <span>{p.linkLabel}</span>
                    <ArrowUpRight className="size-3" />
                  </a>
                </div>
                <ul className="space-y-1 text-muted-foreground/95">
                  {p.bullets.map((b, bi) => (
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
            ))}
          </div>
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
                {profile.education.institution} · SGPA: {profile.education.sgpa}
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {profile.education.period}
            </span>
          </div>
        </section>

        {/* Achievements & Leadership */}
        <section className="space-y-2">
          <h2 className="border-y border-line py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Achievements &amp; Leadership
          </h2>
          <ul className="space-y-1 text-muted-foreground/95">
            {profile.achievements.slice(0, 2).map((a) => (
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
