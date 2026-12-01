import { useState, useEffect } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import { EXTERNAL_SHOP_URL, NAV_LINKS, TOP_PROMO_BANNERS } from '../data/siteConfig';

interface HeaderProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const verifiedBanners = TOP_PROMO_BANNERS.filter((banner) => banner.verified);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, sectionId);
  };

  return (
    <>
      {/* 상단 공지/안내 영역: 운영 조건이 확인된 배너만 노출하며, 미확인 시 안전한 일반 플랫폼 안내로 대체 */}
      {verifiedBanners.length > 0 ? (
        <section
          aria-label="주요 안내 배너"
          className="border-b border-[#132033]/10 bg-[#FCFBF8]"
        >
          <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {verifiedBanners.map((banner) => (
                <div
                  key={banner.id}
                  className="overflow-hidden border border-[#132033]/10 bg-white"
                >
                  <img
                    src={banner.imagePath}
                    alt={banner.alt}
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div className="border-b border-[#132033]/10 bg-[#132033] text-[#F7F5F0]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs leading-relaxed sm:px-6 lg:px-8">
            <p className="text-[#EAE6DC]">
              정력원 · 중년 남성의 건강한 일상과 신중한 제품 선택을 돕는 정보 안내 플랫폼
            </p>
            <p className="text-[#D4C7A9]">
              본 사이트의 안내는 의료 진단이나 치료를 대신하지 않습니다.
            </p>
          </div>
        </div>
      )}

      {/* 3-zone 단일 행 고정 헤더 (메뉴 선택 시에도 우측 상단 정력원바로가기 고정) */}
      <header className="sticky top-0 z-40 border-b border-[#132033]/12 bg-[#F7F5F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: 브랜드 워드마크 (단일 텍스트 요소) */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/', 'top')}
            className="shrink-0 whitespace-nowrap font-serif text-xl font-bold tracking-tight text-[#132033]"
          >
            정력원
          </a>

          {/* Zone 2: 데스크톱 내비게이션 링크 */}
          <nav
            aria-label="주요 메뉴"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.sectionId)}
                className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#374151] underline-offset-4 transition-colors hover:text-[#132033] hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 고정 우측 상단 CTA (정력원바로가기) 및 모바일 메뉴 토글 */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <a
              href={EXTERNAL_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border-2 border-[#C8A24A] bg-[#132033] px-3.5 py-2 text-sm font-bold tracking-wide text-[#FCFBF8] shadow-sm transition-colors hover:border-[#E2BE68] hover:bg-[#1D2E47] sm:px-5 sm:text-base"
            >
              <span>정력원바로가기</span>
              <ArrowUp className="h-4 w-4 text-[#E2BE68]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#132033]/20 bg-[#FCFBF8] text-[#132033] transition-colors hover:bg-[#EBE6DC] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* 접근 가능한 모바일 드로어 메뉴 */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="모바일 메뉴"
            className="border-t border-[#132033]/10 bg-[#FCFBF8] px-4 py-4 sm:px-6 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#132033]/8">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.sectionId)}
                    className="flex min-h-[44px] items-center justify-between py-2 text-base font-medium text-[#18202A] hover:text-[#8C6D32]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#132033]/10 pt-4">
              <a
                href={EXTERNAL_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 border-2 border-[#C8A24A] bg-[#132033] px-5 py-3 text-base font-bold text-[#FCFBF8] transition-colors hover:border-[#E2BE68] hover:bg-[#1D2E47]"
              >
                <span>정력원바로가기</span>
                <ArrowUp className="h-4 w-4 text-[#E2BE68]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
