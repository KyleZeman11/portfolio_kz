// Lists every page for search engines. Built at deploy time; nothing to edit by hand.
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export async function GET() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const paths = ['/', ...projects.map((p) => `/projects/${p.id}/`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site.url).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
