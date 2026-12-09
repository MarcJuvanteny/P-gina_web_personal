import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/** Ankish V2: display face for headings, the hero word and canvas text. */
const ankish = localFont({
  src: "./fonts/Ankish.otf",
  variable: "--font-ankish",
  display: "block",
  preload: true,
});

export const metadata: Metadata = {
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
    <html lang="en" className={ankish.variable}>
      <body>{children}</body>
    </html>
  );
}
