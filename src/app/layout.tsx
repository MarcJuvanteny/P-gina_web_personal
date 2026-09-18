import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { LangProvider } from "@/lib/i18n/LangContext";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marc — Frontend developer",
  description:
    "Frontend developer working across React and Next.js, with a background in graphic design and audiovisual production.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg font-sans text-fg antialiased">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
