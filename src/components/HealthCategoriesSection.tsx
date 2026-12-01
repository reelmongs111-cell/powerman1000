import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { HEALTH_CATEGORIES } from '../data/siteConfig';

interface HealthCategoriesSectionProps {
  routeCategoryId?: string;
  onNavigate?: (path: string, sectionId?: string, scroll?: boolean) => void;
}

export function HealthCategoriesSection({
  routeCategoryId,
  onNavigate,
}: HealthCategoriesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    routeCategoryId && HEALTH_CATEGORIES.some((c) => c.id === routeCategoryId)
      ? routeCategoryId
      : HEALTH_CATEGORIES[0].id
  );

  useEffect(() => {
    if (routeCategoryId && HEALTH_CATEGORIES.some((c) => c.id === routeCategoryId)) {
      setSelectedId(routeCategoryId);
    }
  }, [routeCategoryId]);

  const activeCategory =
    HEALTH_CATEGORIES.find((cat) => cat.id === selectedId) ?? HEALTH_CATEGORIES[0];

  const handleSelectCategory = (id: string) => {
    setSelectedId(id);
    onNavigate?.(`/health/${id}`, undefined, false);
  };

  return (
    <section
      id="categories"
      className="border-b border-[#132033]/12 bg-[#F7F5F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#8C6D32]">건강 정보 허브</p>
          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#132033] sm:text-3xl">
            중년 남성 건강 카테고리
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A5462]">
            관심 있는 주제를 선택해 일상 건강 관리와 제품 선택 전 확인해야 할 기본 기준을 살펴보세요.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 왼쪽: 카테고리 선택 목록 */}
          <div
            role="tablist"
            aria-label="중년 남성 건강 정보 카테고리"
            className="flex flex-col divide-y divide-[#132033]/12 border-y border-[#132033]/12 lg:col-span-5"
          >
            {HEALTH_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`category-panel-${category.id}`}
                  id={`category-tab-${category.id}`}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`flex min-h-[68px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors sm:px-5 ${
                    isSelected
                      ? 'bg-[#132033] text-[#F7F5F0]'
                      : 'bg-[#F7F5F0] text-[#18202A] hover:bg-[#EBE6DC]/65'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#D4C7A9]' : 'text-[#8C6D32]'
                        }`}
                      >
                        {category.number}
                      </span>
                      <span className="font-serif text-base font-bold sm:text-lg">
                        {category.title}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                        isSelected ? 'text-[#CBD5E1]' : 'text-[#4A5462]'
                      }`}
                    >
                      {category.shortDescription}
                    </p>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#D4C7A9]' : 'text-[#4A5462]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* 오른쪽: 선택한 카테고리의 상세 안내 패널 */}
          <div
            role="tabpanel"
            id={`category-panel-${activeCategory.id}`}
            aria-labelledby={`category-tab-${activeCategory.id}`}
            className="flex flex-col justify-between border border-[#132033]/14 bg-[#FCFBF8] p-7 sm:p-10 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#132033]/10 pb-4">
                <span className="text-xs font-medium text-[#8C6D32]">
                  카테고리 {activeCategory.number}
                </span>
                <span className="text-xs text-[#4A5462]">일상 건강 정보</span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-bold text-[#132033]">
                {activeCategory.title}
              </h3>

              <p className="mt-4 text-base leading-[1.8] text-[#374151]">
                {activeCategory.overview}
              </p>

              <div className="mt-7 border-t border-[#132033]/10 pt-6">
                <h4 className="text-sm font-semibold text-[#132033]">
                  일상에서 점검할 수 있는 기본 습관
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4A5462]">
                  {activeCategory.dailyHabits.map((habit) => (
                    <li key={habit} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="font-semibold text-[#8C6D32]">
                        ·
                      </span>
                      <span>{habit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border border-[#132033]/12 bg-[#F7F5F0] p-4">
              <p className="text-xs leading-relaxed text-[#4A5462]">
                {activeCategory.cautionNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
