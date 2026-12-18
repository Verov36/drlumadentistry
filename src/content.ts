/*
 * Shared site content: contact details and the service, technology and FAQ
 * text. Used by the home page (src/App.tsx) and the service pages
 * (src/servicePages.ts), so a change here shows up everywhere.
 */

/* ── Contact & listings ───────────────────────────────────── */
export const PHONE   = "757-430-2600";
export const FAX     = "757-460-2600";
export const EMAIL   = "dora@drluma.com";
export const ADDRESS = "1244 Perimeter Pkwy, Suite 444, Virginia Beach, VA 23454";
/* Google Business Profile — "Dr. Evelyn E. Luma, DDS, PLC" */
export const GOOGLE_PLACE_ID  = "ChIJf_6--JTBuokRzP4vNAnSwwk";
export const GOOGLE_LISTING_URL = `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`;
export const GOOGLE_WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;
/* Shown until the live reviews API is configured; the API overrides these. */
export const GOOGLE_RATING_FALLBACK = 4.9;
export const GOOGLE_REVIEW_COUNT_FALLBACK = 543;
/* The practice's Facebook Page (also linked from the header). */
export const FACEBOOK_PAGE_URL = "https://www.facebook.com/profile.php?id=100063797662154";
/* "profile.php?id=…" pages take ?sk=reviews; vanity URLs take /reviews. */
export const FACEBOOK_REVIEWS_URL = FACEBOOK_PAGE_URL.includes("profile.php")
  ? `${FACEBOOK_PAGE_URL}&sk=reviews`
  : `${FACEBOOK_PAGE_URL.replace(/\/$/, "")}/reviews`;

export const MAPS_URL = GOOGLE_LISTING_URL;
export const MAPS_EMBED_URL = "https://www.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&z=15&output=embed";

/* ── Services, technology, first visit ────────────────────── */
export const pillars = [
  { title: "High Standards",       desc: "Comprehensive treatment planning and emergency care — restoring your smile using conservative, state-of-the-art procedures." },
  { title: "Education & Prevention", desc: "Dental health care, not just disease care. Every visit includes exams, cancer screenings, and home hygiene guidance." },
  { title: "Uncompromising Safety", desc: "All sterilization and infection control protocols follow current ADA, OSHA, and CDC standards — every visit, every time." },
  { title: "Continuing Expertise",  desc: "Our full team attends dental lectures, conventions, and continuing education to stay at the forefront of modern dentistry." },
];

export const cosmeticServices = [
  { emoji: "⬡", title: "Dental Implant Restoration", desc: "Custom crowns, bridges, and implant-supported dentures secured to your dental implants — restoring full chewing function and a natural, permanent-looking smile after tooth loss." },
  { emoji: "◇", title: "Composite Fillings",     desc: "Tooth-colored fillings matched to your teeth. Used for decay, chips, cracks, or closing gaps — completed in a single appointment." },
  { emoji: "◉", title: "Porcelain Crowns",       desc: "Natural-looking crowns that restore strength and appearance to damaged or weakened teeth — including BruxZir® solid zirconia crowns for patients who grind, virtually unbreakable with lifelike translucency." },
  { emoji: "◆", title: "Porcelain Veneers",      desc: "Thin, custom-shaded porcelain shells bonded to the front of your teeth to correct chips, gaps, discoloration, and uneven shape — a conservative route to a brand-new smile." },
  { emoji: "▲", title: "Porcelain Bridges",      desc: "Fixed restorations that fill gaps from missing teeth, anchored to neighboring teeth for a stable, natural-looking result." },
  { emoji: "◈", title: "Empress® Restorations",  desc: "All-ceramic restorations with exceptional esthetics and strength for front and back teeth with lifelike translucency." },
  { emoji: "⊕", title: "Inlays & Onlays",        desc: "Conservative alternatives to full crowns — custom-fabricated to repair moderate decay while preserving natural tooth structure." },
  { emoji: "◎", title: "Dentures & Partials",    desc: "Full and partial dentures custom-fitted to restore your smile, function, and confidence after tooth loss." },
];

export const preventiveServices = [
  { emoji: "✦", title: "Invisalign®",             desc: "Straighten teeth discreetly with clear aligners. No wires, no brackets — gradual, comfortable alignment on your schedule." },
  { emoji: "◉", title: "Philips Zoom! Whitening", desc: "In-office whitening up to 8 shades brighter in a single visit. Safe, fast, and professionally monitored." },
  { emoji: "◈", title: "Comprehensive Exams",     desc: "Full diagnostic x-rays, oral cancer screening (face, neck, lips, tongue, throat, tissues, gums), gum eval, and decay check." },
  { emoji: "⬡", title: "Professional Cleanings",  desc: "Performed by our Registered Dental Hygienists — calculus and tartar removal, plaque removal, and professional polishing." },
  { emoji: "◇", title: "Digital X-Rays",          desc: "Low-radiation digital imaging with instant results. Full-mouth series for new patients; annual or biannual bite-wings detect decay, bone loss, abscesses, and more." },
  { emoji: "▲", title: "Fluoride Treatments",     desc: "Dr. Luma recommends fluoride for all of her patients, not just children. Topical and systemic treatments strengthen enamel and guard against decay — especially for exposed roots or high decay risk." },
  { emoji: "⊕", title: "Periodontal Disease Care",desc: "Diagnosis, treatment, and long-term maintenance for gum disease. We address the mouth-body connection: diabetes, heart disease, and more." },
  { emoji: "◎", title: "Orthodontics",            desc: "Invisalign®, Vivera™ retainers, and malocclusion correction. Straight teeth are healthier teeth for patients of all ages." },
];

export const technology = [
  { emoji: "✧", title: "Laser Treatments",  desc: "Precise, gentle laser dentistry for soft-tissue procedures — less bleeding, less discomfort, and faster healing than traditional methods." },
  { emoji: "◫", title: "Digital X-Rays",    desc: "Instant, high-resolution images with a fraction of the radiation of film x-rays — easy to enlarge and review together chairside." },
  { emoji: "◉", title: "Intraoral Cameras", desc: "A tiny camera shows you exactly what our team sees inside your mouth, on screen, in real time — so you understand every recommendation." },
  { emoji: "◈", title: "iTero™ Lumina 3D Scanner", desc: "Digital impressions in minutes with a small wand instead of goopy trays. The scan builds a 3D model of your teeth and drives your Invisalign® plan." },
];

export const steps = [
  { n: "01", title: "Book Online",  desc: "Fill out our quick form — takes 90 seconds." },
  { n: "02", title: "We Confirm",   desc: "Our team calls within one business day."       },
  { n: "03", title: "Come In",      desc: "Relax. We handle everything from there."       },
];

/* Visible FAQ — keep in sync with the FAQPage JSON-LD in index.html */
export const faqs = [
  { q: "Is Dr. Luma accepting new patients in Virginia Beach?",
    a: "Yes! Atlantic Dental Care welcomes new patients. Call 757-430-2600 or book online. Same-day appointments are often available." },
  { q: "What dental services does Atlantic Dental Care offer?",
    a: "We offer dental implant restoration, Invisalign, Philips Zoom whitening, porcelain veneers, crowns and bridges, composite fillings, dentures, BruxZir crowns, inlays and onlays, cleanings, exams, fluoride treatments, periodontal disease treatment, and more." },
  { q: "Does Dr. Luma recommend fluoride for adults?",
    a: "Yes. Dr. Luma recommends fluoride for all of her patients, not just children. Professional fluoride strengthens enamel and helps prevent decay, especially for patients with exposed roots, dry mouth, or a history of cavities." },
  { q: "What technology does Atlantic Dental Care use?",
    a: "Our Virginia Beach office uses laser treatments, digital x-rays, and intraoral cameras, so you can see exactly what our team sees and understand every recommendation." },
  { q: "Does Dr. Luma accept CareCredit?",
    a: "Yes, Atlantic Dental Care accepts CareCredit financing, making it easy to get the care you need without delay." },
  { q: "What are the office hours?",
    a: "The office is open Monday through Thursday, 8:30 AM to 5:30 PM. The office is closed Friday through Sunday." },
  { q: "Where is Atlantic Dental Care located?",
    a: "We are located at 1244 Perimeter Pkwy, Suite 444, Virginia Beach, VA 23454." },
];
