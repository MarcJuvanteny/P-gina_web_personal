"use client";

import type { SVGProps } from "react";
import { Mail } from "lucide-react";
import { useLang } from "@/lib/i18n/LangContext";
import { FadeInSection } from "./FadeInSection";

const CONTACT_EMAIL = "hello@example.com";
const LINKEDIN_URL = "https://linkedin.com/in/example";
const GITHUB_URL = "https://github.com/example";

// lucide-react doesn't ship brand marks, so GitHub/LinkedIn use inline SVGs.
function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.57.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.53-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.6.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .3.21.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

export function Contact() {
  const { t } = useLang();

  return (
    <section
      id="contact"
      className="border-t border-white/[0.09] px-6 py-24 sm:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-fg/45">
            {t("contact_kicker")}
          </p>
          <h2 className="max-w-2xl font-serif text-3xl text-fg sm:text-5xl">
            {t("contact_heading")}
          </h2>
        </FadeInSection>

        <FadeInSection delayMs={150}>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-10 inline-block rounded-full bg-coral px-7 py-3 text-sm font-medium text-fg transition-opacity hover:opacity-85"
          >
            {t("contact_cta")}
          </a>
        </FadeInSection>

        <FadeInSection delayMs={250}>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-sm text-fg/70">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 transition-colors hover:text-fg"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              {t("contact_email_label")}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 transition-colors hover:text-fg"
            >
              <LinkedinIcon className="h-4 w-4" />
              {t("contact_linkedin_label")}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 transition-colors hover:text-fg"
            >
              <GithubIcon className="h-4 w-4" />
              {t("contact_github_label")}
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
