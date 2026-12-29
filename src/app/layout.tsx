import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/content";
import { INTRO_KEY, INTRO_TTL_MS } from "@/lib/motion";
import "./globals.css";

/** Runs before first paint: if the intro already played this session, hide it before it can flash. */
const introScript = `try{var t=+localStorage.getItem(${JSON.stringify(INTRO_KEY)});if(t&&Date.now()-t<${INTRO_TTL_MS})document.documentElement.classList.add("intro-seen")}catch(e){}`;

/** Ankish V2: display face for headings, the hero word and canvas text. */
const ankish = localFont({
  src: "./fonts/Ankish.otf",
  variable: "--font-ankish",
  display: "block",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "Juve — Marc Juvanteny · Frontend & AI Engineer",
  description:
    "Marc Juvanteny (Juve), Frontend & AI Engineer. Design, React, Next.js and AI products, from idea to launch.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script may add `intro-seen` to <html> before React hydrates
    <html lang="en" className={ankish.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
