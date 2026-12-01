import { CORE_VALUES } from '../data/siteConfig';

export function BrandAndValuesSection() {
  return (
    <>
      {/* 정력원 소개 + 브랜드 소개: 와이드 에디토리얼 레이아웃 */}
      <section
        id="about"
        className="border-b border-[#132033]/12 bg-[#F7F5F0] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8C6D32]">정력원 소개</p>
              <h2 className="mt-2 font-serif text-2xl font-bold leading-snug tracking-tight text-[#132033] sm:text-3xl">
                중년 남성의 건강한 활력을 위한 믿을 수 있는 선택
              </h2>
              <p className="mt-4 text-sm font-medium text-[#3B4F40]">
                남성 건강을 위한 신뢰 중심 플랫폼
              </p>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4 text-base leading-[1.8] text-[#374151]">
                <p>안녕하세요. 정력원입니다.</p>
                <p>
                  정력원은 중년 남성의 건강 관리와 활력 있는 일상을 돕기 위한 남성 건강 정보 플랫폼입니다.
                  확인 가능한 제품 정보와 건강 관리 콘텐츠를 바탕으로 고객이 보다 신중하고 합리적인 선택을 할 수 있도록 돕고 있습니다.
                </p>
                <p>
                  제품 선택에 필요한 정보부터 건강한 생활 습관까지, 정력원이 함께하겠습니다.
                </p>
              </div>

              <div className="border-t border-[#132033]/12 pt-7">
                <h3 className="font-serif text-lg font-semibold text-[#132033]">
                  브랜드 방향
                </h3>
                <p className="mt-3 text-base leading-[1.8] text-[#4A5462]">
                  바쁜 일상 속에서 체력 저하와 활력 감소를 경험하는 중년 남성은 꾸준히 늘고 있습니다.
                  정력원은 자극적인 단기 효과 대신, 확인된 제품 정보와 균형 잡힌 생활 습관, 꾸준한 자기 관리의 중요성을 중심에 두고 차분하게 안내합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 핵심 가치: 절제된 2x2 아키텍처 그리드 */}
      <section
        id="values"
        className="border-b border-[#132033]/12 bg-[#FCFBF8] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8C6D32]">핵심 가치</p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#132033] sm:text-3xl">
              정력원이 중요하게 생각하는 기준
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#132033]/12 md:grid-cols-2">
            {CORE_VALUES.map((value) => (
              <div
                key={value.id}
                className="border-r border-b border-[#132033]/12 bg-[#FCFBF8] p-7 sm:p-9"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#8C6D32]">
                  {value.number}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-[#132033]">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#4A5462] sm:text-base">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
