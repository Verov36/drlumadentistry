/*
 * SERVICE PAGES — one page per main service, so searches like "dental
 * implants Virginia Beach" and AI answer engines find a page about exactly
 * that. scripts/prerender.mjs turns each entry into dist/<slug>.html, served
 * at https://www.drluma.com/<slug> (vercel.json "cleanUrls").
 *
 * Copy rule: these pages only restate what the practice already says on the
 * home page (src/content.ts). Don't add clinical claims, prices or promises
 * here without Dora / Dr. Luma's sign-off.
 *
 * Adding a page: add an entry below and a <url> for it in public/sitemap.xml
 * (the build fails if the sitemap is missing one).
 */
import { cosmeticServices, preventiveServices, technology, faqs, steps, PHONE } from "./content";
import smileMakeoverImg from "./imports/smile-makeover-before-after.jpg";
import porcelainCrownImg from "./imports/pic-porcelain-crown-before-after.jpg";
import veneerTryInImg from "./imports/veneer-try-in.jpg";
import veneersFinalImg from "./imports/veneers-final.jpg";
import invisalignSmileImg from "./imports/invisalign-smile.jpg";
import philipsZoomImg from "./imports/philips-zoom.jpg";

type Card = { title: string; desc: string };
type Photo = { src: string; alt: string; caption: string };

export type ServicePage = {
  slug: string;
  /** Short name for menus and breadcrumbs */
  name: string;
  /** <title> — keep under ~60 characters */
  title: string;
  /** Meta description — keep under ~155 characters */
  description: string;
  h1: string;
  intro: string[];
  /** schema.org Service.serviceType */
  serviceType: string;
  cards: Card[];
  cardsHeading: string;
  photos?: Photo[];
  photosHeading?: string;
  extraHeading?: string;
  extra?: Card[];
  faqs: { q: string; a: string }[];
  cta: string;
  /** Where the main button goes; defaults to the booking form (/#book). */
  ctaHref?: string;
};

const allServices: Card[] = [...cosmeticServices, ...preventiveServices];
const svc = (...titles: string[]): Card[] =>
  titles.map(t => {
    const found = allServices.find(s => s.title === t);
    if (!found) throw new Error(`servicePages: no service titled "${t}" in src/content.ts`);
    return { title: found.title, desc: found.desc };
  });
const tech = (...titles: string[]): Card[] =>
  titles.map(t => {
    const found = technology.find(s => s.title === t);
    if (!found) throw new Error(`servicePages: no technology titled "${t}" in src/content.ts`);
    return { title: found.title, desc: found.desc };
  });
const faq = (...starts: string[]) =>
  starts.map(start => {
    const found = faqs.find(f => f.q.startsWith(start));
    if (!found) throw new Error(`servicePages: no FAQ starting "${start}" in src/content.ts`);
    return found;
  });

export const servicePages: ServicePage[] = [
  {
    slug: "dental-implant-restoration-virginia-beach",
    name: "Dental Implant Restoration",
    title: "Dental Implant Restoration in Virginia Beach | Dr. Luma DDS",
    description: "Custom crowns, bridges and implant-supported dentures on your dental implants. Dr. Evelyn Luma, DDS — Virginia Beach, VA. Call 757-430-2600.",
    h1: "Dental implant restoration in Virginia Beach",
    intro: [
      "Dr. Evelyn Luma restores dental implants with custom crowns, bridges, and implant-supported dentures — restoring full chewing function and a natural, permanent-looking smile after tooth loss.",
      "Dr. Luma brings 25 years of experience to every patient she sees.",
    ],
    serviceType: "Dental implant restoration",
    cardsHeading: "Restoring missing teeth",
    cards: svc("Dental Implant Restoration", "Porcelain Crowns", "Porcelain Bridges", "Dentures & Partials"),
    faqs: faq("Does Dr. Luma accept CareCredit?", "Is Dr. Luma accepting new patients"),
    cta: "Schedule an implant restoration consultation",
  },
  {
    slug: "invisalign-virginia-beach",
    name: "Invisalign®",
    title: "Invisalign in Virginia Beach | Atlantic Dental Care",
    description: "Invisalign® and Vivera™ provider in Virginia Beach. Clear aligners, no wires, iTero™ 3D scan instead of impression trays. Call 757-430-2600.",
    h1: "Invisalign® clear aligners in Virginia Beach",
    intro: [
      "Clear aligners, no wires. We scan your teeth with the iTero™ Lumina in minutes — no impression trays — and show you a digital preview of how your smile could look before you commit. Vivera™ retainers keep it that way.",
      "Atlantic Dental Care is an Invisalign® Provider and Vivera™ Provider.",
    ],
    serviceType: "Invisalign clear aligner treatment",
    cardsHeading: "Straighter teeth, on your schedule",
    cards: svc("Invisalign®", "Orthodontics"),
    extraHeading: "The technology behind your plan",
    extra: tech("iTero™ Lumina 3D Scanner", "Intraoral Cameras", "Digital X-Rays"),
    photos: [
      { src: invisalignSmileImg, alt: "Patient smiling at a digital preview of her Invisalign treatment", caption: "A digital preview of your new smile" },
    ],
    faqs: faq("Does Dr. Luma accept CareCredit?", "What technology does Atlantic Dental Care use?"),
    cta: "Book an Invisalign consult",
  },
  {
    slug: "teeth-whitening-virginia-beach",
    name: "Zoom! Teeth Whitening",
    title: "Zoom! Teeth Whitening in Virginia Beach | Atlantic Dental Care",
    description: "Philips Zoom! in-office whitening — up to 8 shades brighter in a single visit. Dr. Evelyn Luma, DDS, Virginia Beach. Call 757-430-2600.",
    h1: "Philips Zoom! teeth whitening in Virginia Beach",
    intro: [
      "In-office whitening up to 8 shades brighter in a single visit. Safe, fast, and professionally monitored.",
      "Dr. Luma's office is Zoom! certified.",
    ],
    serviceType: "Teeth whitening",
    cardsHeading: "Brighter smile options",
    cards: svc("Philips Zoom! Whitening", "Porcelain Veneers"),
    photos: [
      { src: philipsZoomImg, alt: "Philips Zoom! whitening", caption: "Philips Zoom! in-office whitening" },
    ],
    faqs: faq("Does Dr. Luma accept CareCredit?", "What are the office hours?"),
    cta: "Book a whitening appointment",
  },
  {
    slug: "porcelain-veneers-crowns-virginia-beach",
    name: "Veneers & Crowns",
    title: "Porcelain Veneers & Crowns in Virginia Beach | Dr. Luma DDS",
    description: "Porcelain veneers, crowns (including BruxZir®), Empress® restorations, inlays and onlays in Virginia Beach. See real patient results. 757-430-2600.",
    h1: "Porcelain veneers and crowns in Virginia Beach",
    intro: [
      "Natural-looking porcelain and ceramic restorations for chips, gaps, discoloration, and damaged or weakened teeth — from a single tooth to a complete cosmetic transformation.",
      "The before-and-after photos on this page are actual Atlantic Dental Care patients.",
    ],
    serviceType: "Cosmetic dentistry",
    cardsHeading: "Cosmetic and restorative options",
    cards: svc("Porcelain Veneers", "Porcelain Crowns", "Empress® Restorations", "Inlays & Onlays", "Composite Fillings"),
    photosHeading: "Actual patient results",
    photos: [
      { src: smileMakeoverImg, alt: "Before and after: discolored, uneven upper front teeth restored with porcelain veneers — actual Atlantic Dental Care patient", caption: "Smile makeover — upper front teeth" },
      { src: porcelainCrownImg, alt: "Porcelain crown before and after — actual Atlantic Dental Care patient", caption: "Porcelain crown" },
      { src: veneerTryInImg, alt: "A porcelain veneer being tried in on an upper front tooth — actual Atlantic Dental Care patient", caption: "Veneer try-in" },
      { src: veneersFinalImg, alt: "Finished porcelain veneers on the upper front teeth, side view — actual Atlantic Dental Care patient", caption: "Finished porcelain veneers" },
    ],
    faqs: faq("Does Dr. Luma accept CareCredit?", "Is Dr. Luma accepting new patients"),
    cta: "Schedule a cosmetic consultation",
  },
  {
    slug: "emergency-dentist-virginia-beach",
    name: "Emergency Dental Care",
    title: "Emergency Dentist in Virginia Beach | Same-Day Care",
    description: `Same-day emergency dental care in Virginia Beach, Monday–Thursday. Call Atlantic Dental Care at ${PHONE}.`,
    h1: "Emergency dental care in Virginia Beach",
    intro: [
      `Same-day emergency care is available. Call us at ${PHONE} and our team will find you a time.`,
      "The office is open Monday through Thursday, 8:30 AM to 5:30 PM.",
    ],
    serviceType: "Emergency dental care",
    cardsHeading: "Care that can't wait",
    cards: [
      { title: "Same-day appointments", desc: "Same-day appointments are often available. Calling is the fastest way to get seen." },
      ...svc("Composite Fillings", "Porcelain Crowns", "Periodontal Disease Care"),
    ],
    faqs: faq("What are the office hours?", "Where is Atlantic Dental Care located?"),
    cta: "Call for a same-day appointment",
    ctaHref: `tel:${PHONE}`,
  },
  {
    slug: "new-patients",
    name: "New Patients",
    title: "New Patients | Virginia Beach Dentist | Atlantic Dental Care",
    description: "New patients welcome at Dr. Evelyn Luma's Virginia Beach dental office. Exams, x-rays, cleanings, CareCredit, se habla español. 757-430-2600.",
    h1: "New patients welcome",
    intro: [
      "Atlantic Dental Care welcomes new patients. Same-day appointments are often available.",
      "Dental health care, not just disease care: every visit includes exams, cancer screenings, and home hygiene guidance. Se habla español.",
    ],
    serviceType: "General dentistry",
    cardsHeading: "Your first visits",
    cards: svc("Comprehensive Exams", "Digital X-Rays", "Professional Cleanings", "Fluoride Treatments", "Periodontal Disease Care"),
    extraHeading: "Your first visit in 3 easy steps",
    extra: steps.map(s => ({ title: `${s.n} · ${s.title}`, desc: s.desc })),
    faqs: faq("Is Dr. Luma accepting new patients", "Does Dr. Luma recommend fluoride for adults?", "Does Dr. Luma accept CareCredit?", "What are the office hours?", "Where is Atlantic Dental Care located?"),
    cta: "Book your first visit",
  },
];

/** Home-page service card title → its page, for "Learn more" links. */
export const servicePageFor: Record<string, string> = {
  "Dental Implant Restoration": "/dental-implant-restoration-virginia-beach",
  "Porcelain Veneers": "/porcelain-veneers-crowns-virginia-beach",
  "Porcelain Crowns": "/porcelain-veneers-crowns-virginia-beach",
  "Invisalign®": "/invisalign-virginia-beach",
  "Orthodontics": "/invisalign-virginia-beach",
  "Philips Zoom! Whitening": "/teeth-whitening-virginia-beach",
  "Comprehensive Exams": "/new-patients",
};
