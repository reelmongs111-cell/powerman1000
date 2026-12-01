export interface SitemapImageEntry {
  loc: string;
  title: string;
}

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  sectionId: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
  breadcrumbLabel: string;
  parentPath?: string;
  images?: SitemapImageEntry[];
  productId?: string;
  categoryId?: string;
  policyModal?: 'privacy' | 'terms';
}

export const SITE_NAME = '정력원';
export const DEFAULT_SOCIAL_IMAGE = '/assets/aistudio/____________68efc3a5.webp';
export const CONTENT_LAST_MODIFIED = '2026-12-01';

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: '정력원 | 중년 남성 건강 가이드',
    description:
      '정력원은 40~60대 중년 남성의 건강한 일상과 자기 관리를 돕는 남성 건강 정보 플랫폼입니다. 정력원 비맥스·비닉스·카마그라 안내와 남성 활력 관리, 건강기능식품 선택 기준 및 생활 습관 정보를 한눈에 확인해 보세요.',
    h1: '중년 남성의 건강한 활력을 위한 믿을 수 있는 선택',
    summary:
      '정력원은 중년 남성의 건강 관리와 활력 있는 일상을 돕기 위한 남성 건강 정보·제품 안내 플랫폼입니다.',
    sectionId: 'top',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '1.0',
    breadcrumbLabel: '홈',
  },
  {
    path: '/about',
    title: '정력원 소개 · 브랜드 핵심 가치 | 정력원',
    description:
      '중년 남성의 건강한 활력과 신중한 자기 관리를 지원하는 정력원의 브랜드 철학과 4가지 핵심 기준(정확한 정보, 신중한 선택, 고객 중심, 지속 가능한 건강 관리)을 안내합니다.',
    h1: '남성 건강을 위한 신뢰 중심 플랫폼, 정력원 소개',
    summary:
      '확인 가능한 제품 정보와 건강 관리 콘텐츠를 바탕으로 40~60대 남성이 신중하고 합리적인 선택을 할 수 있도록 돕습니다.',
    sectionId: 'about',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.8',
    breadcrumbLabel: '정력원 소개',
    parentPath: '/',
  },
  {
    path: '/products',
    title: '제품 안내 · 비맥스·비닉스·카마그라 | 정력원',
    description:
      '정력원 비맥스, 정력원 비닉스, 정력원 카마그라 안내 현황과 제품 선택 전 확인해야 할 품목 분류, 원재료 라벨 확인 및 의료 전문가 상담 기준을 제공합니다.',
    h1: '나를 위한 건강한 선택, 정력원 안내 대상 제품 정보',
    summary:
      '제품별 분류와 허가·신고 사항, 판매 가능 여부를 확인한 뒤 검증된 자료만을 기준으로 정보를 업데이트합니다.',
    sectionId: 'products',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbLabel: '제품 정보',
    parentPath: '/',
  },
  {
    path: '/products/vimax',
    title: '정력원 비맥스 안내 및 확인 기준 | 정력원',
    description:
      '정력원 비맥스의 안내 현황과 품목 분류 확인 상태, 공식 표시 라벨 점검 기준 및 선택 전 유의사항을 차분하게 확인해 보세요.',
    h1: '정력원 비맥스 제품 안내 및 확인 기준',
    summary:
      '정력원 비맥스의 품목 분류 및 국내 유통·판매 자격, 표시 라벨 정보를 확인된 자료 기준으로 안내합니다.',
    sectionId: 'products',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbLabel: '정력원 비맥스',
    parentPath: '/products',
    productId: 'vimax',
    images: [
      {
        loc: '/assets/aistudio/____________68efc3a5.webp',
        title: '정력원 비맥스 제품 안내 이미지',
      },
    ],
  },
  {
    path: '/products/vinix',
    title: '정력원 비닉스 안내 및 확인 기준 | 정력원',
    description:
      '정력원 비닉스의 안내 상태와 품목 허가 정보 확인 기준, 보관·주의사항 확인 방법 및 의료 전문가 상담 안내를 확인하세요.',
    h1: '정력원 비닉스 제품 안내 및 확인 기준',
    summary:
      '정력원 비닉스의 품목 허가 정보 및 온라인 취급 적법성을 확인한 뒤 검증된 안내 자료를 제공합니다.',
    sectionId: 'products',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbLabel: '정력원 비닉스',
    parentPath: '/products',
    productId: 'vinix',
    images: [
      {
        loc: '/assets/aistudio/___________fcc4e5dd.webp',
        title: '정력원 비닉스 제품 안내 이미지',
      },
    ],
  },
  {
    path: '/products/kamagra',
    title: '정력원 카마그라 안내 및 확인 기준 | 정력원',
    description:
      '정력원 카마그라의 안내 상태와 의약품 분류 검토 기준, 관련 법규 확인 절차 및 복용 약물 상담 유의사항을 안내합니다.',
    h1: '정력원 카마그라 제품 안내 및 확인 기준',
    summary:
      '정력원 카마그라의 의약품 해당 여부와 관련 법규상 안내 가능 범위를 확인하여 중립적으로 안내합니다.',
    sectionId: 'products',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '0.8',
    breadcrumbLabel: '정력원 카마그라',
    parentPath: '/products',
    productId: 'kamagra',
    images: [
      {
        loc: '/assets/aistudio/_______________af6f473d.png',
        title: '정력원 카마그라 제품 안내 이미지',
      },
    ],
  },
  {
    path: '/health',
    title: '중년 남성 건강 정보 카테고리 허브 | 정력원',
    description:
      '남성 활력 관리, 중년 남성 건강, 건강기능식품 정보, 부부 관계와 라이프스타일, 남성 건강 칼럼까지 5개 주제의 일상 건강 가이드를 살펴보세요.',
    h1: '중년 남성 건강 정보 카테고리',
    summary:
      '40~60대 중년 남성의 수면, 운동, 식습관과 제품 선택 전 확인해야 할 기본 기준을 주제별로 안내합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'weekly',
    priority: '0.9',
    breadcrumbLabel: '건강 정보',
    parentPath: '/',
  },
  {
    path: '/health/vitality',
    title: '남성 활력 관리 일상 습관 가이드 | 정력원',
    description:
      '규칙적인 유산소·근력 운동, 수면 리듬 관리, 수분 섭취 균형 등 중년 남성의 일상 속 체력과 활력 유지를 돕는 기본 생활 습관 정보를 제공합니다.',
    h1: '남성 활력 관리 — 일상 속 체력과 리듬 점검',
    summary:
      '단기적인 처방보다 규칙적인 신체 활동과 수면의 질, 균형 잡힌 휴식을 통한 일상 활력 관리 기준을 안내합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: '남성 활력 관리',
    parentPath: '/health',
    categoryId: 'vitality',
  },
  {
    path: '/health/middle-aged-health',
    title: '40~60대 중년 남성 건강 관리 기준 | 정력원',
    description:
      '정기 건강검진 지표 확인, 균형 잡힌 식단 구성, 활동량 관리 등 40대~60대 중년 남성이 실천할 수 있는 현실적인 건강 관리 포인트를 소개합니다.',
    h1: '중년 남성 건강 — 40~60대 생활 습관 점검',
    summary:
      '기초대사량과 주요 건강 지표 변화를 정기적으로 살피고 일상에서 꾸준히 관리할 수 있는 기본 원칙을 제공합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: '중년 남성 건강',
    parentPath: '/health',
    categoryId: 'middle-aged-health',
  },
  {
    path: '/health/supplement-info',
    title: '건강기능식품 선택 기준 및 라벨 확인법 | 정력원',
    description:
      '일반식품·건강기능식품·의약품 구분 방법, 원재료와 1일 섭취 기준 확인법, 기존 복용 약물과의 중복 점검 요령을 정리했습니다.',
    h1: '건강기능식품 정보 — 표시 라벨과 선택 기준',
    summary:
      '광고 문구보다 법적 품목 분류와 공식 원재료 표시, 주의사항을 먼저 확인하는 안전한 선택 기준을 안내합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: '건강기능식품 정보',
    parentPath: '/health',
    categoryId: 'supplement-info',
  },
  {
    path: '/health/relationship-lifestyle',
    title: '부부 관계와 중년 라이프스타일 안내 | 정력원',
    description:
      '배우자와의 솔직한 대화, 여가 공유, 피로와 스트레스 분배 등 중년기의 원만한 소통과 균형 잡힌 라이프스타일을 위한 생활 정보를 다룹니다.',
    h1: '부부 관계와 라이프스타일 — 소통과 일상의 균형',
    summary:
      '중년기의 건강한 소통과 여가 루틴을 통해 서로의 생활 리듬을 존중하는 라이프스타일 정보를 제공합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: '부부 관계와 라이프스타일',
    parentPath: '/health',
    categoryId: 'relationship-lifestyle',
  },
  {
    path: '/health/health-column',
    title: '남성 건강 칼럼 및 객관적 정보 읽기 | 정력원',
    description:
      '근거 없는 건강 속설을 거르고 3개월 이상 유지 가능한 생활 루틴을 세우는 데 도움이 되는 중년 남성 건강 칼럼을 안내합니다.',
    h1: '남성 건강 칼럼 — 객관적 시선의 건강 읽을거리',
    summary:
      '과장된 광고에서 벗어나 공신력 있는 보건 기준과 꾸준한 실천 방법을 차분한 시각으로 정리합니다.',
    sectionId: 'categories',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: '남성 건강 칼럼',
    parentPath: '/health',
    categoryId: 'health-column',
  },
  {
    path: '/faq',
    title: '자주 묻는 질문(FAQ) · 이용 유의사항 | 정력원',
    description:
      '정력원 제공 정보 범위, 제품 정보 확인 방법, 구매 전 확인사항, 기저질환 및 복용 약물 관련 의료 전문가 상담 원칙을 FAQ로 안내합니다.',
    h1: '자주 묻는 질문(FAQ) 및 이용 유의사항',
    summary:
      '정력원 플랫폼의 성격, 제품 정보 확인 절차, 의료 진단 대체 불가 원칙에 대한 주요 질문과 답변입니다.',
    sectionId: 'faq',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.7',
    breadcrumbLabel: 'FAQ',
    parentPath: '/',
  },
  {
    path: '/contact',
    title: '고객센터 · 정보 확인 문의 안내 | 정력원',
    description:
      '정력원 제품 정보 업데이트 일정, 콘텐츠 안내 및 사이트 이용과 관련한 고객센터 문의 접수 경로를 안내합니다.',
    h1: '정력원 고객센터 및 정보 확인 문의',
    summary:
      '제품 정보 확인이나 플랫폼 이용에 관한 문의를 접수할 수 있는 안내 페이지입니다.',
    sectionId: 'contact',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'monthly',
    priority: '0.6',
    breadcrumbLabel: '고객센터',
    parentPath: '/',
  },
  {
    path: '/privacy',
    title: '개인정보처리방침 안내 | 정력원',
    description:
      '정력원 플랫폼의 개인정보 보호 원칙과 최소 정보 처리 기준, 공식 개인정보처리방침 게시 안내를 확인하실 수 있습니다.',
    h1: '정력원 개인정보처리방침 안내',
    summary:
      '이용자의 개인정보를 관련 법령 기준에 따라 최소한으로 안전하게 처리하는 정력원의 원칙을 안내합니다.',
    sectionId: 'contact',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbLabel: '개인정보처리방침',
    parentPath: '/',
    policyModal: 'privacy',
  },
  {
    path: '/terms',
    title: '이용약관 및 면책 고지 안내 | 정력원',
    description:
      '정력원 남성 건강 정보·제품 안내 플랫폼의 이용약관 기준과 의료 진단·치료 대체 불가 면책 고지를 확인하세요.',
    h1: '정력원 이용약관 및 면책 고지',
    summary:
      '정력원 플랫폼 이용 기준, 콘텐츠 안내 범위 및 전문 의료 상담 대체 불가 고지를 안내합니다.',
    sectionId: 'contact',
    lastmod: CONTENT_LAST_MODIFIED,
    changefreq: 'yearly',
    priority: '0.4',
    breadcrumbLabel: '이용약관',
    parentPath: '/',
    policyModal: 'terms',
  },
];

export const NOT_FOUND_META: SeoRouteMeta = {
  path: '/404',
  title: '페이지를 찾을 수 없습니다 | 정력원',
  description:
    '요청하신 페이지를 찾을 수 없습니다. 정력원 메인 페이지로 이동해 중년 남성 건강 정보와 제품 안내를 확인해 주세요.',
  h1: '요청하신 페이지를 찾을 수 없습니다',
  summary:
    '주소가 변경되었거나 존재하지 않는 페이지입니다. 아래 링크를 통해 정력원 홈으로 이동해 주세요.',
  sectionId: 'top',
  lastmod: CONTENT_LAST_MODIFIED,
  changefreq: 'yearly',
  priority: '0.0',
  breadcrumbLabel: '404',
};

export function normalizePathname(rawPathname: string): string {
  const withoutQuery = rawPathname.split('?')[0].split('#')[0];
  if (!withoutQuery || withoutQuery === '/') {
    return '/';
  }
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed || '/';
}

export function findSeoRoute(pathname: string): SeoRouteMeta | null {
  const normalized = normalizePathname(pathname);
  return SEO_ROUTES.find((route) => route.path === normalized) ?? null;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildAbsoluteUrl(baseUrl: string, pathname: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = normalizePathname(pathname);
  return cleanPath === '/' ? `${cleanBase}/` : `${cleanBase}${cleanPath}`;
}

export function generateSitemapXml(baseUrl: string): string {
  const urlNodes = SEO_ROUTES.map((route) => {
    const loc = escapeXml(buildAbsoluteUrl(baseUrl, route.path));
    const imageNodes = (route.images ?? [])
      .map((img) => {
        const imgLoc = escapeXml(buildAbsoluteUrl(baseUrl, img.loc));
        const imgTitle = escapeXml(img.title);
        return [
          '    <image:image>',
          `      <image:loc>${imgLoc}</image:loc>`,
          `      <image:title>${imgTitle}</image:title>`,
          '    </image:image>',
        ].join('\n');
      })
      .join('\n');

    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${route.lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      imageNodes,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(baseUrl: string): string {
  const sitemapUrl = buildAbsoluteUrl(baseUrl, '/sitemap.xml');
  return [
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Yeti',
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');
}

export function generateRssXml(baseUrl: string): string {
  const homeUrl = escapeXml(buildAbsoluteUrl(baseUrl, '/'));
  const rssUrl = escapeXml(buildAbsoluteUrl(baseUrl, '/rss.xml'));
  const pubDate = 'Tue, 01 Dec 2026 00:00:00 +0900';

  const feedRoutes = SEO_ROUTES.filter(
    (route) => route.path !== '/privacy' && route.path !== '/terms'
  );

  const items = feedRoutes
    .map((route) => {
      const link = escapeXml(buildAbsoluteUrl(baseUrl, route.path));
      return [
        '    <item>',
        `      <title>${escapeXml(route.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <description>${escapeXml(route.description)}</description>`,
        `      <pubDate>${pubDate}</pubDate>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(SITE_NAME)} — 중년 남성 건강 정보 · 제품 안내</title>`,
    `    <link>${homeUrl}</link>`,
    `    <description>${escapeXml(SEO_ROUTES[0].description)}</description>`,
    '    <language>ko-KR</language>',
    `    <lastBuildDate>${pubDate}</lastBuildDate>`,
    `    <atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

export function buildStructuredDataJsonLd(baseUrl: string, route: SeoRouteMeta): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const pageUrl = buildAbsoluteUrl(baseUrl, route.path);

  const navItems = [
    { name: '정력원 소개', path: '/about' },
    { name: '제품 정보', path: '/products' },
    { name: '건강 정보', path: '/health' },
    { name: 'FAQ', path: '/faq' },
    { name: '고객센터', path: '/contact' },
  ];

  const breadcrumbList: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '홈',
      item: `${cleanBase}/`,
    },
  ];

  if (route.parentPath && route.parentPath !== '/') {
    const parentRoute = findSeoRoute(route.parentPath);
    if (parentRoute) {
      breadcrumbList.push({
        '@type': 'ListItem',
        position: 2,
        name: parentRoute.breadcrumbLabel,
        item: buildAbsoluteUrl(baseUrl, parentRoute.path),
      });
    }
  }

  if (route.path !== '/') {
    breadcrumbList.push({
      '@type': 'ListItem',
      position: breadcrumbList.length + 1,
      name: route.breadcrumbLabel,
      item: pageUrl,
    });
  }

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'WebSite',
      '@id': `${cleanBase}/#website`,
      name: SITE_NAME,
      url: `${cleanBase}/`,
      inLanguage: 'ko-KR',
      description: SEO_ROUTES[0].description,
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: route.title,
      description: route.description,
      inLanguage: 'ko-KR',
      isPartOf: { '@id': `${cleanBase}/#website` },
    },
    {
      '@type': 'ItemList',
      '@id': `${cleanBase}/#site-navigation`,
      name: '정력원 주요 메뉴',
      itemListElement: navItems.map((nav, idx) => ({
        '@type': 'SiteNavigationElement',
        position: idx + 1,
        name: nav.name,
        url: buildAbsoluteUrl(baseUrl, nav.path),
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbList,
    },
  ];

  if (route.path === '/' || route.path === '/faq') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '정력원은 어떤 정보를 제공하나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '정력원은 40~60대 중년 남성의 건강한 일상과 자기 관리를 돕기 위한 정보·제품 안내 플랫폼입니다. 이 페이지는 의료 진단이나 치료를 대신하지 않으며, 증상·질환과 관련된 판단은 의료 전문가와 상담하시기 바랍니다.',
          },
        },
        {
          '@type': 'Question',
          name: '제품 정보는 어디에서 확인할 수 있나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '제품 정보 페이지에서 안내 대상 품목 목록과 확인 상태를 살펴보실 수 있으며, 품목 분류와 공식 자료 검토가 완료되는 대로 검증된 상세 정보를 순차적으로 업데이트합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '제품 구매 전 어떤 점을 확인해야 하나요?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '해당 제품이 건강기능식품인지, 일반식품인지, 혹은 의약품인지 법적 분류를 먼저 확인하고 원재료·주의사항·본인의 건강 상태 및 복용 약물과의 관계를 점검해야 합니다.',
          },
        },
      ],
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export function buildCrawlerSnapshotHtml(baseUrl: string, route: SeoRouteMeta): string {
  const navLinksHtml = [
    { label: '홈', path: '/' },
    { label: '정력원 소개', path: '/about' },
    { label: '제품 정보', path: '/products' },
    { label: '정력원 비맥스', path: '/products/vimax' },
    { label: '정력원 비닉스', path: '/products/vinix' },
    { label: '정력원 카마그라', path: '/products/kamagra' },
    { label: '건강 정보', path: '/health' },
    { label: 'FAQ', path: '/faq' },
    { label: '고객센터', path: '/contact' },
    { label: '개인정보처리방침', path: '/privacy' },
    { label: '이용약관', path: '/terms' },
  ]
    .map(
      (item) =>
        `<a href="${escapeHtmlAttr(buildAbsoluteUrl(baseUrl, item.path))}">${escapeXml(item.label)}</a>`
    )
    .join(' · ');

  const productImages = [
    {
      name: '정력원 비맥스',
      src: '/assets/aistudio/____________68efc3a5.webp',
      alt: '정력원 비맥스 제품 안내 이미지',
    },
    {
      name: '정력원 비닉스',
      src: '/assets/aistudio/___________fcc4e5dd.webp',
      alt: '정력원 비닉스 제품 안내 이미지',
    },
    {
      name: '정력원 카마그라',
      src: '/assets/aistudio/_______________af6f473d.png',
      alt: '정력원 카마그라 제품 안내 이미지',
    },
  ];

  const imagesHtml = productImages
    .map(
      (img) =>
        `<figure><img src="${escapeHtmlAttr(img.src)}" alt="${escapeHtmlAttr(img.alt)}" width="600" height="400" /><figcaption>${escapeXml(img.name)}</figcaption></figure>`
    )
    .join('');

  return [
    '<div style="max-width:960px;margin:0 auto;padding:24px;font-family:sans-serif;color:#18202A;">',
    `  <header><nav aria-label="주요 메뉴">${navLinksHtml}</nav></header>`,
    '  <main>',
    `    <h1>${escapeXml(route.h1)}</h1>`,
    `    <p>${escapeXml(route.summary)}</p>`,
    `    <p>${escapeXml(route.description)}</p>`,
    `    <section aria-label="제품 안내 이미지">${imagesHtml}</section>`,
    '    <p>본 페이지의 정보는 일반적인 건강 정보 제공을 목적으로 하며, 의료 진단이나 치료를 대신하지 않습니다.</p>',
    '  </main>',
    '</div>',
  ].join('\n');
}
