"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import {
  Search,
  Home,
  User,
  LayoutGrid,
  Image as ImageIcon,
  Layers,
  FileText,
  Briefcase,
  Mail,
  Github,
  Linkedin,
  Download,
  Component,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
} from "lucide-react";
import { projects } from "@/data/projects";
import { designs } from "@/data/designs";
import { componentItems } from "@/data/components";
import { experienceEntries } from "@/data/experience";
import { profile } from "@/data/profile";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const navigateToSection = (sectionId: string, fallbackPath = "/") => {
    setOpen(false);
    if (sectionId === "top") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }

    if (pathname === "/") {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(fallbackPath === "/" ? `/#${sectionId}` : fallbackPath);
  };

  const openExternal = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const triggerResumeDownload = () => {
    setOpen(false);
    const link = document.createElement("a");
    link.href = profile.resumePdf;
    link.download = "Sharvan_Kumar_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const visibleProjects =
    showAllProjects || search.trim().length > 0
      ? projects
      : projects.slice(0, 3);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setSearch("");
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[18%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-[14px] bg-popover p-0 shadow-2xl ring-1 ring-foreground/10 focus:outline-none"
        >
          <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
          <Command
            loop
            className="flex w-full flex-col bg-popover text-popover-foreground"
          >
            <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <Command.Input
                id="command-palette-search"
                name="command-palette-search"
                autoFocus
                value={search}
                onValueChange={setSearch}
                placeholder="Type a command or search projects, designs, components..."
                className="h-8 w-full rounded-lg bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="hidden rounded border border-line bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[340px] overflow-y-auto p-1.5">
              <Command.Empty className="py-8 text-center font-mono text-xs text-muted-foreground">
                No matching commands or entries found.
              </Command.Empty>

              <Command.Group
                heading="Navigation"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                <CommandItem
                  icon={Home}
                  label="Go to Home"
                  hint="Top"
                  onSelect={() => navigateToSection("top")}
                />
                <CommandItem
                  icon={User}
                  label="Go to About"
                  hint="Hello"
                  onSelect={() => navigateToSection("about")}
                />
                <CommandItem
                  icon={LayoutGrid}
                  label="Go to Projects"
                  hint={`${projects.length} items`}
                  onSelect={() => navigateToSection("projects")}
                />
                <CommandItem
                  icon={ImageIcon}
                  label="Go to Designs"
                  hint={`${designs.length} shots`}
                  onSelect={() => navigateToSection("designs", "/designs")}
                />
                <CommandItem
                  icon={Layers}
                  label="Go to Stack"
                  hint="01–06"
                  onSelect={() => navigateToSection("stack")}
                />
                <CommandItem
                  icon={FileText}
                  label="Go to Resume"
                  hint="Preview & PDF"
                  onSelect={() => {
                    setOpen(false);
                    router.push("/resume");
                  }}
                />
                <CommandItem
                  icon={Briefcase}
                  label="Go to Experience"
                  hint={`${experienceEntries.length} roles`}
                  onSelect={() => navigateToSection("experience")}
                />
                <CommandItem
                  icon={Mail}
                  label="Contact me"
                  hint={profile.email}
                  onSelect={() => {
                    setOpen(false);
                    window.location.href = `mailto:${profile.email}`;
                  }}
                />
              </Command.Group>

              <Command.Separator className="my-1 h-px bg-line" />

              <Command.Group
                heading="Links & Actions"
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                <CommandItem
                  icon={Github}
                  label="Open GitHub"
                  hint="@Shar236"
                  external
                  onSelect={() => openExternal(profile.github)}
                />
                <CommandItem
                  icon={Linkedin}
                  label="Open LinkedIn"
                  hint="in/sharvankumar236"
                  external
                  onSelect={() => openExternal(profile.linkedin)}
                />
                <CommandItem
                  icon={Download}
                  label="Download Resume"
                  hint="Sharvan_Kumar_Resume.pdf"
                  onSelect={triggerResumeDownload}
                />
              </Command.Group>

              <Command.Separator className="my-1 h-px bg-line" />

              <Command.Group
                heading={`Projects (${projects.length})`}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {visibleProjects.map((project) => (
                  <Command.Item
                    key={project.id}
                    value={`project ${project.title} ${project.category} ${project.technologies.join(" ")}`}
                    onSelect={() => {
                      setOpen(false);
                      if (pathname === "/") {
                        window.dispatchEvent(
                          new CustomEvent("focus-project", { detail: project.id })
                        );
                        document
                          .getElementById("projects")
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else {
                        router.push(`/#projects`);
                      }
                    }}
                    className="flex h-8 cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-foreground aria-selected:bg-muted"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded border border-line bg-muted/60 font-mono text-[10px] text-muted-foreground">
                        {project.monogram}
                      </span>
                      <span className="truncate">{project.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {project.category}
                    </span>
                  </Command.Item>
                ))}
                <Command.Item
                  value="toggle all projects"
                  onSelect={() => setShowAllProjects((prev) => !prev)}
                  className="flex h-8 cursor-pointer items-center justify-between rounded-lg px-2 py-1 font-mono text-xs text-muted-foreground aria-selected:bg-muted aria-selected:text-foreground"
                >
                  <span>
                    {showAllProjects ? "Show fewer projects" : `Show all ${projects.length} projects`}
                  </span>
                  {showAllProjects ? (
                    <ChevronUp className="size-3.5" />
                  ) : (
                    <ChevronDown className="size-3.5" />
                  )}
                </Command.Item>
              </Command.Group>

              <Command.Separator className="my-1 h-px bg-line" />

              <Command.Group
                heading={`Designs (${designs.length})`}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {designs.map((design) => (
                  <Command.Item
                    key={design.id}
                    value={`design ${design.title} ${design.category}`}
                    onSelect={() => openExternal(design.liveUrl)}
                    className="flex h-8 cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-foreground aria-selected:bg-muted"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <ImageIcon className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">{design.title}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {design.category}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Separator className="my-1 h-px bg-line" />

              <Command.Group
                heading={`Components (${componentItems.length})`}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground"
              >
                {componentItems.map((comp) => (
                  <Command.Item
                    key={comp.id}
                    value={`component ${comp.name} ${comp.source}`}
                    onSelect={() => {
                      setOpen(false);
                      router.push(`/components#${comp.id}`);
                    }}
                    className="flex h-8 cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-foreground aria-selected:bg-muted"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Component className="size-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">{comp.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {comp.source}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function CommandItem({
  icon: Icon,
  label,
  hint,
  external,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  hint: string;
  external?: boolean;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={`${label} ${hint}`}
      onSelect={onSelect}
      className="flex h-8 cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm text-foreground aria-selected:bg-muted"
    >
      <span className="flex min-w-0 items-center gap-2">
        <Icon className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate">{label}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
        <span>{hint}</span>
        {external && <ArrowUpRight className="size-3" />}
      </span>
    </Command.Item>
  );
}
