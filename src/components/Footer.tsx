"use client";

import { useLang } from "@/lib/i18n/LangContext";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.09] px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs text-fg/45 sm:flex-row sm:items-center sm:justify-between">
        <span>
          {t("nav_logo")} — {year}. {t("footer_rights")}
        </span>
        <span>{t("footer_location")}</span>
      </div>
    </footer>
  );
}
