"use client";

import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { useLang } from "@/lib/i18n/LangContext";

export default function NotFound() {
  const { t } = useLang();

  return (
    <>
      <Nav />
      <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl text-fg sm:text-5xl">
          {t("not_found_heading")}
        </h1>
        <p className="mt-4 text-fg/60">{t("not_found_body")}</p>
        <Link
          href="/"
          className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-white/40"
        >
          ← Home
        </Link>
      </main>
      <Footer />
    </>
  );
}
