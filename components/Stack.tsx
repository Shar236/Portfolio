import { stackCategories } from "@/data/stack";

export function Stack() {
  return (
    <section id="stack" className="pt-4 sm:pt-5">
      <div className="px-4 pb-3 sm:px-5">
        <h2 className="font-caveat text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Stack
        </h2>
      </div>

      <div className="screen-line-top">
        {stackCategories.map((group) => (
          <div
            key={group.index}
            className="grid grid-cols-1 border-b border-line last:border-b-0 sm:grid-cols-[220px_1fr]"
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 font-mono text-sm text-muted-foreground sm:border-b-0 sm:border-r sm:px-5 sm:py-3.5">
              <span className="text-xs text-muted-foreground/70">
                {group.index}
              </span>
              <span className="text-foreground/90">{group.category}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 px-4 py-3 sm:px-5 sm:py-3.5">
              {group.items.map((item) => (
                <span
                  key={`${group.index}-${item.name}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-muted px-2 py-0.5 text-xs text-foreground sm:px-2.5 sm:py-1 sm:text-sm"
                >
                  {item.iconKey && <TechBadgeIcon iconKey={item.iconKey} />}
                  <span>{item.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TechBadgeIcon({ iconKey }: { iconKey: string }) {
  const cls = "size-3.5 shrink-0 text-muted-foreground";
  switch (iconKey) {
    case "javascript":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-[#F7DF1E] font-mono text-[8px] font-bold text-black">
          JS
        </span>
      );
    case "typescript":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-[#3178C6] font-mono text-[8px] font-bold text-white">
          TS
        </span>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden="true">
          <path d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.4v.6H5.9S3 6.4 3 10.9c0 4.5 2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.4S16.6 2 11.9 2zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm2.6 18.6c4.5 0 4.2-2 4.2-2v-2.1h-4.4v-.6h6.2s2.9.3 2.9-4.2c0-4.5-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.5 2.5H10.2s-2.4 0-2.4 2.3v3.9s-.4 2.4 4.3 2.4zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
        </svg>
      );
    case "cpp":
      return (
        <span className="inline-flex size-3.5 items-center justify-center rounded-[3px] bg-[#00599C] font-mono text-[7px] font-bold text-white">
          C+
        </span>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="#61DAFB" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-current" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 6.87 17.27L9.3 6.8H7.8v10.4h1.4V9.05l8.45 10.97A10 10 0 0 0 12 2zm3.2 4.8h-1.4v5.7l1.4 1.8V6.8z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#38BDF8" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#3C873A" aria-hidden="true">
          <path d="M12 2 3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#2496ED" aria-hidden="true">
          <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm3-3h2v2h-2V4zm3 0h2v2h-2V4zm-6 6h2v2H7v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm3 0h2v2h-2v-2zm5.5 2.3c-.6-.4-1.5-.5-2.3-.3-.2-.8-.7-1.4-1.3-1.9l-.4-.3-.3.4c-.5.7-.6 1.7-.4 2.5-.4.2-.9.3-1.4.3H2.8c-.4 2.8.5 5.4 2.5 7 1.6 1.3 3.7 1.9 6.2 1.9 4.8 0 8.4-2.2 10.1-6.2.7 0 2.1 0 2.9-1.4.1-.2.3-.6.3-.6l-.3-.4z" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className="size-3 shrink-0 fill-current" aria-hidden="true">
          <path d="M12 3 2 20h20L12 3z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#F05032" aria-hidden="true">
          <path d="M21.62 11.11 12.89 2.38a1.29 1.29 0 0 0-1.82 0L9.26 4.19l2.29 2.29a1.53 1.53 0 0 1 1.94 1.95l2.21 2.21a1.53 1.53 0 1 1-.92.86l-2.06-2.06v5.42a1.53 1.53 0 1 1-1.26-.05V9.32a1.53 1.53 0 0 1-.83-2.01L8.36 5.05l-6 6a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.71-8.71a1.29 1.29 0 0 0 0-1.78z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 fill-current" aria-hidden="true">
          <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.21 11.19.6.11.82-.26.82-.58v-2.03c-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.8 2.81 1.28 3.49.98.11-.76.42-1.28.76-1.58-2.67-.3-5.47-1.31-5.47-5.82 0-1.29.47-2.34 1.24-3.17-.12-.3-.54-1.5.12-3.13 0 0 1.01-.32 3.3 1.21a11.7 11.7 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.83.12 3.13.77.83 1.24 1.88 1.24 3.17 0 4.52-2.81 5.52-5.49 5.81.43.37.82 1.09.82 2.2v3.26c0 .32.22.69.83.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5Z" />
        </svg>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-muted-foreground/70"
        />
      );
  }
}
