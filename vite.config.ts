import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';
import {
  DEFAULT_SOCIAL_IMAGE,
  SEO_ROUTES,
  buildAbsoluteUrl,
  buildCrawlerSnapshotHtml,
  buildStructuredDataJsonLd,
  escapeHtmlAttr,
  escapeXml,
  generateRobotsTxt,
  generateRssXml,
  generateSitemapXml,
} from './src/seo/seoRegistry.ts';

function resolveStaticBuildBaseUrl(): string {
  const candidates = [process.env.SITE_URL, process.env.PUBLIC_SITE_URL, process.env.APP_URL];
  for (const candidate of candidates) {
    if (!candidate) {
      continue;
    }
    const trimmed = candidate.trim();
    if (!trimmed || trimmed === 'MY_APP_URL') {
      continue;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      // Ignore invalid URL and continue fallback
    }
  }
  return 'https://jungryukwon.kr';
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
      // Generates static SEO files (sitemap.xml, robots.txt, rss.xml) and enriches
      // dist/index.html with canonical/JSON-LD/SSR snapshot for static hosting compatibility.
      {
        name: 'generate-seo-static-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const baseUrl = resolveStaticBuildBaseUrl();
          const publicDir = path.resolve(__dirname, 'public');
          const distDir = path.resolve(__dirname, 'dist');

          const sitemapXml = generateSitemapXml(baseUrl);
          const robotsTxt = generateRobotsTxt(baseUrl);
          const rssXml = generateRssXml(baseUrl);

          for (const targetDir of [publicDir, distDir]) {
            if (fs.existsSync(targetDir)) {
              fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemapXml, 'utf-8');
              fs.writeFileSync(path.join(targetDir, 'robots.txt'), robotsTxt, 'utf-8');
              fs.writeFileSync(path.join(targetDir, 'rss.xml'), rssXml, 'utf-8');
            }
          }

          // dist/sitemap.xml/ directory fallback is not needed if server.ts serves /sitemap.xml/,
          // while dist/index.html gets absolute canonical, JSON-LD, and snapshot for static previews.
          const distIndexPath = path.join(distDir, 'index.html');
          if (fs.existsSync(distIndexPath)) {
            const homeRoute = SEO_ROUTES[0];
            const canonicalUrl = buildAbsoluteUrl(baseUrl, homeRoute.path);
            const ogImageUrl = buildAbsoluteUrl(baseUrl, DEFAULT_SOCIAL_IMAGE);
            const jsonLd = buildStructuredDataJsonLd(baseUrl, homeRoute);
            const snapshot = buildCrawlerSnapshotHtml(baseUrl, homeRoute);

            const seoHeadBlock = [
              `    <title>${escapeXml(homeRoute.title)}</title>`,
              `    <meta name="description" content="${escapeHtmlAttr(homeRoute.description)}" />`,
              '    <meta name="keywords" content="정력원, 남성 건강, 중년 남성 건강, 남성 활력 관리, 건강기능식품 정보, 정력원 비맥스, 정력원 비닉스, 정력원 카마그라, 중년 건강 습관" />',
              '    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
              `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
              '    <meta property="og:locale" content="ko_KR" />',
              '    <meta property="og:type" content="website" />',
              '    <meta property="og:site_name" content="정력원" />',
              `    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
              `    <meta property="og:title" content="${escapeHtmlAttr(homeRoute.title)}" />`,
              `    <meta property="og:description" content="${escapeHtmlAttr(homeRoute.description)}" />`,
              `    <meta property="og:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
              '    <meta name="twitter:card" content="summary_large_image" />',
              `    <meta name="twitter:title" content="${escapeHtmlAttr(homeRoute.title)}" />`,
              `    <meta name="twitter:description" content="${escapeHtmlAttr(homeRoute.description)}" />`,
              `    <meta name="twitter:image" content="${escapeHtmlAttr(ogImageUrl)}" />`,
              `    <script type="application/ld+json">${jsonLd}</script>`,
            ].join('\n');

            let html = fs.readFileSync(distIndexPath, 'utf-8');
            html = html.replace(
              /<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/,
              `<!-- SEO_META_START -->\n${seoHeadBlock}\n    <!-- SEO_META_END -->`
            );
            html = html.replace(
              /<!-- SSR_SNAPSHOT_START -->[\s\S]*?<!-- SSR_SNAPSHOT_END -->/,
              `<!-- SSR_SNAPSHOT_START -->${snapshot}<!-- SSR_SNAPSHOT_END -->`
            );
            fs.writeFileSync(distIndexPath, html, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
