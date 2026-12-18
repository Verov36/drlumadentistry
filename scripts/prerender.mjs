/**
 * Prerender — runs after `vite build` (see the "build" script in package.json).
 *
 * 1. Builds src/entry-server.tsx for Node with the same Vite config, so image
 *    and document imports resolve to the same /assets/… URLs as the client.
 * 2. Renders the home page into dist/index.html's empty <div id="root">, so
 *    search engines, link previews, and screen readers that don't run
 *    JavaScript see the real page text. src/main.tsx then hydrates it.
 * 3. Writes dist/404.html, which Vercel serves (with a 404 status) for any
 *    address that doesn't exist.
 * 4. Writes one static page per service (src/servicePages.ts) as
 *    dist/<slug>.html, served at /<slug> thanks to "cleanUrls" in vercel.json,
 *    and checks that public/sitemap.xml lists every one of them.
 *
 * The build fails loudly if any step goes wrong, so a deploy never ships an
 * empty page by accident.
 */
import { build } from "vite";
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, ".prerender");

await build({
  root,
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.tsx",
    outDir: ssrDir,
    emptyOutDir: true,
    sourcemap: false,
    minify: false,
  },
});

try {
  const { renderApp, renderNotFound, renderServicePages } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

  // ── Home page ────────────────────────────────────────────────
  const indexPath = path.join(distDir, "index.html");
  const template = await readFile(indexPath, "utf8");
  const placeholder = '<div id="root"></div>';
  if (template.split(placeholder).length !== 2) {
    throw new Error(`Expected exactly one ${placeholder} in dist/index.html`);
  }
  const appHtml = renderApp();
  if (appHtml.length < 10_000) {
    throw new Error(`Prerendered home page looks too small (${appHtml.length} chars)`);
  }
  await writeFile(indexPath, template.replace(placeholder, `<div id="root">${appHtml}</div>`));

  // ── 404 page ─────────────────────────────────────────────────
  // Reuse the built stylesheet(s) and fonts; leave out the app script, SEO
  // tags and structured data, which belong to the home page only.
  const stylesheets = [...template.matchAll(/<link rel="stylesheet"[^>]*href="[^"]*\/assets\/[^"]+\.css"[^>]*>/g)].map(m => m[0]);
  if (stylesheets.length === 0) throw new Error("No built stylesheet found in dist/index.html");
  const fonts = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600;700&display=swap";
  const notFoundHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>Page not found | Atlantic Dental Care | Dr. Evelyn Luma DDS</title>
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#162b50" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${fonts}" />
    ${stylesheets.join("\n    ")}
  </head>
  <body>
    ${renderNotFound()}
  </body>
</html>
`;
  await writeFile(path.join(distDir, "404.html"), notFoundHtml);

  // ── Service pages ────────────────────────────────────────────
  const skipLinkStyle = template.match(/<style>\s*\.figma-bypass-link[\s\S]*?<\/style>/)?.[0] ?? "";
  const sitemap = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
  const pages = renderServicePages();
  for (const page of pages) {
    if (!sitemap.includes(`<loc>https://www.drluma.com/${page.slug}</loc>`)) {
      throw new Error(`public/sitemap.xml is missing https://www.drluma.com/${page.slug}`);
    }
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#162b50" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${fonts}" />
    ${stylesheets.join("\n    ")}
    ${skipLinkStyle}
    ${page.head}
  </head>
  <body>
    ${page.body}
  </body>
</html>
`;
    await writeFile(path.join(distDir, `${page.slug}.html`), html);
  }

  console.log(`prerender: dist/index.html (${(appHtml.length / 1024).toFixed(0)} KB of page markup), dist/404.html, ${pages.length} service pages`);
} finally {
  await rm(ssrDir, { recursive: true, force: true });
}
