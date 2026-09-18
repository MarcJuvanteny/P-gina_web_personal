"use client";

import { LANGS } from "@/lib/i18n/translations";
import { useLang } from "@/lib/i18n/LangContext";

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={`flex items-center gap-1 text-xs tracking-wide ${className}`}
      role="group"
      aria-label="Language"
    >
      {LANGS.map(({ code, label }, i) => (
        <span key={code} className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            className={`px-1.5 py-1 transition-colors ${
              lang === code ? "text-fg" : "text-fg/45 hover:text-fg/80"
            }`}
          >
            {label}
          </button>
          {i < LANGS.length - 1 && <span className="text-fg/20">/</span>}
        </span>
      ))}
    </div>
  );
}
