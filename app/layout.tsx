import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LinesSpotlight } from "@/components/LinesSpotlight";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CommandPalette } from "@/components/CommandPalette";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sharvan Kumar — Full Stack Developer",
  description:
    "Full Stack Developer & B.Tech CSE student from Punjab, India building web applications, SaaS products, and AI-powered digital experiences.",
  keywords: [
    "Sharvan Kumar",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Punjab India",
    "Portfolio",
  ],
  authors: [{ name: "Sharvan Kumar" }],
  openGraph: {
    title: "Sharvan Kumar — Full Stack Developer",
    description:
      "Building web applications, SaaS products & digital experiences.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} dark`}
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <SmoothScroll />
        <LinesSpotlight />
        <CommandPalette />

        <div className="relative min-h-screen overflow-x-clip">
          <div className="mx-auto flex min-h-screen max-w-(--layout-max-width) flex-col border-x border-line">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
