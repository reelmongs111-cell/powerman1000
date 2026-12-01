/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { BrandAndValuesSection } from './components/BrandAndValuesSection';
import { HealthCategoriesSection } from './components/HealthCategoriesSection';
import { PromiseAndLifestyleSection } from './components/PromiseAndLifestyleSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { syncClientSeoMetadata } from './seo/clientSeo';
import { normalizePathname } from './seo/seoRegistry';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const [seoState, setSeoState] = useState(() =>
    syncClientSeoMetadata(window.location.pathname)
  );

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navigateTo = useCallback(
    (path: string, sectionId?: string, shouldScroll = true) => {
      const normalized = normalizePathname(path);
      if (normalized !== normalizePathname(window.location.pathname)) {
        window.history.pushState({}, '', normalized);
      }
      setCurrentPath(normalized);
      const nextSeo = syncClientSeoMetadata(normalized);
      setSeoState(nextSeo);

      if (shouldScroll) {
        const targetSection = sectionId ?? nextSeo.route.sectionId;
        requestAnimationFrame(() => scrollToSection(targetSection));
      }
    },
    [scrollToSection]
  );

  useEffect(() => {
    const synced = syncClientSeoMetadata(currentPath);
    setSeoState(synced);

    if (currentPath !== '/' && !synced.isNotFound && synced.route.sectionId !== 'top') {
      requestAnimationFrame(() => scrollToSection(synced.route.sectionId));
    }

    const handlePopState = () => {
      const nextPath = normalizePathname(window.location.pathname);
      setCurrentPath(nextPath);
      const nextSeo = syncClientSeoMetadata(nextPath);
      setSeoState(nextSeo);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentPath, scrollToSection]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F0] text-[#18202A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#132033] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F5F0]"
      >
        본문 바로가기
      </a>

      <Header onNavigate={navigateTo} />

      <main id="main-content">
        {seoState.isNotFound ? (
          <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
            <p className="text-sm font-medium text-[#8C6D32]">404 NOT FOUND</p>
            <h1 className="mt-3 font-serif text-3xl font-bold text-[#132033]">
              요청하신 페이지를 찾을 수 없습니다
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5462]">
              주소가 변경되었거나 존재하지 않는 경로입니다. 정력원 메인 페이지로 이동해 중년 남성 건강 정보와 제품 안내를 확인해 주세요.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/', 'top');
                }}
                className="inline-flex min-h-[48px] items-center justify-center bg-[#132033] px-7 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1D2E47]"
              >
                정력원 홈으로 이동
              </a>
            </div>
          </section>
        ) : (
          <>
            <HeroSection />
            <ProductsSection
              routeProductId={seoState.route.productId}
              onNavigate={navigateTo}
            />
            <BrandAndValuesSection />
            <HealthCategoriesSection
              routeCategoryId={seoState.route.categoryId}
              onNavigate={navigateTo}
            />
            <PromiseAndLifestyleSection />
            <FaqAndContactSection
              routePolicyModal={seoState.route.policyModal ?? null}
              onNavigate={navigateTo}
            />
          </>
        )}
      </main>
    </div>
  );
}
