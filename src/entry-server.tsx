/*
 * Build-time rendering entry. scripts/prerender.mjs loads this after the
 * normal client build and writes the returned HTML into dist/index.html and
 * dist/404.html, so visitors, search engines, and link previews that don't
 * run JavaScript still get the full page text. The browser then hydrates the
 * same markup (see src/main.tsx). Not part of the client bundle.
 */
import { StrictMode } from "react";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import NotFound from "./NotFound";
import ServicePage, { servicePageHead } from "./ServicePage";
import { servicePages } from "./servicePages";

/** The home page, rendered so the client can hydrate it. */
export function renderApp(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

/** The 404 page: plain HTML, no client JavaScript needed. */
export function renderNotFound(): string {
  return renderToStaticMarkup(<NotFound />);
}

/** Every service page: its URL slug, <head> tags and static body markup. */
export function renderServicePages(): { slug: string; head: string; body: string }[] {
  return servicePages.map(page => ({
    slug: page.slug,
    head: servicePageHead(page),
    body: renderToStaticMarkup(<ServicePage page={page} />),
  }));
}
