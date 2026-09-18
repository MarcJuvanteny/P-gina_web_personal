"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n/LangContext";
import { LangSwitch } from "./LangSwitch";

export function Nav() {
  const { t } = useLang();

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg/80 via-bg/20 to-transparent">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-5 sm:px-10">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight text-fg"
          aria-label="Home"
        >
          {t("nav_logo")}
        </Link>

        <div className="order-3 flex w-full items-center gap-5 text-xs text-fg/80 sm:order-none sm:w-auto sm:gap-8 sm:text-sm">
          <Link href="/#projects" className="transition-colors hover:text-fg">
            {t("nav_projects")}
          </Link>
          <Link href="/#about" className="transition-colors hover:text-fg">
            {t("nav_about")}
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-fg">
            {t("nav_contact")}
          </Link>
        </div>

        <LangSwitch />
      </nav>
    </header>
  );
}
