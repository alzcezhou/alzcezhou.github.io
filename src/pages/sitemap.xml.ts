import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

// Case studies that still build but are not linked from the home page
const UNLISTED = ["eifu-marketing-site"];

/** Lists every page in src/pages plus the case studies. Entries with `noindex: true` are left out. */
export const GET: APIRoute = async ({ site }) => {
  const pages = Object.keys(import.meta.glob("./*.astro"))
    .map((file) => file.slice(2, -".astro".length))
    .filter((name) => name !== "404")
    .map((name) => (name === "index" ? "/" : `/${name}/`));

  const work = (await getCollection("work"))
    .filter(({ id, data }) => !UNLISTED.includes(id) && !("noindex" in data && data.noindex))
    .map(({ id }) => `/work/${id}/`);

  const urls = [...pages, ...work].sort().map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
