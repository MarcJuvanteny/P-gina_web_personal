"use client";

import Link from "next/link";
import { FadeInSection } from "./FadeInSection";

export type CarouselItem = {
  id: string;
  href: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  accent: "coral" | "teal" | "amber";
};

const ACCENT_GRADIENT: Record<CarouselItem["accent"], string> = {
  coral: "from-coral/25",
  teal: "from-teal/25",
  amber: "from-amber/25",
};

type Props = {
  kicker?: string;
  heading?: string;
  items: CarouselItem[];
  viewAllHref?: string;
  viewAllLabel?: string;
  id?: string;
};

export function ProjectCarousel({
  kicker,
  heading,
  items,
  viewAllHref,
  viewAllLabel,
  id,
}: Props) {
  return (
    <section id={id} className="border-t border-white/[0.09] px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        {heading && (
          <FadeInSection>
            {kicker && (
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-fg/45">
                {kicker}
              </p>
            )}
            <h2 className="font-serif text-3xl text-fg sm:text-4xl">{heading}</h2>
          </FadeInSection>
        )}

        <FadeInSection delayMs={150}>
          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group w-[78vw] shrink-0 snap-start sm:w-[340px]"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-sm border border-white/[0.09] bg-gradient-to-br ${ACCENT_GRADIENT[item.accent]} to-bg-alt transition-colors group-hover:border-white/25`}
                >
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-sm text-fg/30">
                    {item.title}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-serif text-lg text-fg">{item.title}</h3>
                  {item.subtitle && (
                    <p className="mt-1 text-sm text-fg/60">{item.subtitle}</p>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.12] px-2.5 py-1 text-xs text-fg/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </FadeInSection>

        {viewAllHref && viewAllLabel && (
          <FadeInSection delayMs={250}>
            <Link
              href={viewAllHref}
              className="mt-10 inline-block text-sm text-fg/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-fg"
            >
              {viewAllLabel} →
            </Link>
          </FadeInSection>
        )}
      </div>
    </section>
  );
}
