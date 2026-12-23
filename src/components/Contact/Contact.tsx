"use client";

import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { CHAT, CONTACT, mailto } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import styles from "./Contact.module.css";

/** How long the typing dots show before each reply (skipped with reduced motion). */
const TYPING_MS = 900;
const GROW = 0.14;
const SHRINK = 0.72;
/** How long a Copy button says "Copied" before going back. */
const COPIED_MS = 1500;

type Msg =
  | { id: number; kind: "me"; text: string }
  | { id: number; kind: "answer"; text: string }
  | { id: number; kind: "cta"; question: string };

/** Scatter a handful of green pixels out of an element. */
function burst(el: HTMLElement) {
  if (prefersReducedMotion()) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 26; i++) {
    const d = document.createElement("i");
    d.className = styles.px;
    d.style.left = r.left + Math.random() * r.width + "px";
    d.style.top = r.top + Math.random() * r.height + "px";
    document.body.appendChild(d);
    requestAnimationFrame(() => {
      d.style.transform = `translate(${(Math.random() - 0.5) * 160}px,${(Math.random() - 0.2) * 140}px) scale(${Math.random() * 0.8})`;
      d.style.opacity = "0";
    });
    setTimeout(() => d.remove(), 800);
  }
}

/** The final question, as a chat: a few canned answers, then always the same nudge to talk to the real person. */
export default function Contact() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // Scroll only the message list, never the page: bring the latest question to its top,
  // so the question and its whole answer (card included) read on one screen.
  useEffect(() => {
    const log = logRef.current;
    const q = [...(log?.querySelectorAll<HTMLElement>("[data-q]") ?? [])].pop();
    if (!log || !q) return;
    const top = Math.min(q.offsetTop - 10, log.scrollHeight - log.clientHeight);
    log.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [msgs, typing]);

  const ask = (question: string, answer?: string) => {
    if (busy) return;
    const id = () => nextId.current++;
    const replies: Msg[] = [
      ...(answer ? [{ id: id(), kind: "answer" as const, text: answer }] : []),
      { id: id(), kind: "cta", question },
    ];
    setMsgs((m) => [...m, { id: id(), kind: "me", text: question }]);

    if (prefersReducedMotion()) {
      setMsgs((m) => [...m, ...replies]);
      return;
    }
    setBusy(true);
    setTyping(true);
    replies.forEach((reply, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setMsgs((m) => [...m, reply]);
          const last = i === replies.length - 1;
          setTyping(!last);
          if (last) setBusy(false);
        }, TYPING_MS * (i + 1)),
      );
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = draft.trim();
    if (!q || busy) return;
    ask(q);
    setDraft("");
    inputRef.current?.focus({ preventScroll: true });
  };

  const lastCta = msgs.findLast((m) => m.kind === "cta")?.id;

  return (
    <section id="contact" className={styles.contact} aria-labelledby="ct">
      <div className={`wrap ${styles.inner}`}>
        <p className="mono" style={{ color: "var(--g)" }}>
          Last question · Open to Frontend &amp; AI Engineer roles
        </p>
        <h2 id="ct">
          Ask <em>JUVE</em> anything.
        </h2>
        <p className={styles.sub}>I&apos;m an AI engineer, so of course there&apos;s a chat. Ask away.</p>

        <div className={styles.panel}>
          <div ref={logRef} className={styles.log} role="log" aria-live="polite" aria-label="Chat with Juve's AI assistant">
            <div className={`${styles.msg} ${styles.juve}`}>
              <p>{CHAT.hello}</p>
            </div>
            {msgs.map((m) =>
              m.kind === "me" ? (
                <p key={m.id} className={`${styles.msg} ${styles.me}`} data-q>
                  {m.text}
                </p>
              ) : m.kind === "answer" ? (
                <div key={m.id} className={`${styles.msg} ${styles.juve}`}>
                  <p>{m.text}</p>
                </div>
              ) : (
                <div key={m.id} className={styles.reply}>
                  <div className={`${styles.msg} ${styles.cta}`}>
                    <p className={styles.ctaTitle}>{CHAT.replyTitle}</p>
                    <p>{CHAT.replyText}</p>
                  </div>
                  {m.id === lastCta && <ContactCard question={m.question} />}
                </div>
              ),
            )}
            {typing && (
              <div className={`${styles.msg} ${styles.typing}`}>
                <span aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.sr}>Juve is typing</span>
              </div>
            )}
          </div>

          <p className={`mono ${styles.ai}`}>
            <span className="dot" aria-hidden="true" />
            AI assistant
          </p>
          <form className={styles.bar} onSubmit={submit}>
            <label htmlFor="ask" className={styles.sr}>
              Ask Juve a question
            </label>
            <input
              ref={inputRef}
              id="ask"
              type="text"
              autoComplete="off"
              placeholder="Ask me anything…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className={styles.send} aria-disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>

          <div className={styles.chips}>
            {CHAT.quick.map(({ q, a }) => (
              <button key={q} type="button" aria-disabled={busy} onClick={() => ask(q, a)}>
                {q}
              </button>
            ))}
          </div>
        </div>

        <p className={`mono ${styles.foot}`}>Model: marc-1.0 (human) · Context window: all yours</p>

        <div id="contact-details" className={styles.details} aria-labelledby="cd">
          <h3 id="cd" className="mono">
            Contact Marc directly
          </h3>
          <dl>
            <div>
              <dt className="mono">Email</dt>
              <dd>
                <a href={mailto()}>{CONTACT.email}</a>
                <CopyButton text={CONTACT.email} label="Copy email" done="Copied" className={styles.copyEmail} />
              </dd>
            </div>
            <div>
              <dt className="mono">Phone</dt>
              <dd>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="mono">LinkedIn</dt>
              <dd>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener">
                  {CONTACT.linkedinLabel} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono">GitHub</dt>
              <dd>
                <a href={CONTACT.github} target="_blank" rel="noopener">
                  {CONTACT.githubLabel} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
          </dl>
          <p className={`mono ${styles.where}`}>{CONTACT.location}</p>
        </div>
      </div>
    </section>
  );
}

/** Ways to reach the real Juve, with the visitor's question pre-filled. Mounted fresh for each reply. */
function ContactCard({ question }: { question: string }) {
  const [nos, setNos] = useState(0);
  const firstRef = useRef<HTMLAnchorElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // The buttons grow (with a transition) on every "No": follow the card's height so its bottom stays in view.
  useEffect(() => {
    const card = cardRef.current;
    const log = card?.closest<HTMLElement>("[role=log]");
    if (!card || !log) return;
    let first = true; // the first callback is the card's arrival, which the list already scrolls to smoothly
    const ro = new ResizeObserver(() => {
      if (!first) log.scrollTo({ top: log.scrollHeight });
      first = false;
    });
    ro.observe(card);
    return () => ro.disconnect();
  }, []);

  const mail = mailto(CHAT.mailBody + question);

  const grow = 1 + GROW * nos;
  const shrink = Math.pow(SHRINK, nos);
  const big = { fontSize: 11 * grow, padding: `${4 * grow}px ${11 * grow}px` };
  const gone = nos >= CHAT.noSteps.length;

  const no = (el: HTMLElement) => {
    burst(el);
    const n = nos + 1;
    setNos(n);
    // The button disappears on the last click: hand focus to the first action instead of dropping it.
    if (n >= CHAT.noSteps.length) firstRef.current?.focus({ preventScroll: true });
  };

  return (
    <div ref={cardRef} className={styles.card}>
      <div className={styles.row}>
        <div className={styles.id}>
          <span className={styles.k}>WhatsApp · Phone</span>
          <span className={styles.v}>{CONTACT.phone}</span>
        </div>
        <div className={styles.acts}>
          <CopyButton text={CONTACT.phone} style={big} className={styles.copy} />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.id}>
          <span className={styles.k}>Email</span>
          <span className={styles.v}>{CONTACT.email}</span>
        </div>
        <div className={styles.acts}>
          <a ref={firstRef} href={mail} style={big}>
            Write
          </a>
          <CopyButton text={CONTACT.email} style={big} className={styles.copy} />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.id}>
          <span className={styles.k}>LinkedIn</span>
          <span className={styles.v}>{CONTACT.linkedinLabel}</span>
        </div>
        <div className={styles.acts}>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener" style={big}>
            Open
          </a>
        </div>
      </div>
      {!gone && (
        <button
          type="button"
          className={styles.no}
          style={{ fontSize: Math.max(6, 11 * shrink), padding: `${Math.max(2, 5 * shrink)}px ${Math.max(4, 11 * shrink)}px` }}
          onClick={(e) => no(e.currentTarget)}
        >
          {CHAT.noSteps[nos]}
        </button>
      )}
    </div>
  );
}

interface CopyProps {
  text: string;
  label?: string;
  done?: string;
  className?: string;
  style?: CSSProperties;
}

/** Copies a value (phone, email) to the clipboard, says so for 1.5 s, then goes back to its label. */
function CopyButton({ text, label = "Copy", done = "Copied ✓", className, style }: CopyProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), COPIED_MS);
  };

  return (
    <button type="button" onClick={copy} className={className} style={style} aria-live="polite">
      {state === "copied" ? done : state === "failed" ? "Select & copy" : label}
    </button>
  );
}
