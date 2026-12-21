import type { Locale } from './common';
import type { KrAvailabilityStatus } from '../schemas/agent';

export interface AgentsTranslations {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    home: string;
    agents: string;
    ariaLabel: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    lastVerifiedPrefix: string;
    ctaCompare: string;
    ctaDiscounts: string;
  };
  matrix: {
    heading: string;
    subheading: string;
    mobileScrollHint: string;
    columns: {
      agent: string;
      includedPlan: string;
      usageLimit: string;
      executionEnv: string;
      krAvailability: string;
      bestFor: string;
    };
    formerNamePrefix: string;
    freeEntryBadge: string;
    paidEntryPrefix: string;
    krStatusLabels: Record<KrAvailabilityStatus, string>;
  };
  cards: {
    heading: string;
    subheading: string;
    includedPlanLabel: string;
    usageLimitLabel: string;
    executionEnvLabel: string;
    krAvailabilityLabel: string;
    caveatsLabel: string;
    officialSourceCta: string;
    relatedToolCtaPrefix: string;
  };
  crossLinks: {
    heading: string;
    description: string;
    compareCta: string;
    discountsCta: string;
  };
  methodologyNote: string;
}

const AGENTS_DICTIONARY: Record<Locale, AgentsTranslations> = {
  en: {
    meta: {
      title: 'AI Agent Subscription Comparison: Meta Muse, ChatGPT Dots, Grok Bot, Tasks in Gemini & Claude Cowork — aiplancheck',
      description:
        'Compare 5 major AI agents—Meta Muse, ChatGPT Dots, Grok Bot, Tasks in Gemini (formerly Gemini Spark), and Claude Cowork—by included plan, entry price, quota structure, execution environment, and Korea availability.',
    },
    breadcrumb: {
      home: 'Home',
      agents: 'AI Agents',
      ariaLabel: 'Breadcrumb',
    },
    hero: {
      eyebrow: '2026 AI Agent Comparison',
      heading: 'Compare 5 Always-On & Workspace AI Agents Side by Side',
      subheading:
        'Beyond standard chatbots: check which subscription plan includes Meta Muse, ChatGPT Dots, Grok Bot, Tasks in Gemini (formerly Gemini Spark), and Claude Cowork—plus real quota limits, execution environments, and Korea availability.',
      lastVerifiedPrefix: 'Official sources verified',
      ctaCompare: 'Compare 7 Core AI Plans',
      ctaDiscounts: 'Browse Verified Discounts',
    },
    matrix: {
      heading: 'AI Agent Summary Comparison Matrix',
      subheading:
        'Every entry is grounded in first-party official announcements or pricing pages. Unverified token caps are never guessed.',
      mobileScrollHint: 'Swipe horizontally to compare all columns →',
      columns: {
        agent: 'Agent',
        includedPlan: 'Included Plan & Entry Price',
        usageLimit: 'Usage Limit & Quota Structure',
        executionEnv: 'Execution Environment',
        krAvailability: 'KR Availability',
        bestFor: 'Best For',
      },
      formerNamePrefix: 'formerly',
      freeEntryBadge: 'Free tier ($0)',
      paidEntryPrefix: 'From',
      krStatusLabels: {
        available: 'Available in KR',
        limited: 'Limited rollout',
        pending: 'Pending verification',
      },
    },
    cards: {
      heading: 'Agent-by-Agent Key Constraints & Caveats',
      subheading:
        'Practical limitations, branding updates, and billing caveats verified from primary vendor documentation.',
      includedPlanLabel: 'Included Plan',
      usageLimitLabel: 'Quota Structure',
      executionEnvLabel: 'Execution Environment',
      krAvailabilityLabel: 'Korea Availability',
      caveatsLabel: 'Key Caveats & Constraints',
      officialSourceCta: 'Official source',
      relatedToolCtaPrefix: 'View full pricing for',
    },
    crossLinks: {
      heading: 'Want to Compare Base Subscription Pricing & Eligible Discounts?',
      description:
        'Most AI agents are bundled into flagship AI subscriptions. Check full regional prices (US/KR/EU/JP), VAT handling, and student or local partner discounts.',
      compareCta: 'Go to 10-Axis Plan Comparison',
      discountsCta: 'Check Active Discounts',
    },
    methodologyNote:
      'Data integrity policy: Only first-party vendor pricing pages, release notes, and official help centers are cited. Unconfirmed numeric caps are omitted or labeled conservatively instead of estimated.',
  },
  ko: {
    meta: {
      title: 'AI 에이전트 요금·기능 비교: Meta Muse · ChatGPT Dots · Grok Bot · Tasks in Gemini · Claude Cowork — aiplancheck',
      description:
        'Meta Muse, ChatGPT Dots, Grok Bot, Tasks in Gemini(구 Gemini Spark), Claude Cowork 등 주요 AI 에이전트 5종의 포함 요금제, 시작가, 사용 한도, 실행 환경, 한국 지원 여부를 공식 출처 기준으로 비교합니다. (AI 에이전트 요금제·제미나이·클로드·그록 비교)',
    },
    breadcrumb: {
      home: '홈',
      agents: 'AI 에이전트',
      ariaLabel: '현재 위치',
    },
    hero: {
      eyebrow: '2026 AI 에이전트 비교',
      heading: '주요 AI 에이전트 5종 요금·실행 환경·한도 한눈에 비교',
      subheading:
        '일반 챗봇을 넘어 백그라운드·로컬 작업을 수행하는 Meta Muse, ChatGPT Dots, Grok Bot, Tasks in Gemini(구 Gemini Spark), Claude Cowork의 포함 플랜, 시작 가격, 사용 한도 구조, 한국 지원 여부를 1차 공식 자료로 정리했습니다.',
      lastVerifiedPrefix: '공식 출처 검증일',
      ctaCompare: '7대 AI 요금제 10축 비교',
      ctaDiscounts: '검증된 할인 혜택 보기',
    },
    matrix: {
      heading: 'AI 에이전트 5종 요약 비교 매트릭스',
      subheading:
        '모든 항목은 각 제조사의 공식 가격 페이지·릴리스 노트·고객센터만 근거로 작성했으며, 미공개 수치는 추측해 적지 않습니다.',
      mobileScrollHint: '모바일에서는 표를 좌우로 스크롤해 전체 항목을 확인하세요 →',
      columns: {
        agent: 'Agent',
        includedPlan: '포함 플랜 & 시작가',
        usageLimit: '사용 한도 & 쿼터 구조',
        executionEnv: '실행 환경',
        krAvailability: '한국 지원 여부',
        bestFor: '추천 용도',
      },
      formerNamePrefix: '구',
      freeEntryBadge: '무료 시작 ($0)',
      paidEntryPrefix: '시작가',
      krStatusLabels: {
        available: '한국 지원',
        limited: '제한적 순차 제공',
        pending: '확인 예정',
      },
    },
    cards: {
      heading: '에이전트별 핵심 제약 및 주의사항',
      subheading:
        '구독 전 반드시 알아야 할 명칭 변경, 플랜 통합, 세금·지역 제한 사항을 에이전트별로 정리했습니다.',
      includedPlanLabel: '포함 플랜',
      usageLimitLabel: '한도 구조',
      executionEnvLabel: '실행 환경',
      krAvailabilityLabel: '한국 지원',
      caveatsLabel: '핵심 주의사항 및 제약',
      officialSourceCta: '공식 출처 보기',
      relatedToolCtaPrefix: '연관 요금제 상세:',
    },
    crossLinks: {
      heading: '상위 AI 구독 요금제와 할인 혜택도 함께 비교해 보세요',
      description:
        '대부분의 AI 에이전트는 본체 AI 구독 플랜에 포함되어 제공됩니다. 미국·한국·EU·일본 공식 현지 가격, 부가세 포함 여부, 대학생·제휴 할인을 함께 확인하세요.',
      compareCta: '10축 상세 요금 비교 바로가기',
      discountsCta: '유효 할인 혜택 보러가기',
    },
    methodologyNote:
      '데이터 무결성 원칙: 각 서비스의 1차 공식 문서·가격 페이지·고객센터에서 확인된 사실만 반영하며, 공식 미공개 토큰 한도나 추정치는 기재하지 않습니다.',
  },
};

export function getAgentsTranslations(locale: Locale): AgentsTranslations {
  return AGENTS_DICTIONARY[locale];
}
