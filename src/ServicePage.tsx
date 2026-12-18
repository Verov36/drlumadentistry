/*
 * Template for the service pages in src/servicePages.ts. Rendered to static
 * HTML at build time by scripts/prerender.mjs; it ships no client JavaScript,
 * so it loads fast and every crawler reads it. Links are absolute ("/#book")
 * because the page lives outside the home page.
 */
import logoImg from "./imports/logo.jpeg";
import { PHONE, EMAIL, ADDRESS, MAPS_URL, GOOGLE_LISTING_URL, FACEBOOK_PAGE_URL } from "./content";
import { servicePages, type ServicePage as Page } from "./servicePages";

const SITE = "https://www.drluma.com";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** JSON for a <script> block: stop "</script>" inside strings from closing it. */
const ldJson = (data: unknown) => JSON.stringify(data, null, 2).replace(/</g, "\\u003c");

/** Everything that goes in <head> for one service page. */
export function servicePageHead(page: Page): string {
  const url = `${SITE}/${page.slug}`;
  const structured: unknown[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.name.replace("®", ""),
      serviceType: page.serviceType,
      url,
      description: page.description,
      areaServed: { "@type": "City", name: "Virginia Beach" },
      provider: { "@type": "Dentist", "@id": `${SITE}/#dentist`, name: "Dr. Evelyn E. Luma, DDS, PLC", url: SITE, telephone: "+1-757-430-2600" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: url },
      ],
    },
  ];
  if (page.faqs.length) {
    structured.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:site_name" content="Atlantic Dental Care" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...structured.map(d => `<script type="application/ld+json">\n${ldJson(d)}\n</script>`),
  ].join("\n    ");
}

const muted = "var(--mist)";

export default function ServicePage({ page }: { page: Page }) {
  const others = servicePages.filter(p => p.slug !== page.slug);
  return (
    <>
      <a className="figma-bypass-link" href="#main">Skip to content</a>
      <header style={{ background: "var(--ink)", padding: "0.875rem 0" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <a href="/" style={{ display: "flex", alignItems: "center", background: "#fff", borderRadius: 6, padding: "6px 10px" }}>
            <img src={logoImg} alt="Atlantic Dental Care — home" height={44} style={{ height: 44, width: "auto", display: "block" }} />
          </a>
          <nav aria-label="Main" style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            <a href="/#services" style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, textDecoration: "none" }}>All services</a>
            <a href="/#about" style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, textDecoration: "none" }}>About Dr. Luma</a>
            <a href="/#reviews" style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, textDecoration: "none" }}>Reviews</a>
            <a href={`tel:${PHONE}`} style={{ color: "var(--green-muted)", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>{PHONE}</a>
            <a href="/#book" className="btn-green" style={{ fontSize: 13, padding: "0.6rem 1.25rem" }}>Book Now</a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section style={{ background: "var(--green-light)", padding: "clamp(2.5rem,6vw,4.5rem) 0" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: muted, marginBottom: "1rem" }}>
              <a href="/" style={{ color: "var(--green)", textDecoration: "none", fontWeight: 600 }}>Home</a>
              <span aria-hidden="true"> › </span>
              <span aria-current="page">{page.name}</span>
            </nav>
            <h1 className="serif" style={{ fontSize: "clamp(32px,5vw,52px)", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "1.25rem" }}>{page.h1}</h1>
            {page.intro.map(p => (
              <p key={p} style={{ color: muted, fontSize: "clamp(15px,1.7vw,18px)", lineHeight: 1.7, marginBottom: "0.875rem", maxWidth: 680 }}>{p}</p>
            ))}
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
              <a href={page.ctaHref ?? "/#book"} className="btn-green">{page.cta} →</a>
              {page.ctaHref?.startsWith("tel:")
                ? <a href="/#book" className="btn-green" style={{ background: "var(--ink)" }}>Request an appointment online</a>
                : <a href={`tel:${PHONE}`} className="btn-green" style={{ background: "var(--ink)" }}>Call {PHONE}</a>}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-pad" style={{ background: "#fff" }}>
          <div className="container">
            <h2 className="h-section" style={{ marginBottom: "2rem" }}>{page.cardsHeading}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
              {page.cards.map(c => (
                <article key={c.title} className="svc-card">
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: "0.5rem" }}>{c.title}</h3>
                  <p style={{ fontSize: 14, color: muted, lineHeight: 1.65 }}>{c.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {page.photos && (
          <section className="section-pad" style={{ background: "var(--smoke)" }}>
            <div className="container">
              {page.photosHeading && <h2 className="h-section" style={{ marginBottom: "2rem" }}>{page.photosHeading}</h2>}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
                {page.photos.map(ph => (
                  <figure key={ph.src} style={{ background: "#fff" }}>
                    <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "contain", display: "block", background: "#fff" }} />
                    <figcaption style={{ fontSize: 13, color: muted, padding: "0.75rem 1rem", fontWeight: 600 }}>{ph.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {page.extra && (
          <section className="section-pad" style={{ background: "var(--ink)" }}>
            <div className="container">
              <h2 className="h-section" style={{ color: "#fff", marginBottom: "2rem" }}>{page.extraHeading}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
                {page.extra.map(c => (
                  <article key={c.title} style={{ background: "rgba(255,255,255,0.05)", padding: "1.5rem" }}>
                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginBottom: "0.5rem" }}>{c.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.65 }}>{c.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Doctor */}
        <section className="section-pad" style={{ background: "#fff" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <h2 className="h-section" style={{ marginBottom: "1.25rem" }}>Your dentist: Dr. Evelyn E. Luma, DDS</h2>
            <p style={{ color: muted, fontSize: 16, lineHeight: 1.75, marginBottom: "0.875rem" }}>
              Dr. Luma earned her BS in Chemistry from Southwestern Oklahoma State University (1993) and her DDS from Meharry Medical College in Nashville, TN (May 2000). She completed her general practice residency at St. Elizabeth's Hospital in Washington, D.C., then practiced in Northern Virginia and Hampton, VA before establishing her solo practice here in Virginia Beach — bringing 25 years of experience to every patient she sees.
            </p>
            <p style={{ color: muted, fontSize: 16, lineHeight: 1.75 }}>
              ADA member · Tidewater Dental Association · Invisalign® Provider · Zoom! Certified · American Academy of Periodontology award recipient · CareCredit accepted.{" "}
              <a href="/#about" style={{ color: "var(--green)", fontWeight: 700 }}>More about Dr. Luma</a>
            </p>
          </div>
        </section>

        {page.faqs.length > 0 && (
          <section className="section-pad" style={{ background: "var(--smoke)" }}>
            <div className="container" style={{ maxWidth: 860 }}>
              <h2 className="h-section" style={{ marginBottom: "1.5rem" }}>Questions patients ask</h2>
              {page.faqs.map(f => (
                <div key={f.q} style={{ borderTop: "1px solid var(--line)", padding: "1.25rem 0" }}>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: "0.5rem" }}>{f.q}</h3>
                  <p style={{ color: muted, fontSize: 15, lineHeight: 1.7 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Visit */}
        <section className="section-pad" style={{ background: "var(--green)" }}>
          <div className="container" style={{ maxWidth: 860, textAlign: "center" }}>
            <h2 className="serif" style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", marginBottom: "1rem" }}>Visit Atlantic Dental Care</h2>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 16, lineHeight: 1.7, marginBottom: "1.5rem" }}>
              {ADDRESS} · Monday–Thursday, 8:30 AM – 5:30 PM · Closed Friday–Sunday
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/#book" className="btn-green" style={{ background: "var(--ink)" }}>Book an appointment</a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-green" style={{ background: "#fff", color: "var(--ink)" }}>Get directions</a>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ background: "var(--ink)", padding: "3rem 0 2rem" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
          <div>
            <p className="serif" style={{ color: "#fff", fontSize: 20, marginBottom: "0.75rem" }}>Atlantic Dental Care</p>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.7 }}>
              Dr. Evelyn E. Luma, DDS<br />1244 Perimeter Pkwy, Suite 444<br />Virginia Beach, VA 23454
            </p>
            <a href={`tel:${PHONE}`} style={{ color: "var(--green-muted)", fontWeight: 700, display: "block", marginTop: "0.5rem", textDecoration: "none" }}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`} style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, textDecoration: "none" }}>{EMAIL}</a>
          </div>
          <nav aria-label="Services">
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.75rem" }}>More services</p>
            {others.map(p => (
              <a key={p.slug} href={`/${p.slug}`} style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none", marginBottom: "0.5rem" }}>{p.name}</a>
            ))}
            <a href="/#services" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none" }}>All services</a>
          </nav>
          <div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Find us</p>
            <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none", marginBottom: "0.5rem" }}>Google reviews</a>
            <a href={FACEBOOK_PAGE_URL} target="_blank" rel="noopener noreferrer" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none", marginBottom: "0.5rem" }}>Facebook</a>
            <a href="/#disclosure" style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: 14, textDecoration: "none" }}>Disclosure &amp; nondiscrimination</a>
          </div>
        </div>
      </footer>
    </>
  );
}
