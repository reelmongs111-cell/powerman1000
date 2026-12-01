import {
  DEFAULT_SOCIAL_IMAGE,
  NOT_FOUND_META,
  type SeoRouteMeta,
  buildAbsoluteUrl,
  buildStructuredDataJsonLd,
  findSeoRoute,
} from './seoRegistry';

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${selectorAttr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(selectorAttr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string): void {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
}

function upsertJsonLd(jsonText: string | null): void {
  const existing = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]'
  );
  if (!jsonText) {
    if (existing) {
      existing.remove();
    }
    return;
  }
  if (existing) {
    existing.textContent = jsonText;
    return;
  }
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = jsonText;
  document.head.appendChild(script);
}

export function syncClientSeoMetadata(pathname: string): {
  route: SeoRouteMeta;
  isNotFound: boolean;
} {
  const matched = findSeoRoute(pathname);
  const isNotFound = matched === null;
  const route = matched ?? NOT_FOUND_META;
  const origin = window.location.origin;
  const canonicalUrl = buildAbsoluteUrl(origin, route.path);
  const imagePath =
    route.images && route.images.length > 0 ? route.images[0].loc : DEFAULT_SOCIAL_IMAGE;
  const ogImageUrl = buildAbsoluteUrl(origin, imagePath);

  document.title = route.title;
  upsertMetaTag('name', 'description', route.description);
  upsertMetaTag(
    'name',
    'robots',
    isNotFound
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1'
  );
  if (isNotFound) {
    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (existingCanonical) {
      existingCanonical.remove();
    }
  } else {
    upsertLinkTag('canonical', canonicalUrl);
  }

  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:title', route.title);
  upsertMetaTag('property', 'og:description', route.description);
  upsertMetaTag('property', 'og:image', ogImageUrl);

  upsertMetaTag('name', 'twitter:title', route.title);
  upsertMetaTag('name', 'twitter:description', route.description);
  upsertMetaTag('name', 'twitter:image', ogImageUrl);

  upsertJsonLd(isNotFound ? null : buildStructuredDataJsonLd(origin, route));

  return { route, isNotFound };
}
