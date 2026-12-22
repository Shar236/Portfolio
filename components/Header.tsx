"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  LayoutGrid,
  Component,
  Image as ImageIcon,
  FileText,
  Briefcase,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  id: string;
  label: string;
  href: string;
  sectionId?: string;
  routeMatch?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/", sectionId: "top", icon: Home },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    sectionId: "projects",
    icon: LayoutGrid,
  },
  {
    id: "components",
    label: "Components",
    href: "/#components",
    sectionId: "components",
    routeMatch: "/components",
    icon: Component,
  },
  {
    id: "designs",
    label: "Designs",
    href: "/#designs",
    sectionId: "designs",
    routeMatch: "/designs",
    icon: ImageIcon,
  },
  {
    id: "resume",
    label: "Resume",
    href: "/#resume",
    sectionId: "resume",
    routeMatch: "/resume",
    icon: FileText,
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    sectionId: "experience",
    icon: Briefcase,
  },
];

const mobileMenuItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Designs", href: "/designs" },
  { label: "Components", href: "/components" },
  { label: "Stack", href: "/#stack" },
  { label: "Resume", href: "/resume" },
  { label: "Experience", href: "/#experience" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrollId, setScrollId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeId =
    pathname === "/components"
      ? "components"
      : pathname === "/designs"
      ? "designs"
      : pathname === "/resume"
      ? "resume"
      : scrollId;

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["projects", "designs", "components", "resume", "experience"];
    const onScroll = () => {
      if (window.scrollY < 160) {
        setScrollId("home");
        return;
      }
      const triggerY = window.innerHeight * 0.35;
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = id;
          }
        }
      }
      setScrollId(current);
    };

    const rafId = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    if (item.href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (item.href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(item.href.slice(2));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleMobileItemClick = (href: string) => {
    setMobileOpen(false);
    if (href === "/") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
      return;
    }
    if (href.startsWith("/#") && pathname === "/") {
      const target = document.getElementById(href.slice(2));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(href);
  };

  return (
    <header
      data-spot-nav="true"
      className="screen-line-top screen-line-bottom sticky top-0 z-50 h-(--header-height) bg-background"
    >
      <nav className="flex h-full items-center justify-between px-4 font-mono sm:px-6">
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="text-sm font-medium tracking-wide whitespace-nowrap text-foreground transition-opacity hover:opacity-80"
        >
          {profile.brand}
        </Link>

        {/* Desktop Notch Nav */}
        <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                aria-label={item.label}
                className={cn(
                  "flex h-8 items-center justify-center gap-1.5 rounded-md transition-all duration-150",
                  isActive
                    ? "bg-muted-foreground/10 px-2.5 text-sm text-foreground"
                    : "w-8 text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <Icon className="size-4 shrink-0" />
                {isActive && (
                  <span className="text-xs font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Right utilities */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search commands (Ctrl+K)"
            className="flex h-8 min-w-8 items-center justify-center gap-1.5 rounded-lg px-2 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            <Search className="size-4 shrink-0" />
            <span className="hidden items-center gap-1 sm:inline-flex">
              <kbd className="rounded border border-line bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
                Ctrl
              </kbd>
              <kbd className="rounded border border-line bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
                K
              </kbd>
            </span>
          </button>

          {/* Mobile Menu Trigger & Popover */}
          <div ref={menuRef} className="relative lg:hidden">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-haspopup="menu"
              className="flex size-8 flex-col items-end justify-center gap-1.5 rounded-lg px-1.5 text-foreground transition-colors hover:bg-muted"
            >
              <span
                className={cn(
                  "h-px bg-current transition-all duration-150",
                  mobileOpen ? "w-4" : "w-4.5"
                )}
              />
              {!mobileOpen && <span className="h-px w-3 bg-current transition-all duration-150" />}
            </button>

            {mobileOpen && (
              <div
                role="menu"
                className="absolute right-0 top-10 z-50 min-w-[160px] origin-top-right rounded-[10px] bg-popover p-1 shadow-md ring-1 ring-foreground/10"
              >
                {mobileMenuItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    role="menuitem"
                    onClick={() => handleMobileItemClick(item.href)}
                    className="flex w-full items-center rounded-md px-2.5 py-1.5 text-left font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span aria-hidden="true" className="h-4 w-px bg-line" />

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
