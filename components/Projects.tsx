"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  ExternalLink,
  Github,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectSandbox } from "./ProjectSandbox";
import { cn } from "@/lib/utils";

export function Projects() {
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(projects.filter((p) => p.defaultOpen).map((p) => p.id))
  );

  useEffect(() => {
    const onFocusProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!id) return;
      setOpenIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    };
    window.addEventListener("focus-project", onFocusProject);
    return () => window.removeEventListener("focus-project", onFocusProject);
  }, []);

  const toggleProject = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section id="projects" className="pt-4 sm:pt-5">
      <div className="px-4 pb-3 sm:px-5">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Projects
        </h2>
      </div>

      <ul>
        {projects.map((project) => {
          const isOpen = openIds.has(project.id);
          return (
            <li key={project.id} className="screen-line-top">
              <article>
                {/* Accordion Header */}
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30 sm:px-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleProject(project.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <div
                      className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-line bg-muted font-mono text-xs font-semibold text-foreground"
                      style={{
                        boxShadow: `inset 0 0 0 1px ${project.accentColor}22`,
                      }}
                    >
                      {project.logo ? (
                        <Image
                          src={project.logo}
                          alt={`${project.title} logo`}
                          fill
                          sizes="36px"
                          className="object-contain p-1"
                        />
                      ) : (
                        <span style={{ color: project.accentColor }}>
                          {project.monogram}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[15px] font-semibold text-foreground sm:text-base">
                        {project.title}
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-muted-foreground">
                          {project.year}
                        </span>
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {project.category}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title} live demo`}
                        title="Live Demo"
                        className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <ExternalLink className="size-4" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        title="GitHub Repository"
                        className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <Github className="size-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={
                        isOpen
                          ? `Collapse ${project.title}`
                          : `Expand ${project.title}`
                      }
                      onClick={() => toggleProject(project.id)}
                      className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Project Body */}
                {isOpen && (
                  <div className="space-y-4 px-4 pb-6 pt-1 sm:px-5">
                    {/* Laptop Preview Frame matching obuseklearns.dev */}
                    <div
                      className="relative overflow-hidden rounded-xl border border-line bg-gradient-to-b from-muted-foreground/10 to-transparent px-3 py-5 sm:px-6 sm:py-7"
                      style={{
                        backgroundImage:
                          "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                    >
                      <div className="mx-auto max-w-[620px]">
                        <div className="overflow-hidden rounded-t-xl border border-white/15 bg-neutral-950 shadow-2xl">
                          {/* Minimal browser/laptop bezel bar */}
                          <div className="flex items-center justify-between border-b border-white/10 bg-neutral-900/90 px-3 py-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="size-2 rounded-full bg-white/20" />
                              <span className="size-2 rounded-full bg-white/20" />
                              <span className="size-2 rounded-full bg-white/20" />
                            </div>
                            <span className="truncate font-mono text-[10px] text-neutral-400">
                              {project.liveUrl
                                ? project.liveUrl.replace(/^https?:\/\//, "")
                                : project.repoUrl?.replace(
                                    /^https?:\/\/github\.com\//,
                                    "github/"
                                  )}
                            </span>
                            <span className="w-8" />
                          </div>

                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                            {project.screenshot ? (
                              <Image
                                src={project.screenshot}
                                alt={`${project.title} screenshot`}
                                fill
                                sizes="(max-width: 768px) 100vw, 620px"
                                className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                              />
                            ) : project.sandboxKey ? (
                              <ProjectSandbox sandboxKey={project.sandboxKey} />
                            ) : null}
                          </div>
                        </div>
                        {/* Subtle laptop base lip */}
                        <div className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-lg border border-t-0 border-white/10 bg-neutral-800/70 dark:bg-neutral-900" />
                      </div>
                    </div>

                    {/* Prose Description */}
                    <p className="text-[15px] leading-[1.6] text-muted-foreground/95">
                      {project.description}
                    </p>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-input bg-input/30 px-2.5 font-mono text-xs text-foreground transition-colors hover:bg-input/50"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="size-3" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-input bg-input/30 px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-input/50 hover:text-foreground"
                        >
                          <Github className="size-3" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>

                    {/* Tech Tags */}
                    <ul className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
