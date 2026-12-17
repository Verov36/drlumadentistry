/*
 * "Page not found" page. scripts/prerender.mjs renders it to dist/404.html,
 * which Vercel serves with a 404 status for any address that doesn't exist.
 * It is static HTML (no client JavaScript), so every link here is absolute:
 * the page can be shown at any depth, e.g. /old/page/that/moved.
 */
import logoImg from "./imports/logo.jpeg";

const PHONE = "757-430-2600";

const links = [
  { label: "Our services",       href: "/#services" },
  { label: "About Dr. Luma",     href: "/#about" },
  { label: "Meet the team",      href: "/#team" },
  { label: "Patient reviews",    href: "/#reviews" },
  { label: "Book an appointment", href: "/#book" },
];

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--smoke)",
        padding: "3rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: 560, width: "100%", textAlign: "center" }}>
        <a href="/" style={{ display: "inline-block", marginBottom: "2.5rem" }}>
          <img src={logoImg} alt="Atlantic Dental Care home" height={64} style={{ height: 64, width: "auto" }} />
        </a>
        <p style={{ color: "var(--green)", fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
          Error 404
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(32px, 5vw, 44px)", lineHeight: 1.15, marginBottom: "1rem" }}>
          We couldn't find that page
        </h1>
        <p style={{ color: "var(--mist)", fontSize: 16, lineHeight: 1.65, marginBottom: "2rem" }}>
          The address may be mistyped, or the page may have moved. Everything about
          Atlantic Dental Care is on our home page.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "2.5rem" }}>
          <a href="/" className="btn-green">Go to the home page</a>
          <a href={`tel:${PHONE}`} className="btn-green" style={{ background: "var(--ink)" }}>Call {PHONE}</a>
        </div>
        <nav aria-label="Popular pages">
          <ul style={{ listStyle: "none", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem" }}>
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} style={{ color: "var(--ink)", fontSize: 14, fontWeight: 600 }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
