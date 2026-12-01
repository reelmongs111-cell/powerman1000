import { PROMISE_ITEMS } from '../data/siteConfig';

export function PromiseAndLifestyleSection() {
  return (
    <section
      id="promise"
      className="border-b border-[#132033]/20 bg-[#132033] py-16 text-[#F7F5F0] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 상단: 정력원의 약속 */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#D4C7A9]">정력원의 약속</p>
            <h2 className="mt-2 font-serif text-2xl font-bold leading-snug tracking-tight text-[#FCFBF8] sm:text-3xl">
              정확한 정보와 신뢰를 최우선으로 합니다
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-[#CBD5E1]">
              건강과 관련된 선택은 신중해야 합니다. 정력원은 확인 가능한 정보와 책임 있는 안내를 우선하며, 과장된 표현보다 소비자가 판단에 필요한 내용을 이해하기 쉽게 제공하겠습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PROMISE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="border border-[#F7F5F0]/15 bg-[#1D2E47]/55 p-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#D4C7A9]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2.5 text-base font-semibold text-[#FCFBF8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 하단: 중년 라이프스타일 관점 */}
        <div className="mt-14 border-t border-[#F7F5F0]/15 pt-12">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#D4C7A9]">건강한 일상</p>
              <h3 className="mt-2 font-serif text-xl font-bold text-[#FCFBF8] sm:text-2xl">
                중년 남성의 건강한 일상을 응원합니다
              </h3>
            </div>
            <div className="space-y-3 text-base leading-[1.8] text-[#E2E8F0] lg:col-span-7">
              <p>
                중년은 꾸준한 관리와 함께 더욱 풍요로운 일상을 만들어갈 수 있는 시기입니다. 가벼운 산책, 충분한 휴식, 가족과의 편안한 대화가 건강한 하루의 밑바탕이 됩니다.
              </p>
              <p className="text-sm text-[#CBD5E1]">
                정력원은 특정 제품이 건강 변화나 관계 개선을 보장한다는 과장 대신, 일상의 균형을 돌보는 차분한 정보 제공을 지향합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
