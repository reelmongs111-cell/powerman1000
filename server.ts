import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  DEFAULT_SOCIAL_IMAGE,
  NOT_FOUND_META,
  SITE_NAME,
  buildAbsoluteUrl,
  buildCrawlerSnapshotHtml,
  buildStructuredDataJsonLd,
  escapeHtmlAttr,
  escapeXml,
  findSeoRoute,
  generateRobotsTxt,
  generateRssXml,
  generateSitemapXml,
} from './src/seo/seoRegistry.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

const VALID_HOSTNAME_RE = /^[a-z0-9.-]+(:\d{1,5})?$/i;

function parseConfiguredOrigin(rawValue: string | undefined): string | null {
  if (!rawValue) {
    return null;
  }
  const trimmed = rawValue.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') {
    return null;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function sanitizeHostHeader(rawHost: string | string[] | undefined): string | null {
  if (!rawHost) {
    return null;
  }
  const candidate = (Array.isArray(rawHost) ? rawHost[0] : rawHost)
    .split(',')[0]
    .trim();
  if (!candidate || candidate.length > 253) {
    return null;
  }
  if (!VALID_HOSTNAME_RE.test(candidate)) {
    return null;
  }
  return candidate;
}

function sanitizeProtoHeader(rawProto: string | string[] | undefined): 'http' | 'https' | null {
  if (!rawProto) {
    return null;
  }
  const candidate = (Array.isArray(rawProto) ? rawProto[0] : rawProto)
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (candidate === 'https' || candidate === 'http') {
    return candidate;
  }
  return null;
}

function resolveBaseUrl(req: express.Request): string {
  const envOrigin =
    parseConfiguredOrigin(process.env.SITE_URL) ||
    parseConfiguredOrigin(process.env.PUBLIC_SITE_URL) ||
    parseConfiguredOrigin(process.env.APP_URL);

  if (envOrigin) {
    return envOrigin;
  }

  const forwardedHost = sanitizeHostHeader(req.headers['x-forwarded-host']);
  const directHost = sanitizeHostHeader(req.headers.host);
  const host = forwardedHost || directHost || `localhost:${PORT}`;

  const forwardedProto = sanitizeProtoHeader(req.headers['x-forwarded-proto']);
  const proto = forwardedProto || (req.secure ? 'https' : 'http');

  return `${proto}://${host}`;
}

function buildHeadSeoBlock(baseUrl: string, pathname: string, isNotFound: boolean): string {
  const route = isNotFound ? NOT_FOUND_META : (findSeoRoute(pathname) ?? NOT_FOUND_META);
  const canonicalUrl = buildAbsoluteUrl(baseUrl, route.path);
  const imageRel = route.images && route.images.length > 0 ? route.images[0].loc : DEFAULT_SOCIAL_IMAGE;
  const ogImageUrl = buildAbsoluteUrl(baseUrl, imageRel);
  const robotsValue = isNotFound
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1';

  const naverToken = process.env.NAVER_SITE_VERIFICATION?.trim();
  const googleToken = process.env.GOOGLE_SITE_VERIFICATION?.trim();

  const verificationTags: string[] = [];
  if (naverToken) {
    verificationTags.push(
      `    <meta name="naver-site-verification" content="${escapeHtmlAttr(naverToken)}" />`
    );
  }
  if (googleToken) {
    verificationTags.push(
      `    <meta name="google-site-verification" content="${escapeHtmlAttr(googleToken)}" />`
    );
  }

  const jsonLd = isNotFound ? '' : buildStructuredDataJsonLd(baseUrl, route);

  const lines = [
    `    <title>${escapeXml(route.title)}</title>`,
    `    <meta name="description" content="${escapeHtmlAttr(route.description)}" />`,
    '    <meta name="keywords" content="정력원, 남성 건강, 중년 남성 건강, 남성 활력 관리, 건강기능식품 정보, 정력원 비맥스, 정력원 비닉스, 정력원 카마그라, 중년 건강 습관" />',
    `    <meta name="robots" content="${robotsValue}" />`,
    ...verificationTags,
    ...(isNotFound ? [] : [`    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`]),
    '    <meta property="og:locale" content="ko_KR" />',
    '    <meta property="og:type" content="website" />',
    `    <meta property="og:site_name" content="${escapeHtmlAttr(SITE_NAME)}" />`,
    `    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`,
    `    <meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`,
    `    <meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
    '    <meta name="twitter:card" content="summary_large_image" />',
    `    <meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
  ];

  if (jsonLd) {
    lines.push(`    <script type="application/ld+json">${jsonLd}</script>`);
  }

  return lines.join('\n');
}

function injectSeoIntoHtml(
  templateHtml: string,
  baseUrl: string,
  pathname: string,
  isNotFound: boolean
): string {
  const route = isNotFound ? NOT_FOUND_META : (findSeoRoute(pathname) ?? NOT_FOUND_META);
  const seoHeadBlock = buildHeadSeoBlock(baseUrl, pathname, isNotFound);
  const snapshotHtml = buildCrawlerSnapshotHtml(baseUrl, route);

  const withHead = templateHtml.replace(
    /<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/,
    `<!-- SEO_META_START -->\n${seoHeadBlock}\n    <!-- SEO_META_END -->`
  );

  return withHead.replace(
    /<!-- SSR_SNAPSHOT_START -->[\s\S]*?<!-- SSR_SNAPSHOT_END -->/,
    `<!-- SSR_SNAPSHOT_START -->${snapshotHtml}<!-- SSR_SNAPSHOT_END -->`
  );
}

async function startServer() {
  const app = express();

  // 리버스 프록시(Cloud Run, Nginx 등) 1홉 신뢰 설정
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Sitemap XML (/sitemap.xml 및 /sitemap.xml/)
  app.get(['/sitemap.xml', '/sitemap.xml/'], (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const xml = generateSitemapXml(baseUrl);
    res.status(200);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(xml);
  });

  // RSS 2.0 피드 (/rss.xml 및 /rss.xml/) - 네이버 서치어드바이저 호환
  app.get(['/rss.xml', '/rss.xml/'], (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const rss = generateRssXml(baseUrl);
    res.status(200);
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(rss);
  });

  // Robots.txt (Googlebot, 네이버 Yeti 허용 및 대표 도메인 Sitemap 반영)
  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const robots = generateRobotsTxt(baseUrl);
    res.status(200);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.send(robots);
  });

  let vite: {
    middlewares: express.RequestHandler;
    transformIndexHtml: (url: string, html: string) => Promise<string>;
  } | null = null;

  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );
  }

  // HTML 페이지 라우팅 및 404 처리
  app.use(async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }

    // 확장자가 있는 정적 리소스 요청이 여기까지 내려왔다면 404 반환
    if (path.extname(req.path) && !req.path.endsWith('.html')) {
      res.status(404).type('text/plain; charset=utf-8').send('Not Found');
      return;
    }

    try {
      const baseUrl = resolveBaseUrl(req);
      const matchedRoute = findSeoRoute(req.path);
      const isNotFound = matchedRoute === null;

      let templateHtml: string;
      if (!isProd && vite) {
        const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        templateHtml = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
      } else {
        templateHtml = fs.readFileSync(path.resolve(__dirname, 'dist', 'index.html'), 'utf-8');
      }

      const finalHtml = injectSeoIntoHtml(templateHtml, baseUrl, req.path, isNotFound);
      res.status(isNotFound ? 404 : 200);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.send(finalHtml);
    } catch (error) {
      next(error);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
