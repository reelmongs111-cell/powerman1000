import { useState, useEffect } from 'react';
import { ArrowUp, ChevronRight, ShieldAlert, X } from 'lucide-react';
import { EXTERNAL_SHOP_URL, PRODUCT_ITEMS, type ProductSlotItem } from '../data/siteConfig';

interface ProductsSectionProps {
  routeProductId?: string;
  onNavigate?: (path: string, sectionId?: string, scroll?: boolean) => void;
}

export function ProductsSection({ routeProductId, onNavigate }: ProductsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeProduct, setActiveProduct] = useState<ProductSlotItem | null>(() =>
    routeProductId ? (PRODUCT_ITEMS.find((item) => item.id === routeProductId) ?? null) : null
  );

  useEffect(() => {
    if (routeProductId) {
      const matched = PRODUCT_ITEMS.find((item) => item.id === routeProductId) ?? null;
      setActiveProduct(matched);
    }
  }, [routeProductId]);

  const visibleProducts =
    selectedFilter === 'all'
      ? PRODUCT_ITEMS
      : PRODUCT_ITEMS.filter((item) => item.id === selectedFilter);

  const openProductModal = (product: ProductSlotItem) => {
    setActiveProduct(product);
    onNavigate?.(`/products/${product.id}`, undefined, false);
  };

  const closeProductModal = () => {
    setActiveProduct(null);
    if (window.location.pathname.startsWith('/products/')) {
      onNavigate?.('/products', undefined, false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeProduct) {
        closeProductModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProduct]);

  return (
    <section
      id="products"
      className="border-b border-[#132033]/12 bg-[#FCFBF8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 + 제품 필터 탭 */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#132033]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8C6D32]">나를 위한 건강한 선택</p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#132033] sm:text-3xl">
              정력원 안내 대상 제품 정보
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5462]">
              제품별 분류, 허가·신고 사항 및 판매 가능 여부를 확인한 뒤 검증된 자료만을 기준으로 정보를 업데이트합니다.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="제품별 보기 선택"
            className="flex flex-wrap items-center gap-1.5 bg-[#EBE6DC]/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`min-h-[40px] shrink-0 whitespace-nowrap px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-[#132033] text-[#F7F5F0]'
                  : 'text-[#374151] hover:text-[#132033]'
              }`}
            >
              전체 보기
            </button>
            {PRODUCT_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedFilter === item.id}
                onClick={() => setSelectedFilter(item.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedFilter === item.id
                    ? 'bg-[#132033] text-[#F7F5F0]'
                    : 'text-[#374151] hover:text-[#132033]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* 제품 3종 안내 쇼케이스 */}
        <div
          className={`mt-10 grid gap-6 ${
            visibleProducts.length === 3
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-2xl'
          }`}
        >
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between border border-[#132033]/14 bg-[#F7F5F0]"
            >
              <div>
                {/* 제품 이미지 영역 (클릭 시 안내 링크 이동) */}
                <a
                  href={EXTERNAL_SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${product.name} 바로가기`}
                  className="relative block aspect-[3/2] w-full overflow-hidden border-b border-[#132033]/12 bg-[#132033]"
                >
                  <img
                    src={product.imagePath}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </a>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 border-b border-[#132033]/10 pb-3.5">
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#8C6D32]">
                      {product.indexNumber}
                    </span>
                    <span className="text-xs font-medium text-[#4A5462]">
                      {product.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-bold text-[#132033] sm:text-2xl">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.75] text-[#374151]">
                    {product.summary}
                  </p>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#4A5462]">
                    {product.updateNote}
                  </p>
                </div>
              </div>

              <div className="mx-6 mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#132033]/10 pt-4 sm:mx-7 sm:mb-7">
                <button
                  type="button"
                  onClick={() => openProductModal(product)}
                  className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#132033] underline-offset-4 transition-colors hover:text-[#8C6D32] hover:underline"
                >
                  <span>안내 기준 및 확인 상태 보기</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={EXTERNAL_SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center border border-[#132033]/20 bg-[#FCFBF8] px-4 py-2 text-xs font-medium text-[#374151] transition-colors hover:border-[#132033] hover:text-[#132033]"
                >
                  확인 문의
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* 소비자 유의사항 안내 박스 */}
        <div className="mt-8 flex flex-col gap-3 border border-[#132033]/12 bg-[#F7F5F0] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#8C6D32]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#374151]">
              의약품 또는 의약품으로 오인될 수 있는 제품은 관련 법규와 취급 자격이 확인되기 전까지 온라인 구매·주문 연결이나 복용 안내를 제공하지 않습니다.
            </p>
          </div>
          <a
            href="#faq"
            className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#132033] underline underline-offset-4 hover:text-[#8C6D32]"
          >
            선택 전 유의사항 FAQ
          </a>
        </div>
      </div>

      {/* 제품별 확인 기준 안내 모달 */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#132033]/60 p-4"
          onClick={closeProductModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-[#132033]/20 bg-[#FCFBF8] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#132033]/12 pb-4">
              <div>
                <p className="text-xs font-medium text-[#8C6D32]">
                  {activeProduct.indexNumber} · {activeProduct.statusLabel}
                </p>
                <h3
                  id="product-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#132033]"
                >
                  {activeProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeProductModal}
                aria-label="창 닫기"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#132033]/15 text-[#132033] hover:bg-[#EBE6DC]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden border border-[#132033]/12 bg-[#132033]">
              <img
                src={activeProduct.imagePath}
                alt={activeProduct.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[3/2] w-full object-cover object-center"
              />
            </div>

            <div className="mt-5 space-y-4 text-sm leading-[1.7] text-[#374151]">
              <p>{activeProduct.summary}</p>
              <p>{activeProduct.updateNote}</p>

              <div className="border border-[#132033]/12 bg-[#F7F5F0] p-4">
                <p className="text-xs font-semibold text-[#132033]">
                  게시 전 운영자 확인 기준
                </p>
                <ul className="mt-2.5 space-y-2 text-xs text-[#4A5462]">
                  {activeProduct.verificationChecklist.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#8C6D32]">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-[#4A5462]">
                현재 복용 중인 약물이나 기저질환이 있으신 경우, 제품 선택 및 사용 여부는 반드시 의사 또는 약사 등 의료 전문가와 상담하여 결정하시기 바랍니다.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3 border-t border-[#132033]/12 pt-5">
              <button
                type="button"
                onClick={closeProductModal}
                className="min-h-[44px] border border-[#132033]/20 bg-[#FCFBF8] px-5 py-2.5 text-xs font-semibold text-[#132033] hover:bg-[#EBE6DC]"
              >
                닫기
              </button>
              <a
                href={EXTERNAL_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#C8A24A] bg-[#132033] px-6 py-2.5 text-sm font-bold text-[#FCFBF8] transition-colors hover:border-[#E2BE68] hover:bg-[#1D2E47]"
              >
                <span>정력원바로가기</span>
                <ArrowUp className="h-4 w-4 text-[#E2BE68]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
