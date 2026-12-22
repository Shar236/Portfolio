"use client";

import { useState } from "react";
import { Code2, Layers, Cpu, GraduationCap, ChevronDown, ArrowUpRight } from "lucide-react";
import { experienceEntries, type ExperienceRole } from "@/data/experience";
import { cn } from "@/lib/utils";

export function Experience() {
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());

  const toggleRole = (key: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <section id="experience" className="pt-4 sm:pt-5">
      <div className="px-4 pb-3 sm:px-5">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Experience
        </h2>
      </div>

      <div>
        {experienceEntries.map((entry) => (
          <div key={entry.id} className="screen-line-top px-4 py-4 sm:px-5">
            {/* Company Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line bg-muted font-mono text-[10px] font-semibold"
                  style={{ color: entry.accentColor }}
                >
                  {entry.monogram}
                </div>
                <h3 className="text-lg font-semibold leading-snug text-foreground">
                  {entry.company}
                </h3>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                {entry.location && <span>{entry.location}</span>}
                {entry.badgeText && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-muted px-2 py-0.5 text-[11px]">
                    <span className="size-1.5 rounded-full bg-sky-400" />
                    {entry.badgeText}
                  </span>
                )}
              </div>
            </div>

            {/* Roles Timeline */}
            <div className="mt-3 space-y-3">
              {entry.roles.map((role, rIdx) => {
                const roleKey = `${entry.id}-${rIdx}`;
                const isOpen = !collapsed.has(roleKey);
                return (
                  <div key={roleKey} className="relative">
                    <button
                      type="button"
                      onClick={() => toggleRole(roleKey)}
                      aria-expanded={isOpen}
                      className="group/experience-position relative flex w-full items-center justify-between gap-2 py-1 text-left before:pointer-events-none before:absolute before:-top-1 before:-right-1 before:-bottom-1.5 before:left-8 before:rounded-lg before:transition-colors hover:before:bg-muted/30"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border border-line bg-background text-muted-foreground">
                          <RoleIcon icon={role.icon} />
                        </span>
                        <span className="relative z-10 truncate text-[15px] font-medium text-foreground">
                          {role.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "relative z-10 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {/* Timeline Body */}
                    {isOpen && (
                      <div className="relative ml-3 border-l border-line pl-6 pt-2 pb-1">
                        {/* Metadata Strip */}
                        <dl className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
                          <div className="inline-flex items-center">
                            <dt className="sr-only">Employment Type</dt>
                            <dd>{role.employmentType}</dd>
                          </div>
                          <span aria-hidden="true" className="text-line">
                            |
                          </span>
                          <div className="inline-flex items-center">
                            <dt className="sr-only">Employment Period</dt>
                            <dd>{role.period}</dd>
                          </div>
                          {role.duration && (
                            <>
                              <span aria-hidden="true" className="text-line">
                                |
                              </span>
                              <div className="inline-flex items-center">
                                <dt className="sr-only">Duration</dt>
                                <dd>{role.duration}</dd>
                              </div>
                            </>
                          )}
                          {role.projectLink && (
                            <>
                              <span aria-hidden="true" className="text-line">
                                |
                              </span>
                              <a
                                href={role.projectLink.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-foreground underline decoration-line underline-offset-4 hover:decoration-foreground"
                              >
                                <span>{role.projectLink.label}</span>
                                <ArrowUpRight className="size-3" />
                              </a>
                            </>
                          )}
                        </dl>

                        {/* Bullet List */}
                        <ul className="mt-2.5 space-y-1.5 text-[15px] leading-[1.6] text-muted-foreground/90">
                          {role.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-[9px] size-1.5 shrink-0 bg-muted-foreground/60"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Experience Tech Tags (rounded-md border bg-muted/50 matching obuseklearns.dev) */}
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {role.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md border border-line bg-muted/50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoleIcon({ icon }: { icon: ExperienceRole["icon"] }) {
  switch (icon) {
    case "code":
      return <Code2 className="size-3.5" />;
    case "layers":
      return <Layers className="size-3.5" />;
    case "cpu":
      return <Cpu className="size-3.5" />;
    case "graduation":
      return <GraduationCap className="size-3.5" />;
  }
}
