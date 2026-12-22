import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.josegellida.com';
const ARTICLES_DIR = path.resolve('src/content/articles');
const PUBLIC_DIR = path.resolve('public');

const STATIC_ROUTES = [
  { path: '/', lastmod: '2026-12-22', changefreq: 'weekly', priority: '1.0' },
  { path: '/projects', lastmod: '2026-12-22', changefreq: 'weekly', priority: '0.9' },
  { path: '/projects/portafolio-web', lastmod: '2026-05-14', changefreq: 'monthly', priority: '0.8' },
  { path: '/projects/ocularia', lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects/via3d', lastmod: '2026-12-10', changefreq: 'monthly', priority: '0.9' },
  { path: '/data-stories/countries-analysis', lastmod: '2026-11-10', changefreq: 'monthly', priority: '0.8' },
  { path: '/data-stories/computational-statistics', lastmod: '2026-11-12', changefreq: 'monthly', priority: '0.8' },
  { path: '/articles', lastmod: new Date().toISOString().slice(0, 10), changefreq: 'daily', priority: '0.9' },
  { path: '/about', lastmod: '2026-11-10', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact', lastmod: '2026-05-14', changefreq: 'monthly', priority: '0.7' },
];

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return data;
}

const today = new Date().toISOString().slice(0, 10);
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'))
  : [];

const articles = files
  .map((file) => {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const data = parseFrontmatter(raw);
    const image = data.image || '/portadaweb.png';
    const imagePath = path.join(PUBLIC_DIR, image.replace(/^\/+/, ''));
    if (!fs.existsSync(imagePath)) {
      console.warn(`⚠️  Missing image for ${file}: ${imagePath}`);
    }
    return {
      slug: data.slug || file.replace(/\.md$/, ''),
      title: data.title || file.replace(/\.md$/, ''),
      date: data.date || today,
      summary: data.summary || '',
      image,
    };
  })
  .filter((a) => a.date <= today)
  .sort((a, b) => b.date.localeCompare(a.date));

const sitemapEntries = [
  ...STATIC_ROUTES,
  ...articles.map((a) => ({
    path: `/articles/${a.slug}`,
    lastmod: a.date,
    changefreq: 'monthly',
    priority: '0.8',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>José Gellida — Artículos Técnicos y Divulgación</title>
    <link>${SITE_URL}/articles</link>
    <description>Artículos sobre arquitectura de software, ciencia de datos aplicada, visualización 3D y docencia técnica.</description>
    <language>es</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${articles
  .map(
    (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${SITE_URL}/articles/${a.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/articles/${a.slug}</guid>
      <pubDate>${new Date(`${a.date}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeXml(a.summary)}</description>
      <enclosure url="${SITE_URL}${a.image}" type="image/png" />
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'rss.xml'), rssXml, 'utf8');
console.log(`Generated sitemap.xml (${sitemapEntries.length} URLs) and rss.xml (${articles.length} articles).`);
