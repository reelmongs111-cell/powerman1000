import { ArrowUp } from 'lucide-react';
import { EXTERNAL_SHOP_URL } from '../data/siteConfig';

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-[#132033]/12 bg-[#F7F5F0]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 왼쪽: 핵심 가치 제안 및 단일 통합 CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#8C6D32]">
                남성 건강 정보 · 제품 안내 플랫폼
              </p>

              <h1 className="mt-4 max-w-2xl font-serif text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.22] tracking-tight text-[#132033]">
                중년 남성의 건강한 활력을 위한 믿을 수 있는 선택
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#374151] sm:text-lg">
                정력원은 중년 남성의 건강 관리와 활력 있는 일상을 돕기 위한 남성 건강 정보 플랫폼입니다.
                제품과 건강 정보를 이해하기 쉽게 안내하고, 보다 신중하고 합리적인 선택을 돕습니다.
              </p>
            </div>

            <div className="mt-9 flex items-center">
              <a
                href={EXTERNAL_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border-2 border-[#C8A24A] bg-[#132033] px-8 py-4 text-base font-bold tracking-wide text-[#FCFBF8] shadow-sm transition-colors hover:border-[#E2BE68] hover:bg-[#1D2E47] sm:text-lg"
              >
                <span>정력원바로가기</span>
                <ArrowUp className="h-5 w-5 text-[#E2BE68]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 오른쪽: 절제된 에디토리얼 플랫폼 기준 패널 */}
          <aside
            aria-label="정력원 안내 기준 요약"
            className="flex flex-col justify-between border border-[#132033]/15 bg-[#132033] p-7 text-[#F7F5F0] sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-wider text-[#D4C7A9]">
                PLATFORM GUIDE
              </p>
              <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#FCFBF8] sm:text-2xl">
                과장 없는 정보, 신중한 판단의 기준
              </h2>

              <ul className="mt-7 divide-y divide-[#F7F5F0]/12 border-y border-[#F7F5F0]/12">
                <li className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#D4C7A9]">01</span>
                    <div>
                      <p className="text-sm font-semibold text-[#FCFBF8]">확인된 자료 중심 안내</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        근거가 확인되지 않은 효능·효과 표현을 배제하고 검증된 기준만 제공합니다.
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#D4C7A9]">02</span>
                    <div>
                      <p className="text-sm font-semibold text-[#FCFBF8]">제품 분류와 주의사항 확인</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        품목 특성과 유통 자격이 확인된 항목에 한해 순차적으로 상세 정보를 공개합니다.
                      </p>
                    </div>
                  </div>
                </li>
                <li className="py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#D4C7A9]">03</span>
                    <div>
                      <p className="text-sm font-semibold text-[#FCFBF8]">일상 중심의 지속 가능한 관리</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                        40~60대 중년 남성의 수면·영양·운동 습관과 자기 관리 방법을 함께 다룹니다.
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#CBD5E1]">
              증상 진단, 질환 치료 및 복용 약물 상담은 반드시 의사 또는 약사 등 의료 전문가와 상의하시기 바랍니다.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
