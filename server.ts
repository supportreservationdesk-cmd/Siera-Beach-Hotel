import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CANONICAL_PATHS = [
  '/',
  '/about',
  '/rooms',
  '/rooms/non-ac-room',
  '/rooms/ac-deluxe-room',
  '/rooms/ac-double-room',
  '/rooms/ac-family-room',
  '/rooms/ac-suites-room',
  '/rooms/ac-suites-loft-room',
  '/gallery',
  '/amenities',
  '/attractions',
  '/activities',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL;
  if (envUrl && envUrl !== 'MY_APP_URL') {
    return envUrl.replace(/^http:/, 'https:').replace(/\/$/, '');
  }
  const host = req.get('host');
  if (host) {
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');
    const proto = isLocal ? req.protocol : 'https';
    return `${proto}://${host}`.replace(/\/$/, '');
  }
  return 'https://[DOMAIN_WILL_BE_PROVIDED_LATER]';
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  // Valid XML Sitemap endpoint
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const urls = CANONICAL_PATHS.map((p) => {
      const priority = p === '/' ? '1.0' : p.startsWith('/rooms') ? '0.9' : '0.8';
      return `  <url>\n    <loc>${baseUrl}${p}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.status(200).send(xml);
  });

  // Robots.txt endpoint
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const txt = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.status(200).send(txt);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`SIERA BEACH HOTEL server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
