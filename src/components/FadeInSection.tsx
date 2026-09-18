"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ElementType,
  type ReactNode,
} from "react";

function noopSubscribe() {
  return () => {};
}

function getObserverSupport() {
  return typeof IntersectionObserver !== "undefined";
}

function getObserverSupportServer() {
  return false;
}

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Delay in ms before the fade-in transition starts, for staggering. */
  delayMs?: number;
  /** Replay the animation every time the element re-enters the viewport. */
  once?: boolean;
  threshold?: number;
};

export function FadeInSection({
  children,
  className = "",
  as: Tag = "div",
  delayMs = 0,
  once = true,
  threshold = 0.2,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const supportsObserver = useSyncExternalStore(
    noopSubscribe,
    getObserverSupport,
    getObserverSupportServer,
  );

  useEffect(() => {
    if (!supportsObserver) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, supportsObserver]);

  const effectiveVisible = visible || !supportsObserver;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`transition-[opacity,transform] duration-[1500ms] ease-out will-change-transform ${
        effectiveVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      } ${className}`}
      style={{ transitionDelay: effectiveVisible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
