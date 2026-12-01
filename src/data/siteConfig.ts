export const EXTERNAL_SHOP_URL = 'https://bitmon01.shop';

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  sectionId: string;
}

export interface PromoBannerSlot {
  id: string;
  title: string;
  imagePath: string;
  alt: string;
  verified: boolean;
}

export interface ProductSlotItem {
  id: string;
  indexNumber: string;
  name: string;
  statusLabel: string;
  summary: string;
  updateNote: string;
  verificationChecklist: string[];
  /** 관리자 확인 필요: 제품 분류(의약품/건강기능식품), 유통·판매 자격, 심의 준수 여부 확인 후 판매/구매 연결 활성화 */
  isSalesVerified: boolean;
  /** 제품 안내 이미지 경로 */
  imagePath: string;
  imageAlt: string;
  /** 관리자 확인 필요: 확인된 공식 상세 페이지 또는 외부 연결 URL */
  detailUrl: string | null;
}

export interface CoreValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface HealthCategoryItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  dailyHabits: string[];
  cautionNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'about', label: '정력원 소개', href: '/about', sectionId: 'about' },
  { id: 'products', label: '제품 정보', href: '/products', sectionId: 'products' },
  { id: 'categories', label: '건강 정보', href: '/health', sectionId: 'categories' },
  { id: 'values', label: '핵심 가치', href: '/about', sectionId: 'values' },
  { id: 'faq', label: 'FAQ', href: '/faq', sectionId: 'faq' },
  { id: 'contact', label: '고객센터', href: '/contact', sectionId: 'contact' },
];

/**
 * 관리자 확인 필요: 상단 안내 배너 3종
 * 아래 첨부 이미지들은 회원가입 적립금, 최저가 무료배송, 오후 3시 당일 발송 및 회원·비회원 주문 조건을 포함하고 있습니다.
 * 실제 운영 정책과 현재 유효성, 표시광고 법규 준수 여부가 확인되기 전까지 verified를 false로 유지합니다.
 */
export const TOP_PROMO_BANNERS: PromoBannerSlot[] = [
  {
    id: 'signup-event',
    title: '회원가입 이벤트 안내',
    imagePath: '/assets/aistudio/________721b99d5.jpg',
    alt: '정력원 회원가입 안내 배너',
    verified: false,
  },
  {
    id: 'lowest-free-shipping',
    title: '가격 및 배송 안내',
    imagePath: '/assets/aistudio/________44d7afe9.jpg',
    alt: '정력원 배송 안내 배너',
    verified: false,
  },
  {
    id: 'same-day-order',
    title: '회원·비회원 주문 및 발송 안내',
    imagePath: '/assets/aistudio/____________3_______04e6c8fe.jpg',
    alt: '정력원 주문 및 발송 안내 배너',
    verified: false,
  },
];

/**
 * 관리자 확인 필요: 정력원 제품 3종 정보
 * - 3종 제품 이미지 적용 완료 (정력원 비맥스, 정력원 비닉스, 정력원 카마그라)
 * - 실제 판매 자격, 품목 분류(건강기능식품/일반식품/전문의약품 여부), 허가·신고 번호, 성분·함량·섭취 안내가 확인된 뒤 상세 정보 및 판매 연결 여부를 업데이트하세요.
 */
export const PRODUCT_ITEMS: ProductSlotItem[] = [
  {
    id: 'vimax',
    indexNumber: '01',
    name: '정력원 비맥스',
    statusLabel: '제품 정보 확인 중',
    summary: '제품별 상세 정보는 확인된 자료를 기준으로 안내합니다.',
    updateNote: '제품의 분류 및 판매 가능 여부를 확인한 뒤 정보를 업데이트합니다.',
    verificationChecklist: [
      '품목 분류 및 국내 유통·판매 자격 확인',
      '공식 표시 라벨 기준 원재료·함량·주의사항 검증',
      '표시·광고 법규 기준을 준수한 최종 안내 자료 확인',
    ],
    isSalesVerified: false,
    imagePath: '/assets/aistudio/____________68efc3a5.webp',
    imageAlt: '정력원 비맥스 제품 안내 이미지',
    detailUrl: null,
  },
  {
    id: 'vinix',
    indexNumber: '02',
    name: '정력원 비닉스',
    statusLabel: '제품 정보 확인 중',
    summary: '제품별 상세 정보는 확인된 자료를 기준으로 안내합니다.',
    updateNote: '제품의 분류 및 판매 가능 여부를 확인한 뒤 정보를 업데이트합니다.',
    verificationChecklist: [
      '품목 허가 정보 및 온라인 안내·취급 적법성 확인',
      '제품 규격·주의사항·보관 방법 등 공식 정보 확인',
      '의료 전문가 상담 안내 및 확인된 안내 문구 적용',
    ],
    isSalesVerified: false,
    imagePath: '/assets/aistudio/___________fcc4e5dd.webp',
    imageAlt: '정력원 비닉스 제품 안내 이미지',
    detailUrl: null,
  },
  {
    id: 'kamagra',
    indexNumber: '03',
    name: '정력원 카마그라',
    statusLabel: '제품 정보 확인 중',
    summary: '제품별 상세 정보는 확인된 자료를 기준으로 안내합니다.',
    updateNote: '제품의 분류 및 판매 가능 여부를 확인한 뒤 정보를 업데이트합니다.',
    verificationChecklist: [
      '의약품 해당 여부 및 관련 법규상 안내 가능 범위 확인',
      '국내 판매·주문 연결 가능 여부 및 허가 사항 검토',
      '과장·오인 표현이 없는 중립적 안내 자료 확보',
    ],
    isSalesVerified: false,
    imagePath: '/assets/aistudio/_______________af6f473d.png',
    imageAlt: '정력원 카마그라 제품 안내 이미지',
    detailUrl: null,
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'accurate-info',
    number: '01',
    title: '정확한 정보 제공',
    description:
      '확인된 제품 정보와 건강 관련 내용을 과장 없이 정리하여, 방문자가 필요한 기준을 이해하기 쉽게 전달합니다.',
  },
  {
    id: 'careful-choice',
    number: '02',
    title: '신중한 제품 선택',
    description:
      '제품의 분류와 주의사항을 먼저 살피고, 본인의 건강 상태에 맞는 기준을 비교하며 신중하게 판단할 수 있도록 돕습니다.',
  },
  {
    id: 'customer-service',
    number: '03',
    title: '고객 중심 서비스',
    description:
      '확인된 공식 문의 채널을 통해 궁금한 점을 차분히 안내하며, 불필요한 권유 없이 필요한 정보 확인을 지원합니다.',
  },
  {
    id: 'sustainable-care',
    number: '04',
    title: '지속 가능한 건강 관리',
    description:
      '단기적인 변화를 약속하기보다, 수면·식습관·운동 등 꾸준한 생활 습관과 자기 관리의 중요성을 중심에 둡니다.',
  },
];

export const HEALTH_CATEGORIES: HealthCategoryItem[] = [
  {
    id: 'vitality',
    number: '01',
    title: '남성 활력 관리',
    shortDescription: '일상 속 체력 관리와 활력 유지에 도움이 되는 생활 습관 정보를 제공합니다.',
    overview:
      '바쁜 업무와 스트레스 속에서 일상 리듬이 흔들리기 쉬운 시기에, 무리한 단기 처방보다 기본적인 수면의 질, 규칙적인 신체 활동, 균형 잡힌 휴식을 점검하는 것이 중요합니다.',
    dailyHabits: [
      '주 3회 이상 가벼운 유산소 운동과 근력 운동 병행하기',
      '취침 전 전자기기 사용을 줄이고 일정한 수면 시간 유지하기',
      '카페인·음주 빈도를 점검하고 수분 섭취 균형 맞추기',
    ],
    cautionNote:
      '피로감이나 활력 저하가 장기간 지속될 경우 특정 제품에 의존하기보다 의료기관에서 기본 건강 상태를 확인하시기 바랍니다.',
  },
  {
    id: 'middle-aged-health',
    number: '02',
    title: '중년 남성 건강',
    shortDescription: '40대~60대 남성에게 필요한 건강 관리 기준과 생활 습관 점검 포인트를 소개합니다.',
    overview:
      '40대 이후에는 기초대사량 변화와 함께 혈압·혈당·체성분 등 전반적인 건강 지표를 정기적으로 살피는 습관이 필요합니다. 일상에서 실천 가능한 작은 관리가 장기적인 삶의 질을 좌우합니다.',
    dailyHabits: [
      '정기 건강검진을 통해 주요 혈액·대사 수치 확인하기',
      '과식과 야식을 줄이고 단백질·채소 중심 식단 구성하기',
      '앉아 있는 시간이 길다면 매시간 가볍게 자리에서 일어나 스트레칭하기',
    ],
    cautionNote:
      '기저질환이 있거나 처방약을 복용 중인 경우, 생활 습관 변화나 제품 선택 전 반드시 담당 의사 또는 약사와 상의하세요.',
  },
  {
    id: 'supplement-info',
    number: '03',
    title: '건강기능식품 정보',
    shortDescription: '원료 표시 확인 방법, 섭취 전 참고사항, 제품 분류 구분 가이드를 제공합니다.',
    overview:
      '건강 관련 제품은 일반식품, 건강기능식품, 의약품 등 법적 분류에 따라 관리 기준과 목적이 다릅니다. 제품명이나 광고 문구보다 실제 품목 분류와 표시 라벨을 확인하는 습관이 안전합니다.',
    dailyHabits: [
      '제품 포장의 품목 분류(건강기능식품 마크 유무 등) 먼저 확인하기',
      '원재료명, 1일 섭취 기준, 알레르기 유발 성분 및 주의사항 읽기',
      '현재 복용 중인 다른 제품·의약품과 성분이 겹치지 않는지 점검하기',
    ],
    cautionNote:
      '건강기능식품은 질병의 예방 및 치료를 위한 의약품이 아닙니다. 이상 반응이 느껴지면 섭취를 중단하고 전문가 상담을 받으세요.',
  },
  {
    id: 'relationship-lifestyle',
    number: '04',
    title: '부부 관계와 라이프스타일',
    shortDescription: '건강한 소통과 균형 잡힌 일상 루틴을 위한 중년 라이프스타일 정보를 다룹니다.',
    overview:
      '중년기의 원만한 관계는 신체적 컨디션뿐 아니라 정서적 여유, 배우자와의 솔직한 대화, 함께하는 여가 활동에서 비롯됩니다. 서로의 생활 리듬과 변화를 존중하는 태도가 중요합니다.',
    dailyHabits: [
      '주말 산책이나 취미 공유 등 부담 없는 대화 시간 확보하기',
      '스트레스와 수면 부족이 관계 피로로 이어지지 않도록 휴식 분배하기',
      '변화나 고민을 혼자 감추기보다 필요 시 전문가 상담 활용하기',
    ],
    cautionNote:
      '본 콘텐츠는 일반적인 생활·소통 관점의 안내이며, 개별적인 신체·심리 증상에 대한 의학적 조언을 대신하지 않습니다.',
  },
  {
    id: 'health-column',
    number: '05',
    title: '남성 건강 칼럼',
    shortDescription: '객관적 자료를 바탕으로 일상 건강 관리에 참고할 수 있는 읽을거리를 정리합니다.',
    overview:
      '확인되지 않은 건강 속설이나 자극적인 광고에서 벗어나, 공신력 있는 보건 정보와 일상 실천 가이드를 차분한 시선으로 정리해 중년 남성의 합리적인 판단을 돕습니다.',
    dailyHabits: [
      '출처와 근거가 불분명한 단정적 건강 정보 걸러내기',
      '단기 변화보다 3개월 이상 유지 가능한 현실적인 루틴 세우기',
      '계절 변화와 컨디션에 맞춰 운동 강도와 휴식 주기 조절하기',
    ],
    cautionNote:
      '안내되는 칼럼 주제는 운영자의 자료 검토 및 검증 절차를 거쳐 순차적으로 업데이트됩니다.',
  },
];

export const PROMISE_ITEMS = [
  {
    title: '확인된 제품 정보 제공',
    detail: '실제 자료와 품목 분류가 확인된 내용만 선별하여 안내합니다.',
  },
  {
    title: '개인정보 보호',
    detail: '문의 과정에서 수집되는 최소한의 정보 보호 원칙을 지킵니다.',
  },
  {
    title: '고객 문의에 대한 책임 있는 안내',
    detail: '과장된 권유 없이 확인 가능한 사실과 안내 범위를 명확히 전달합니다.',
  },
  {
    title: '콘텐츠의 지속적인 점검과 업데이트',
    detail: '건강·제품 정보의 변경 사항과 법규 기준을 주기적으로 살핍니다.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-platform',
    question: '정력원은 어떤 정보를 제공하나요?',
    answer:
      '정력원은 40~60대 중년 남성의 건강한 일상과 자기 관리를 돕기 위한 정보·제품 안내 플랫폼입니다. 확인 가능한 범위의 제품 안내 기준과 함께 일상 활력 관리, 건강기능식품 선택 시 확인할 점, 생활 습관 콘텐츠를 제공합니다. 이 페이지는 의료 진단이나 치료를 대신하지 않으며, 증상·질환과 관련된 판단은 의료 전문가와 상담하시기 바랍니다.',
  },
  {
    id: 'faq-products',
    question: '제품 정보는 어디에서 확인할 수 있나요?',
    answer:
      '상단 메뉴의 ‘제품 정보’ 섹션에서 안내 예정 품목 목록과 확인 상태를 살펴보실 수 있습니다. 현재 일부 품목은 품목 분류, 유통·판매 자격 및 공식 자료 검토가 진행 중이므로 확인이 완료되는 대로 검증된 상세 정보를 순차적으로 업데이트할 예정입니다.',
  },
  {
    id: 'faq-before-choice',
    question: '제품 구매 전 어떤 점을 확인해야 하나요?',
    answer:
      '가장 먼저 해당 제품이 건강기능식품인지, 일반식품인지, 혹은 의사의 처방·지도가 필요한 의약품인지 법적 분류를 확인해야 합니다. 또한 표시된 원재료와 주의사항, 본인의 알레르기 여부, 현재 건강 상태 및 복용 중인 약물과의 관계를 꼼꼼히 살핀 뒤 신중하게 판단하시기 바랍니다.',
  },
  {
    id: 'faq-medical',
    question: '복용 중인 약이나 건강 상태가 있는 경우 누구에게 문의해야 하나요?',
    answer:
      '기저질환(고혈압, 심혈관 질환, 당뇨 등)이 있거나 처방약을 복용 중이신 경우에는 제품 섭취나 사용 여부를 임의로 결정하지 마시고, 반드시 담당 의사 또는 약사 등 의료 전문가와 상담하시기 바랍니다. 본 플랫폼은 개별 증상에 대한 진단, 처방, 복용량 안내를 제공하지 않습니다.',
  },
  {
    id: 'faq-policy',
    question: '개인정보 처리방침과 이용약관은 어디에서 볼 수 있나요?',
    answer:
      '페이지 하단 푸터의 ‘개인정보처리방침’ 및 ‘이용약관’ 메뉴를 통해 안내 내용을 확인하실 수 있습니다. 공식 운영 정책 및 사업자 정보가 최종 확정·게시되면 해당 문서 전문 링크가 함께 연결됩니다.',
  },
];

/**
 * 관리자 확인 필요: 사업자 정보 및 공식 고객센터 연락처
 * 운영자가 최신 정보를 최종 확인한 뒤 published: true 로 변경하고 실제 값을 입력하세요.
 */
export const BUSINESS_INFO = {
  published: false,
  companyName: '', // 관리자 확인 필요: 상호명
  representative: '', // 관리자 확인 필요: 대표자명
  businessNumber: '', // 관리자 확인 필요: 사업자등록번호
  ecommerceNumber: '', // 관리자 확인 필요: 통신판매업 신고번호
  phone: '', // 관리자 확인 필요: 공식 고객센터 전화번호
  email: '', // 관리자 확인 필요: 공식 문의 이메일
  address: '', // 관리자 확인 필요: 사업장 주소
  hours: '', // 관리자 확인 필요: 공식 상담 운영 시간
};

/**
 * 관리자 확인 필요: 법적 고지 문서 경로 또는 외부 URL
 */
export const POLICY_DOCS = {
  privacyUrl: null as string | null, // 관리자 확인 필요: 개인정보처리방침 확정 URL
  termsUrl: null as string | null, // 관리자 확인 필요: 이용약관 확정 URL
};
