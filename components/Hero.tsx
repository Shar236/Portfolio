"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  SendHorizontal,
  Mail,
  FileText,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import { profile, socialTiles } from "@/data/profile";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  chips?: { label: string; href: string; external?: boolean }[];
}

const initialMessages: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    text: "hello there 👋 ask about my projects, stack, internships, or resume.",
  },
];

function getBotReply(query: string): Omit<ChatMessage, "id" | "role"> {
  const q = query.toLowerCase();
  if (q.includes("project") || q.includes("work") || q.includes("build")) {
    return {
      text: "I've shipped Apex Vouchers, CO-PO Attainment Calculator, G3B Education, Passion Maths Study, Logic Looper, Disease Prediction, Techverse CT University, and Jane Trade.",
      chips: [
        { label: "View Projects", href: "#projects" },
        { label: "GitHub", href: profile.github, external: true },
      ],
    };
  }
  if (q.includes("intern") || q.includes("exp") || q.includes("job") || q.includes("company")) {
    return {
      text: "I'm the founder of Dottangel and have worked as an SDE Intern at Blue Stock Fintech, Software Development Intern at CT University, and AI/ML Intern at Solitaire Infosys.",
      chips: [
        { label: "Experience", href: "#experience" },
        { label: "Resume", href: "/resume" },
      ],
    };
  }
  if (q.includes("stack") || q.includes("tech") || q.includes("skill") || q.includes("lang")) {
    return {
      text: "I build with TypeScript, JavaScript, Python, C++, React, Next.js, Node.js, Express, MongoDB, PostgreSQL, MySQL, Tailwind CSS, Docker, and Scikit-learn.",
      chips: [{ label: "Full Stack", href: "#stack" }],
    };
  }
  if (q.includes("resume") || q.includes("cv") || q.includes("edu") || q.includes("college")) {
    return {
      text: "I'm pursuing B.Tech CSE at CT University (2023–2027) in Ludhiana, India, with a current SGPA of 8.5/10. You can inspect or download my PDF resume directly.",
      chips: [
        { label: "View Resume", href: "/resume" },
        { label: "Download PDF", href: profile.resumePdf, external: true },
      ],
    };
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return {
      text: `I'm open to software engineering roles and collaborations! Reach me at ${profile.email} or connect on LinkedIn.`,
      chips: [
        { label: "Email Me", href: `mailto:${profile.email}` },
        { label: "LinkedIn", href: profile.linkedin, external: true },
      ],
    };
  }
  return {
    text: "I'm Sharvan Kumar, a Full Stack Developer from Punjab, India building web apps, SaaS products, and AI tools. Try asking about projects, stack, experience, or contact!",
    chips: [
      { label: "About me", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Resume", href: "/resume" },
    ],
  };
}

export function Hero() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % profile.cyclingTaglines.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages]);

  // Subtle reactive dot-matrix canvas inside hero chat pane
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let mouseX = -999;
    let mouseY = -999;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const gap = 14;
      for (let x = 8; x < w; x += gap) {
        for (let y = 8; y < h; y += gap) {
          const dist = Math.hypot(x - mouseX, y - mouseY);
          const boost = Math.max(0, 1 - dist / 95);
          const alpha = (isDark ? 0.12 : 0.14) + boost * 0.35;
          const r = 0.85 + boost * 0.8;
          ctx.fillStyle = isDark
            ? `rgba(255,255,255,${alpha.toFixed(3)})`
            : `rgba(10,10,10,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouseX = -999;
      mouseY = -999;
    };

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    canvas.parentElement?.addEventListener("pointermove", onMove);
    canvas.parentElement?.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("pointermove", onMove);
      canvas.parentElement?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      { id: `a-${Date.now() + 1}`, role: "assistant", ...reply },
    ]);
    setInput("");
  };

  return (
    <div id="top">
      {/* Top Interactive Split Band (h-52 = 208px matching obuseklearns.dev) */}
      <section className="screen-line-bottom relative h-52 overflow-hidden">
        <div className="flex h-full">
          {/* Left: Interactive Mini Chat over reactive dot grid */}
          <div className="relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden p-2.5 sm:p-3">
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
            />

            <div
              ref={threadRef}
              className="relative z-10 flex flex-1 flex-col gap-2 overflow-y-auto pr-1"
            >
              {messages.map((msg) =>
                msg.role === "assistant" ? (
                  <div key={msg.id} className="flex flex-col gap-1.5">
                    <div className="flex items-end gap-2">
                      <div className="relative size-6 shrink-0 overflow-hidden rounded-full border border-line bg-muted">
                        <Image
                          src={profile.photo}
                          alt={profile.name}
                          fill
                          sizes="24px"
                          className="object-cover object-[50%_15%]"
                        />
                      </div>
                      <div className="w-fit max-w-[90%] rounded-3xl bg-muted-foreground/20 px-3 py-1.5 text-[13px] leading-snug text-foreground backdrop-blur-[2px]">
                        {msg.text}
                      </div>
                    </div>
                    {msg.chips && (
                      <div className="ml-8 flex flex-wrap gap-1.5">
                        {msg.chips.map((chip) =>
                          chip.external ? (
                            <a
                              key={chip.label}
                              href={chip.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-line bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {chip.label}
                              <ArrowUpRight className="size-2.5" />
                            </a>
                          ) : chip.href.startsWith("#") ? (
                            <a
                              key={chip.label}
                              href={chip.href}
                              className="rounded-full border border-line bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {chip.label}
                            </a>
                          ) : (
                            <Link
                              key={chip.label}
                              href={chip.href}
                              className="rounded-full border border-line bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                            >
                              {chip.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="ml-auto w-fit max-w-[85%] rounded-3xl bg-foreground px-3 py-1.5 text-[13px] leading-snug text-background"
                  >
                    {msg.text}
                  </div>
                )
              )}
            </div>

            <form onSubmit={handleSend} className="relative z-10 mt-1.5">
              <input
                id="hero-chat-input"
                name="hero-chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                aria-label="Ask Sharvan assistant"
                className="h-10 w-full rounded-xl border border-border bg-background/85 py-2 pl-3 pr-10 text-sm text-foreground caret-primary placeholder:text-muted-foreground backdrop-blur-sm focus:border-ring focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <SendHorizontal className="size-4" />
              </button>
            </form>
          </div>

          {/* Right: Real Portrait Photo (best.webp) */}
          <div className="relative h-full w-[38vw] max-w-[164px] shrink-0 p-2 sm:w-[272px] sm:max-w-none sm:p-2.5">
            <div className="relative h-full w-full overflow-hidden rounded-xl border border-line bg-muted">
              <Image
                src="/images/pic2.webp"
                alt="Sharvan Kumar — Full Stack Developer"
                fill
                sizes="(max-width: 640px) 164px, 272px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lower Profile & Social Bento Band */}
      <section className="screen-line-top">
        <div className="flex flex-col sm:flex-row sm:items-stretch">
          {/* Avatar + Identity */}
          <div className="flex min-w-0 flex-1 items-stretch gap-3 p-2 sm:gap-4">
            <div className="relative size-28 shrink-0 overflow-hidden rounded-lg border border-line bg-muted sm:size-34">
              <Image
                src="/images/best.webp"
                alt="Sharvan Kumar portrait"
                fill
                sizes="(max-width: 640px) 112px, 136px"
                className="scale-110 object-cover object-[50%_15%]"
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5 sm:py-1">
              <div>
                <p className="font-mono text-xs text-muted-foreground sm:text-sm">
                  {profile.greeting}
                </p>
                <h1 className="font-caveat text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {profile.name}
                  <span className="sr-only">
                    {" "}
                    — Full Stack Developer in Punjab, India
                  </span>
                </h1>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground sm:text-xs">
                  {profile.title} · {profile.location}
                </p>
                <div
                  aria-live="polite"
                  className="mt-1 flex items-start gap-1.5 font-mono text-[11px] leading-snug text-muted-foreground/90 sm:text-xs"
                >
                  <span aria-hidden="true" className="text-muted-foreground/60">
                    —
                  </span>
                  <span>{profile.cyclingTaglines[taglineIndex]}</span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                  <span className="relative flex size-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to SWE opportunities
                </span>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Social Tiles: 2x3 on desktop, 1x6 row on mobile */}
          <div className="screen-line-top p-2 sm:screen-line-left sm:border-t-0 sm:before:hidden">
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-2">
              {socialTiles.map((tile) => {
                const icon = renderSocialIcon(tile.id);
                const tileClasses = cn(
                  "flex h-8 w-full items-center justify-center rounded-md transition-transform duration-150 hover:scale-[1.04] sm:size-[41.33px] sm:rounded-lg",
                  tile.bgClass,
                  tile.textClass
                );

                if (tile.external) {
                  return (
                    <a
                      key={tile.id}
                      href={tile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${tile.label} (${tile.handle})`}
                      title={`${tile.label} — ${tile.handle}`}
                      className={tileClasses}
                    >
                      {icon}
                    </a>
                  );
                }

                if (tile.href.startsWith("mailto:")) {
                  return (
                    <a
                      key={tile.id}
                      href={tile.href}
                      aria-label={`${tile.label} (${tile.handle})`}
                      title={`${tile.label} — ${tile.handle}`}
                      className={tileClasses}
                    >
                      {icon}
                    </a>
                  );
                }

                return (
                  <Link
                    key={tile.id}
                    href={tile.href}
                    aria-label={tile.label}
                    title={`${tile.label} — ${tile.handle}`}
                    className={tileClasses}
                  >
                    {icon}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function renderSocialIcon(id: string) {
  switch (id) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.21 11.19.6.11.82-.26.82-.58v-2.03c-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.49.98.11-.76.42-1.28.76-1.58-2.67-.3-5.47-1.31-5.47-5.82 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.5.12-3.13 0 0 1.01-.32 3.3 1.21a11.7 11.7 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.83.12 3.13.77.83 1.24 1.88 1.24 3.17 0 4.52-2.81 5.52-5.49 5.81.43.37.82 1.09.82 2.2v3.26c0 .32.22.69.83.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "leetcode":
      return <Code2 className="size-4" />;
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "email":
      return <Mail className="size-4" />;
    default:
      return <FileText className="size-4" />;
  }
}
