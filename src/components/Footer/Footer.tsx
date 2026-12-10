import { CONTACT } from "@/lib/content";

const row = { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px 32px" } as const;
const links = { display: "flex", flexWrap: "wrap", gap: "14px 32px" } as const;

export default function Footer() {
  return (
    <footer>
      <div className="wrap mono" style={{ display: "grid", gap: 32, paddingTop: 64, paddingBottom: 48, marginTop: 24, color: "#9A9A9A", borderTop: "1px solid #1a1a1a" }}>
        <nav aria-label="Contact" style={links}>
          <a href={`mailto:${CONTACT.email}`} style={{ color: "var(--g)" }}>
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener">
            WhatsApp ↗
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener">
            LinkedIn ↗
          </a>
          <a href={CONTACT.github} target="_blank" rel="noopener">
            GitHub ↗
          </a>
          <a href={CONTACT.cv} download>
            CV ↓
          </a>
        </nav>
        <div style={row}>
          <span>© 2026 Marc Juvanteny · Juve · Frontend &amp; AI Engineer · Olot, Catalonia</span>
          <span>Designed &amp; built by me</span>
        </div>
      </div>
    </footer>
  );
}
