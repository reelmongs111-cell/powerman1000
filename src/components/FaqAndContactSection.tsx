import { useState, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { BUSINESS_INFO, EXTERNAL_SHOP_URL, FAQ_ITEMS, NAV_LINKS, POLICY_DOCS } from '../data/siteConfig';

type PolicyModalType = 'privacy' | 'terms' | null;

interface FaqAndContactSectionProps {
  routePolicyModal?: PolicyModalType;
  onNavigate?: (path: string, sectionId?: string, scroll?: boolean) => void;
}

export function FaqAndContactSection({
  routePolicyModal = null,
  onNavigate,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [policyModal, setPolicyModal] = useState<PolicyModalType>(routePolicyModal);

  useEffect(() => {
    setPolicyModal(routePolicyModal);
  }, [routePolicyModal]);

  // 문의 폼 입력 상태
  const [name, setName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [topic, setTopic] = useState('제품 정보 확인');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);

  const openPolicy = (type: 'privacy' | 'terms') => {
    setPolicyModal(type);
    onNavigate?.(`/${type}`, undefined, false);
  };

  const closePolicy = () => {
    setPolicyModal(null);
    if (window.location.pathname === '/privacy' || window.location.pathname === '/terms') {
      onNavigate?.('/', undefined, false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && policyModal) {
        closePolicy();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [policyModal]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* FAQ 아코디언 섹션 */}
      <section
        id="faq"
        className="border-b border-[#132033]/12 bg-[#FCFBF8] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#8C6D32]">자주 묻는 질문</p>
              <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#132033] sm:text-3xl">
                방문자 안내 FAQ
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[#4A5462] sm:text-base">
                플랫폼 성격, 제품 정보 확인 절차 및 건강 상담 시 유의사항에 대해 안내합니다.
              </p>
            </div>

            <div className="divide-y divide-[#132033]/12 border-y border-[#132033]/12 lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-button-${item.id}`}
                        onClick={() => toggleFaq(item.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#132033] transition-colors hover:text-[#8C6D32]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#4A5462] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#132033]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-button-${item.id}`}
                        className="pb-6 pr-4 text-sm leading-[1.8] text-[#374151] sm:text-base"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 마지막 CTA + 고객센터 문의 영역 */}
      <section
        id="contact"
        className="border-b border-[#132033]/12 bg-[#F7F5F0] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* 왼쪽: 마지막 CTA 및 고객센터 안내 */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-sm font-medium text-[#8C6D32]">고객센터 및 안내</p>
                <h2 className="mt-2 font-serif text-2xl font-bold leading-snug tracking-tight text-[#132033] sm:text-3xl">
                  제품 정보를 확인하고, 건강한 선택을 시작하세요
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#4A5462]">
                  확인된 제품 분류와 건강 정보를 차분히 비교해 보시고, 추가 확인이 필요한 사항은 아래 안내 양식을 통해 남겨 주세요.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="/products"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('/products', 'products');
                      }
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center bg-[#132033] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1D2E47]"
                  >
                    제품 정보 다시 보기
                  </a>
                  <a
                    href="/health"
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate('/health', 'categories');
                      }
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#132033]/25 bg-[#FCFBF8] px-6 py-3 text-sm font-semibold text-[#132033] transition-colors hover:bg-[#EBE6DC]"
                  >
                    건강 정보 카테고리
                  </a>
                </div>
              </div>

              <div className="mt-8 border border-[#132033]/12 bg-[#FCFBF8] p-5">
                <h3 className="text-sm font-semibold text-[#132033]">
                  공식 문의 채널 안내
                </h3>
                {BUSINESS_INFO.published ? (
                  <dl className="mt-3 space-y-1.5 text-sm text-[#374151]">
                    {BUSINESS_INFO.phone && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#4A5462]">전화:</dt>
                        <dd className="tabular-nums">{BUSINESS_INFO.phone}</dd>
                      </div>
                    )}
                    {BUSINESS_INFO.email && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#4A5462]">이메일:</dt>
                        <dd>{BUSINESS_INFO.email}</dd>
                      </div>
                    )}
                    {BUSINESS_INFO.hours && (
                      <div className="flex gap-2">
                        <dt className="font-medium text-[#4A5462]">운영시간:</dt>
                        <dd>{BUSINESS_INFO.hours}</dd>
                      </div>
                    )}
                  </dl>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-[#4A5462]">
                    현재 공식 고객센터 직통 연락처 및 운영 시간은 최신 운영 정보 확인 후 순차 반영될 예정입니다. 개별 증상이나 복용 중인 약물 관련 상담은 의사·약사 등 의료 전문가와 상의하시기 바랍니다.
                  </p>
                )}
              </div>
            </div>

            {/* 오른쪽: 검증 가능한 문의 접수 폼 */}
            <div className="border border-[#132033]/14 bg-[#FCFBF8] p-6 sm:p-9 lg:col-span-7">
              <h3 className="font-serif text-xl font-bold text-[#132033]">
                정보 확인 문의 남기기
              </h3>
              <p className="mt-2 text-sm text-[#4A5462]">
                제품 정보 업데이트 일정이나 사이트 이용과 관련한 문의를 작성하실 수 있습니다.
              </p>

              <form onSubmit={(e) => e.preventDefault()} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#132033]"
                      >
                        성함 또는 호칭
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="예: 홍길동"
                        className="mt-1.5 min-h-[44px] w-full border border-[#132033]/20 bg-white px-3.5 py-2.5 text-sm text-[#18202A] placeholder:text-[#9CA3AF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-contact"
                        className="block text-xs font-semibold text-[#132033]"
                      >
                        회신 연락처 또는 이메일
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        value={contactInput}
                        onChange={(e) => setContactInput(e.target.value)}
                        placeholder="이메일 또는 연락처"
                        className="mt-1.5 min-h-[44px] w-full border border-[#132033]/20 bg-white px-3.5 py-2.5 text-sm text-[#18202A] placeholder:text-[#9CA3AF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-semibold text-[#132033]"
                    >
                      문의 구분
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full border border-[#132033]/20 bg-white px-3.5 py-2.5 text-sm text-[#18202A]"
                    >
                      <option value="제품 정보 확인">제품 정보 확인</option>
                      <option value="건강 콘텐츠 안내">건강 콘텐츠 안내</option>
                      <option value="사이트 이용 및 기타">사이트 이용 및 기타</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[#132033]"
                    >
                      문의 내용
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="확인하고자 하는 제품명이나 안내 사항을 적어 주세요. (증상 진단 및 처방 상담은 의료기관을 이용해 주세요.)"
                      className="mt-1.5 w-full border border-[#132033]/20 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#18202A] placeholder:text-[#9CA3AF]"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      id="inquiry-agree"
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 h-4 w-4 border-[#132033]/30 accent-[#132033]"
                    />
                    <label
                      htmlFor="inquiry-agree"
                      className="text-xs leading-relaxed text-[#4A5462]"
                    >
                      본 문의 양식은 의료 상담이 아닌 일반 정보 확인 목적임을 이해하였으며, 안내 확인 사항에 동의합니다.
                    </label>
                  </div>

                  <div className="pt-2">
                    <a
                      href={EXTERNAL_SHOP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#132033] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#1D2E47] sm:w-auto"
                    >
                      문의 내용 확인 및 접수
                    </a>
                  </div>
                </form>
            </div>
          </div>
        </div>
      </section>

      {/* 하단 정보성 플랫폼 요약 */}
      <section
        aria-label="정력원 플랫폼 개요"
        className="border-b border-[#132033]/12 bg-[#FCFBF8] py-12"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="font-serif text-lg font-bold text-[#132033]">
              정력원 안내 요약
            </h2>
            <p className="mt-3 text-sm leading-[1.85] text-[#4A5462]">
              정력원은 중년 남성을 위한 건강 정보와 남성 활력 관리 콘텐츠를 제공하는 안내 플랫폼입니다. 건강기능식품 정보, 중년 남성 건강 관리법, 생활 습관 점검 가이드, 남성 라이프스타일 칼럼 등 일상에서 참고할 수 있는 내용을 차분하게 정리합니다. 제품 선택에 필요한 확인 기준을 함께 안내하며, 확인되지 않은 의학적 효능을 단정하지 않고 신중한 판단을 돕는 것을 원칙으로 합니다.
            </p>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#132033] py-12 text-[#CBD5E1]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-[#F7F5F0]/15 pb-8 md:flex-row md:items-start">
            <div className="max-w-sm">
              <a
                href="/"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/', 'top');
                  }
                }}
                className="font-serif text-xl font-bold text-[#FCFBF8]"
              >
                정력원
              </a>
              <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">
                중년 남성의 건강한 일상과 신중한 자기 관리를 돕는 남성 건강 정보·제품 안내 플랫폼
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              {NAV_LINKS.filter((link) =>
                ['about', 'products', 'categories', 'contact'].includes(link.id)
              ).map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.href, link.sectionId);
                    }
                  }}
                  className="text-[#E2E8F0] underline-offset-4 hover:text-[#FCFBF8] hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              {POLICY_DOCS.privacyUrl ? (
                <a
                  href={POLICY_DOCS.privacyUrl}
                  className="text-[#CBD5E1] underline-offset-4 hover:underline"
                >
                  개인정보처리방침
                </a>
              ) : (
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    openPolicy('privacy');
                  }}
                  className="inline-flex min-h-[36px] items-center text-[#CBD5E1] underline-offset-4 hover:underline"
                >
                  개인정보처리방침
                </a>
              )}

              <span aria-hidden="true">·</span>

              {POLICY_DOCS.termsUrl ? (
                <a
                  href={POLICY_DOCS.termsUrl}
                  className="text-[#CBD5E1] underline-offset-4 hover:underline"
                >
                  이용약관
                </a>
              ) : (
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    openPolicy('terms');
                  }}
                  className="inline-flex min-h-[36px] items-center text-[#CBD5E1] underline-offset-4 hover:underline"
                >
                  이용약관
                </a>
              )}

              <span aria-hidden="true">·</span>

              <a
                href="/sitemap.xml"
                className="inline-flex min-h-[36px] items-center text-[#CBD5E1] underline-offset-4 hover:underline"
              >
                사이트맵
              </a>

              <span aria-hidden="true">·</span>

              <a
                href="/rss.xml"
                className="inline-flex min-h-[36px] items-center text-[#CBD5E1] underline-offset-4 hover:underline"
              >
                RSS
              </a>
            </div>

            {BUSINESS_INFO.published ? (
              <p className="leading-relaxed text-[#CBD5E1]">
                {[
                  BUSINESS_INFO.companyName,
                  BUSINESS_INFO.representative && `대표 ${BUSINESS_INFO.representative}`,
                  BUSINESS_INFO.businessNumber && `사업자등록번호 ${BUSINESS_INFO.businessNumber}`,
                  BUSINESS_INFO.ecommerceNumber && `통신판매업 ${BUSINESS_INFO.ecommerceNumber}`,
                  BUSINESS_INFO.address,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            ) : (
              <p>사업자 정보 및 공식 약관 문서는 운영자 확인 후 게시됩니다.</p>
            )}
          </div>

          <p className="mt-6 border-t border-[#F7F5F0]/10 pt-5 text-xs leading-relaxed text-[#94A3B8]">
            © {new Date().getFullYear()} 정력원. 본 페이지의 정보는 일반적인 건강 정보 제공을 목적으로 하며, 전문적인 의료 진단·처방·치료를 대신하지 않습니다.
          </p>
        </div>
      </footer>

      {/* 개인정보처리방침 / 이용약관 안내 모달 */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#132033]/60 p-4"
          onClick={closePolicy}
        >
          <div
            className="w-full max-w-lg border border-[#132033]/20 bg-[#FCFBF8] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#132033]/12 pb-4">
              <h3
                id="policy-modal-title"
                className="font-serif text-xl font-bold text-[#132033]"
              >
                {policyModal === 'privacy' ? '개인정보처리방침 안내' : '이용약관 안내'}
              </h3>
              <button
                type="button"
                onClick={closePolicy}
                aria-label="창 닫기"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#132033]/15 text-[#132033] hover:bg-[#EBE6DC]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-[1.75] text-[#374151]">
              {policyModal === 'privacy' ? (
                <>
                  <p>
                    정력원은 이용자의 개인정보를 소중히 다루며, 관련 법령이 정하는 기준에 따라 최소한의 정보만을 처리하는 것을 원칙으로 합니다.
                  </p>
                  <p className="text-[#4A5462]">
                    공식 개인정보 보호책임자, 수집 항목, 보유 기간 및 위탁 사항을 포함한 최종 전문 문서는 운영자 검토 완료 후 이 위치에 연결됩니다.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    정력원은 중년 남성의 건강 정보 탐색과 제품 안내 기준 제공을 목적으로 운영되는 정보 플랫폼입니다.
                  </p>
                  <p className="text-[#4A5462]">
                    서비스 이용 조건, 콘텐츠 저작권, 면책 고지 및 사업자 정보가 확정된 공식 이용약관 전문은 운영자 확인 후 이 위치에 게시됩니다.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-[#132033]/12 pt-4">
              <button
                type="button"
                onClick={closePolicy}
                className="min-h-[44px] bg-[#132033] px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] hover:bg-[#1D2E47]"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
