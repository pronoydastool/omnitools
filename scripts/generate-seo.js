import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(dirname(__filename));

// Import data files manually for the script since it runs in Node
// We will just read the TS files and extract IDs for simplicity using basic regex
const items = [];

function extractIds(filePath, prefix) {
  try {
    const fullPath = path.join(__dirname, filePath);
    const content = fs.readFileSync(fullPath, 'utf-8');
    const idRegex = /id:\s*['"]([^'"]+)['"]/g;
    let match;
    while ((match = idRegex.exec(content)) !== null) {
      items.push(`${prefix}/${match[1]}`);
    }
  } catch (error) {
    console.error(`Status error reading ${filePath}`, error);
  }
}

async function run() {
  extractIds('src/data/tools.ts', 'tools');
  extractIds('src/data/converters.ts', 'converters');
  extractIds('src/data/finance.ts', 'finance');

  const domain = 'https://celebps.com';
  
  const staticRoutes = [
    '',
    'tools',
    'converters',
    'finance',
    'settings'
  ];

  const allRoutes = [...staticRoutes, ...items];

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url>
    <loc>${domain}${route ? '/' + route : ''}</loc>
    <changefreq>${route === '' ? 'daily' : 'weekly'}</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), sitemapContent);
  console.log('sitemap.xml generated successfully!');
  
  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${domain}/sitemap.xml
`;
  fs.writeFileSync(path.join(__dirname, 'public', 'robots.txt'), robotsContent);
  console.log('robots.txt generated successfully!');
}

run();
