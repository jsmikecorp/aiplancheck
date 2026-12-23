import type { Discount } from '../schemas/discount';
import type { RegionCode } from '../schemas/fx';
import type { Tool } from '../schemas/tool';

export type Locale = 'en' | 'ko';
export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'ko'] as const;

export const CORE_TOOL_SLUGS = [
  'chatgpt',
  'gemini',
  'claude',
  'perplexity',
  'microsoft-copilot',
  'grok',
  'midjourney',
] as const;

export type CoreToolSlug = (typeof CORE_TOOL_SLUGS)[number];

export const REGIONS: readonly RegionCode[] = ['US', 'KR', 'EU', 'JP'] as const;

export type ToolCategory = Tool['category'];
export type DiscountType = Discount['type'];

export type NavKey = 'home' | 'compare' | 'agents' | 'discounts' | 'guides' | 'changelog';
export type FooterKey =
  | 'about'
  | 'privacy'
  | 'affiliateDisclosure'
  | 'terms'
  | 'contact';

export interface RouteEntry<K extends string> {
  key: K;
  path: string;
}

export const NAV_ROUTES: readonly RouteEntry<NavKey>[] = [
  { key: 'home', path: '/' },
  { key: 'compare', path: '/compare' },
  { key: 'agents', path: '/agents' },
  { key: 'discounts', path: '/discounts' },
  { key: 'guides', path: '/guides' },
  { key: 'changelog', path: '/changelog' },
] as const;

export const FOOTER_ROUTES: readonly RouteEntry<FooterKey>[] = [
  { key: 'about', path: '/about' },
  { key: 'privacy', path: '/privacy' },
  { key: 'affiliateDisclosure', path: '/affiliate-disclosure' },
  { key: 'terms', path: '/terms' },
  { key: 'contact', path: '/contact' },
] as const;

export type QuizUseCase = 'writing' | 'coding' | 'research' | 'multimodal';
export type QuizBudget = 'free' | 'under_20' | 'unlimited';
export type QuizKoreanImportance = 'high' | 'medium' | 'low';

export function stripLocalePrefix(pathname: string): string {
  const cleaned = pathname.trim().replace(/\/{2,}/g, '/');
  const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const withoutLocale = withLeadingSlash.replace(/^\/(?:ko|en)(?=\/|$)/, '') || '/';
  if (withoutLocale === '/') {
    return '/';
  }
  return withoutLocale.replace(/\/+$/, '');
}

/**
 * Generates a locale-prefixed path strictly following `prefixDefaultLocale: false`
 * and `trailingSlash: 'always'`:
 * - English (`en`): root paths (`/`, `/compare/`, ...), NEVER `/en/...`
 * - Korean (`ko`): `/ko/` for root, `/ko/compare/` for subpaths
 */
export function getLocalizedPath(path: string, locale: Locale): string {
  const base = stripLocalePrefix(path);
  if (locale === 'en') {
    return base === '/' ? '/' : `${base}/`;
  }
  return base === '/' ? '/ko/' : `/ko${base}/`;
}

export function getAlternatePaths(pathname: string): { enPath: string; koPath: string } {
  return {
    enPath: getLocalizedPath(pathname, 'en'),
    koPath: getLocalizedPath(pathname, 'ko'),
  };
}

export function isActiveNavPath(currentPath: string, navHref: string): boolean {
  const normCurrent = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');
  const normHref = navHref === '/' ? '/' : navHref.replace(/\/+$/, '');

  if (normHref === '/' || normHref === '/ko') {
    return normCurrent === normHref;
  }

  return normCurrent === normHref || normCurrent.startsWith(`${normHref}/`);
}

export interface RegionLabel {
  code: RegionCode;
  label: string;
  currency: 'USD' | 'KRW' | 'EUR' | 'JPY';
}

export interface CommonTranslations {
  site: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    compare: string;
    agents: string;
    discounts: string;
    guides: string;
    changelog: string;
    mainNavAria: string;
    mobileNavAria: string;
    mobileMenuOpen: string;
    mobileMenuClose: string;
    languageSwitcherAria: string;
    enLabel: string;
    koLabel: string;
  };
  footer: {
    links: Record<FooterKey, string>;
    neutralNotice: string;
    legalNavAria: string;
    copyright: string;
    disclosureNote: string;
  };
  badges: {
    pending: string;
    verified: string;
    officialLocal: string;
    fxConverted: string;
    vatIncluded: string;
    vatAdded: string;
    vatExcluded: string;
    usStateTaxExcluded: string;
    vatPending: string;
    affiliateDisclosure: string;
    freePlanAvailable: string;
    freePlanNone: string;
    freePlanPending: string;
    perMonth: string;
    freePrice: string;
  };
  categories: Record<ToolCategory, string>;
  regions: Record<RegionCode, RegionLabel>;
  discountTypes: Record<DiscountType, string>;
  home: {
    meta: {
      title: string;
      description: string;
    };
    hero: {
      eyebrow: string;
      headline: string;
      subheadline: string;
      ctaCompare: string;
      ctaDiscounts: string;
      trustPoints: readonly [string, string, string];
    };
    comparison: {
      eyebrow: string;
      heading: string;
      subheading: string;
      filterLabels: {
        country: string;
        category: string;
        freePlan: string;
        priceRange: string;
        reset: string;
      };
      filterOptions: {
        allCategories: string;
        allFreePlans: string;
        freeAvailable: string;
        freeNone: string;
        freePending: string;
        allPrices: string;
        priceFree: string;
        priceUnder20: string;
        priceOver20: string;
        pricePending: string;
      };
      columns: {
        service: string;
        category: string;
        freePlan: string;
        effectiveMonthly: string;
        keyLimits: string;
        status: string;
        action: string;
      };
      lastVerifiedPrefix: string;
      limitsPendingLabel: string;
      viewDetails: string;
      officialSource: string;
      emptyFilterTitle: string;
      emptyFilterDescription: string;
      resultCountLabel: (shown: number, total: number) => string;
      legendTitle: string;
      regionalNotice: string;
      freeLimitsPrefix: string;
      contextPrefix: string;
    };
    quiz: {
      eyebrow: string;
      heading: string;
      subheading: string;
      questions: {
        useCase: string;
        budget: string;
        korean: string;
      };
      options: {
        useCase: Record<QuizUseCase, { label: string; hint: string }>;
        budget: Record<QuizBudget, { label: string; hint: string }>;
        korean: Record<QuizKoreanImportance, { label: string; hint: string }>;
      };
      incompleteTitle: string;
      incompleteDescription: string;
      resultHeading: string;
      resultSubheading: string;
      primaryBadge: string;
      secondaryBadge: string;
      pendingPriceNotice: string;
      viewToolDetails: string;
      goToCompare: string;
      resetQuiz: string;
      reasons: {
        useCase: Record<QuizUseCase, string>;
        budget: Record<QuizBudget, string>;
        korean: Record<QuizKoreanImportance, string>;
        toolStrength: Record<CoreToolSlug, string>;
      };
    };
    discounts: {
      eyebrow: string;
      heading: string;
      subheading: string;
      viewAllCta: string;
      permanentLabel: string;
      expiresOnPrefix: string;
      expiresTodayLabel: string;
      daysLeftLabel: (days: number) => string;
      stackableLabel: string;
      nonStackableLabel: string;
      eligibilityPrefix: string;
      regionPrefix: string;
      verifiedPrefix: string;
      officialSource: string;
      emptyTitle: string;
      emptyDescription: (referenceDate: string) => string;
      emptyHint: string;
      emptyAction: string;
    };
  };
}

export const COMMON_DICTIONARY: Record<Locale, CommonTranslations> = {
  en: {
    site: {
      name: 'aiplancheck',
      tagline: 'Official AI subscription pricing, hidden limits, and verified discounts.',
    },
    nav: {
      home: 'Home',
      compare: 'Compare',
      agents: 'AI Agents',
      discounts: 'Discounts',
      guides: 'Guides',
      changelog: 'Changelog',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      mobileMenuOpen: 'Open navigation menu',
      mobileMenuClose: 'Close navigation menu',
      languageSwitcherAria: 'Language switcher',
      enLabel: 'EN',
      koLabel: 'KO',
    },
    footer: {
      links: {
        about: 'About',
        privacy: 'Privacy Policy',
        affiliateDisclosure: 'Affiliate Disclosure',
        terms: 'Terms',
        contact: 'Contact',
      },
      neutralNotice: 'Pricing & discounts are verified periodically; no VPN bypass is promoted.',
      legalNavAria: 'Legal and informational links',
      copyright: '© 2026 aiplancheck. All rights reserved.',
      disclosureNote:
        'Unverified figures remain marked as Pending rather than estimated. Affiliate relationships are disclosed where applicable.',
    },
    badges: {
      pending: 'Pending',
      verified: 'Verified',
      officialLocal: 'Official local',
      fxConverted: 'FX estimate',
      vatIncluded: 'VAT incl.',
      vatAdded: 'Incl. est. VAT',
      vatExcluded: 'VAT excl.',
      usStateTaxExcluded: 'State tax excl.',
      vatPending: 'VAT pending',
      affiliateDisclosure: 'Affiliate link disclosed',
      freePlanAvailable: 'Free tier',
      freePlanNone: 'Paid only',
      freePlanPending: 'Pending',
      perMonth: '/mo',
      freePrice: 'Free',
    },
    categories: {
      general_assistant: 'General Assistant',
      ai_search: 'AI Search & Research',
      coding: 'Coding',
      multimodal: 'Multimodal',
      other: 'Other',
    },
    regions: {
      US: { code: 'US', label: 'US (USD)', currency: 'USD' },
      KR: { code: 'KR', label: 'KR (KRW)', currency: 'KRW' },
      EU: { code: 'EU', label: 'EU (EUR)', currency: 'EUR' },
      JP: { code: 'JP', label: 'JP (JPY)', currency: 'JPY' },
    },
    discountTypes: {
      student: 'Student',
      educator: 'Educator',
      nonprofit: 'Nonprofit',
      startup: 'Startup',
      telecom_kr: 'KR Telecom',
      card_kr: 'KR Card',
      regional: 'Regional',
    },
    home: {
      meta: {
        title: 'aiplancheck — Find the Best AI Plan & Lowest Net Cost',
        description:
          'Compare ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, and Midjourney by use case, country, VAT status, and verified eligibility discounts. No guessed numbers or VPN bypasses.',
      },
      hero: {
        eyebrow: 'Global AI Subscription Guide',
        headline: 'Find the right AI plan and lowest real net cost for your use case and region.',
        subheadline:
          'Compare official local pricing vs. FX estimates, VAT handling, hidden usage limits, and verified discounts across US, KR, EU, and JP—without guesswork.',
        ctaCompare: 'Compare Plans',
        ctaDiscounts: 'Explore Discounts',
        trustPoints: [
          'Official local prices separated from FX estimates',
          'Strict Pending badges for unverified items',
          'Verified eligibility discounts only — no VPN bypasses',
        ],
      },
      comparison: {
        eyebrow: 'Core 7 Overview',
        heading: 'Quick AI Comparison Table',
        subheading:
          'Filter core AI assistants by category, free-tier availability, price range, and billing region. Every unverified value stays transparently marked as Pending.',
        filterLabels: {
          country: 'Region',
          category: 'Category',
          freePlan: 'Free plan',
          priceRange: 'Price range',
          reset: 'Reset filters',
        },
        filterOptions: {
          allCategories: 'All categories',
          allFreePlans: 'All options',
          freeAvailable: 'Free tier available',
          freeNone: 'Paid only',
          freePending: 'Pending verification',
          allPrices: 'All price ranges',
          priceFree: 'Free',
          priceUnder20: '$20/mo or less',
          priceOver20: 'Over $20/mo',
          pricePending: 'Pending verification',
        },
        columns: {
          service: 'Service',
          category: 'Category',
          freePlan: 'Free Plan',
          effectiveMonthly: 'Est. Monthly (Web)',
          keyLimits: 'Limits & Context',
          status: 'Verification',
          action: 'Links',
        },
        lastVerifiedPrefix: 'Checked',
        limitsPendingLabel: 'Pending verification',
        viewDetails: 'Details',
        officialSource: 'Official',
        emptyFilterTitle: 'No services match these filters',
        emptyFilterDescription:
          'Some entries are still Pending verification and may not match price or free-tier filters yet.',
        resultCountLabel: (shown: number, total: number) => `Showing ${shown} of ${total} services`,
        legendTitle: 'Price tags:',
        regionalNotice:
          'Regional pricing comparison is provided strictly for transparency. Purchasing across regions using VPNs may violate provider Terms of Service and risk account suspension.',
        freeLimitsPrefix: 'Free limits:',
        contextPrefix: 'Context:',
      },
      quiz: {
        eyebrow: '3-Step Finder',
        heading: 'Find the right AI',
        subheading:
          'Answer three quick questions to get 1–2 recommended AI candidates to evaluate side-by-side in our full comparison matrix.',
        questions: {
          useCase: '1. Primary use case',
          budget: '2. Monthly budget comfort',
          korean: '3. Korean & local feature importance',
        },
        options: {
          useCase: {
            writing: { label: 'Writing & Editing', hint: 'Drafts, summaries, tone polishing' },
            coding: { label: 'Coding & Technical', hint: 'Debugging, refactoring, docs' },
            research: { label: 'Research & Citations', hint: 'Web search, source verification' },
            multimodal: { label: 'Multimodal & Media', hint: 'Images, audio, workspace files' },
          },
          budget: {
            free: { label: 'Free only', hint: 'Start without a subscription' },
            under_20: { label: '$20/mo or less', hint: 'Standard personal tier target' },
            unlimited: { label: 'No strict limit', hint: 'Prioritize capability & workflow fit' },
          },
          korean: {
            high: { label: 'High', hint: 'Korean UI, HWP, local cards/tax' },
            medium: { label: 'Medium', hint: 'Good Korean answers, English UI OK' },
            low: { label: 'Low', hint: 'Primarily English workflows' },
          },
        },
        incompleteTitle: 'Select all 3 answers to see recommendations',
        incompleteDescription:
          'Choose your primary use case, budget tier, and Korean/local feature priority to generate a tailored shortlist.',
        resultHeading: 'Recommended shortlist',
        resultSubheading: 'Start with these 1–2 services and verify exact current pricing in Compare.',
        primaryBadge: 'Top match',
        secondaryBadge: 'Alternative',
        pendingPriceNotice:
          'Live pricing, token limits, and Korean localization statuses are shown strictly from verified data (Pending where unverified).',
        viewToolDetails: 'Service details',
        goToCompare: 'Open in Compare',
        resetQuiz: 'Reset quiz',
        reasons: {
          useCase: {
            writing: 'Strong fit for drafting, restructuring, and editorial refinement.',
            coding: 'Widely shortlisted for code comprehension, debugging, and technical docs.',
            research: 'Suited for source-backed synthesis and rapid literature or web checks.',
            multimodal: 'Practical option for mixed text, visual, and ecosystem workflows.',
          },
          budget: {
            free: 'Compare current free-tier caps before upgrading to any paid plan.',
            under_20: 'Compare entry personal plans alongside official annual savings once verified.',
            unlimited: 'Evaluate higher usage limits and API break-even points side by side.',
          },
          korean: {
            high: 'Verify Korean UI, HWP support, and local corporate payment options on the Compare page.',
            medium: 'Check Korean answer quality notes and VAT-inclusive KRW billing once verified.',
            low: 'Focus on core task performance, context window, and privacy opt-out terms.',
          },
          toolStrength: {
            chatgpt: 'Broad general-purpose assistant commonly used across writing, coding, and multimodal tasks.',
            gemini: 'Often evaluated for multimodal workflows and integration with Google Workspace tools.',
            claude: 'Frequently chosen for long-form writing, nuanced editing, and structured coding workflows.',
            perplexity: 'Purpose-built AI search experience emphasizing cited web answers and fast research.',
            'microsoft-copilot': 'Productivity-focused assistant integrated directly with Word, Excel, PowerPoint, Outlook, and OneDrive.',
            grok: 'General assistant option worth reviewing for real-time discussion monitoring and alternative answers.',
            midjourney: 'Dedicated image and visual generation subscription with Fast GPU hour quotas and Relax Mode.',
          },
        },
      },
      discounts: {
        eyebrow: 'Verified Promotions',
        heading: 'Latest & Expiring Soon Discounts',
        subheading:
          'Only active, source-verified discounts valid on the build date are listed below, ordered with soonest-expiring offers first.',
        viewAllCta: 'View all discounts',
        permanentLabel: 'Ongoing',
        expiresOnPrefix: 'Expires',
        expiresTodayLabel: 'Expires today',
        daysLeftLabel: (days: number) => `${days}d left`,
        stackableLabel: 'Stackable',
        nonStackableLabel: 'Non-stackable',
        eligibilityPrefix: 'Eligibility:',
        regionPrefix: 'Regions:',
        verifiedPrefix: 'Checked',
        officialSource: 'Official source',
        emptyTitle: 'No active verified discounts right now',
        emptyDescription: (referenceDate: string) =>
          `As of ${referenceDate}, there are 0 active verified offers published in our database.`,
        emptyHint:
          'We never list unverified promo codes or guessed expiration dates. Check the Discounts page for upcoming student, educator, startup, and regional eligibility updates.',
        emptyAction: 'Go to Discounts page',
      },
    },
  },
  ko: {
    site: {
      name: 'aiplancheck',
      tagline: '공식 AI 요금제, 숨은 한도, 검증된 할인 혜택 비교 플랫폼.',
    },
    nav: {
      home: '홈',
      compare: '요금 비교',
      agents: 'AI Agents',
      discounts: '할인 정보',
      guides: '가이드',
      changelog: '변경 이력',
      mainNavAria: '주요 메뉴',
      mobileNavAria: '모바일 메뉴',
      mobileMenuOpen: '메뉴 열기',
      mobileMenuClose: '메뉴 닫기',
      languageSwitcherAria: '언어 선택',
      enLabel: 'EN',
      koLabel: 'KO',
    },
    footer: {
      links: {
        about: '소개',
        privacy: '개인정보처리방침',
        affiliateDisclosure: '제휴 고지',
        terms: '이용약관',
        contact: '문의하기',
      },
      neutralNotice:
        '요금 및 할인 정보는 주기적으로 공식 출처를 검증하며, VPN 등을 이용한 타 국가 우회 결제는 권장하지 않습니다.',
      legalNavAria: '법적 고지 및 안내 링크',
      copyright: '© 2026 aiplancheck. All rights reserved.',
      disclosureNote:
        '공식 출처로 확인되지 않은 수치는 추측하지 않고 검증 예정 상태로 투명하게 표시합니다. 제휴 링크가 포함된 경우 경제적 이해관계를 고지합니다.',
    },
    badges: {
      pending: '검증 예정',
      verified: '검증 완료',
      officialLocal: '공식 현지 가격',
      fxConverted: '환율 계산 추정',
      vatIncluded: '부가세 포함',
      vatAdded: '부가세 반영',
      vatExcluded: '부가세 별도',
      usStateTaxExcluded: '주세 별도',
      vatPending: '부가세 확인 대기',
      affiliateDisclosure: '제휴 링크 고지',
      freePlanAvailable: '무료 플랜 제공',
      freePlanNone: '유료 전용',
      freePlanPending: '검증 예정',
      perMonth: '/월',
      freePrice: '무료',
    },
    categories: {
      general_assistant: '범용 어시스턴트',
      ai_search: 'AI 검색 · 리서치',
      coding: '코딩',
      multimodal: '멀티모달',
      other: '기타',
    },
    regions: {
      US: { code: 'US', label: '미국 (USD)', currency: 'USD' },
      KR: { code: 'KR', label: '한국 (KRW)', currency: 'KRW' },
      EU: { code: 'EU', label: '유럽 (EUR)', currency: 'EUR' },
      JP: { code: 'JP', label: '일본 (JPY)', currency: 'JPY' },
    },
    discountTypes: {
      student: '학생',
      educator: '교직원',
      nonprofit: '비영리',
      startup: '스타트업',
      telecom_kr: '국내 통신사',
      card_kr: '국내 카드',
      regional: '지역 한정',
    },
    home: {
      meta: {
        title: 'AI 요금 비교·AI 가격 비교·AI 할인 정보 (2026) | AIPlanCheck',
        description:
          'AI 요금 비교·AI 가격 비교·AI 할인 정보를 한곳에서 확인하세요. ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, Midjourney 등 주요 AI 구독 7종의 웹·iOS·Android 정가(부가세 포함/별도)와 AI Agents 5종 요금제를 공식 출처 기준으로 비교합니다.',
      },
      hero: {
        eyebrow: '글로벌 AI 구독 비교 가이드',
        headline: 'AI 요금 비교·AI 가격 비교로 나에게 맞는 최저 실부담 조합을 찾아보세요.',
        subheadline:
          '주요 AI 구독 7종의 공식 현지 가격과 환율 추정가, 부가세 포함 여부, 숨은 한도와 AI 할인 정보(학생·통신사 제휴)를 미국·한국·유럽·일본 기준으로 추측 없이 투명하게 비교합니다.',
        ctaCompare: '상세 비교하기',
        ctaDiscounts: '할인 혜택 보기',
        trustPoints: [
          '공식 현지 가격과 환율 계산 추정치 엄격 분리',
          '미확인 항목은 추측 없이 검증 예정 배지로 표기',
          '검증된 공식 할인만 제공 · VPN 우회 결제 미권장',
        ],
      },
      comparison: {
        eyebrow: '주요 7종 요약',
        heading: 'AI 요금제 요약 비교표',
        subheading:
          '용도, 무료 플랜 여부, 가격대, 국가 기준으로 주요 7종 AI를 필터링하세요. 아직 검증되지 않은 항목은 깨지지 않게 검증 예정 배지로 표시됩니다.',
        filterLabels: {
          country: '국가',
          category: '용도',
          freePlan: '무료 플랜',
          priceRange: '가격대',
          reset: '필터 초기화',
        },
        filterOptions: {
          allCategories: '전체 용도',
          allFreePlans: '전체',
          freeAvailable: '무료 플랜 있음',
          freeNone: '유료 전용',
          freePending: '검증 예정',
          allPrices: '전체 가격대',
          priceFree: '무료',
          priceUnder20: '월 $20 이하',
          priceOver20: '월 $20 초과',
          pricePending: '검증 예정',
        },
        columns: {
          service: '서비스',
          category: '용도',
          freePlan: '무료 플랜',
          effectiveMonthly: '월 예상 실부담 (웹)',
          keyLimits: '한도 및 컨텍스트',
          status: '검증 상태',
          action: '이동',
        },
        lastVerifiedPrefix: '확인일',
        limitsPendingLabel: '검증 예정',
        viewDetails: '상세 보기',
        officialSource: '공식 페이지',
        emptyFilterTitle: '선택한 조건에 맞는 서비스가 없습니다',
        emptyFilterDescription:
          '현재 검증 예정 상태인 항목은 가격대나 무료 플랜 필터 결과에 포함되지 않을 수 있습니다.',
        resultCountLabel: (shown: number, total: number) => `전체 ${total}종 중 ${shown}종 표시`,
        legendTitle: '가격 표기 기준:',
        regionalNotice:
          '국가별 가격 비교는 투명한 정보 제공 목적입니다. VPN 등을 이용한 타 국가 우회 결제는 서비스 이용약관 위반 및 계정 제한 위험이 있어 권장하지 않습니다.',
        freeLimitsPrefix: '무료 한도:',
        contextPrefix: '컨텍스트:',
      },
      quiz: {
        eyebrow: '3문항 맞춤 추천',
        heading: '나에게 맞는 AI 찾기',
        subheading:
          '주 용도·예산·한국어 및 로컬 기능 중요도를 고르면 주요 7종 중 비교해 볼 추천 조합 1~2개를 바로 제안합니다.',
        questions: {
          useCase: '1. 주 용도',
          budget: '2. 월 예산 범위',
          korean: '3. 한국어 · 로컬 기능 중요도',
        },
        options: {
          useCase: {
            writing: { label: '글쓰기 · 편집', hint: '초안 작성, 요약, 문체 다듬기' },
            coding: { label: '코딩 · 개발', hint: '디버깅, 리팩터링, 기술 문서' },
            research: { label: '리서치 · 검색', hint: '출처 기반 조사, 웹 정보 검증' },
            multimodal: { label: '멀티모달', hint: '이미지, 음성, 문서·워크스페이스 활용' },
          },
          budget: {
            free: { label: '무료', hint: '구독 없이 무료 범위부터 시작' },
            under_20: { label: '월 $20 이하', hint: '개인용 기본 유료 플랜 기준' },
            unlimited: { label: '제한 없음', hint: '성능·한도·업무 적합도 우선' },
          },
          korean: {
            high: { label: '높음', hint: '한국어 UI, HWP, 법인카드·세금계산서 중시' },
            medium: { label: '보통', hint: '한국어 응답 품질 중시, 영문 UI 가능' },
            low: { label: '낮음', hint: '주로 영어 기반 워크플로 사용' },
          },
        },
        incompleteTitle: '3개 문항을 모두 선택하면 추천 조합이 표시됩니다',
        incompleteDescription:
          '주 용도, 예산, 한국어·로컬 기능 중요도를 선택해 내 상황에 맞는 AI 후보를 확인하세요.',
        resultHeading: '추천 AI 조합',
        resultSubheading: '아래 1~2종을 먼저 검토하고 비교 페이지에서 최신 검증 가격과 한도를 확인하세요.',
        primaryBadge: '1순위 추천',
        secondaryBadge: '함께 비교',
        pendingPriceNotice:
          '실제 가격, 한도, 한국어 로컬 지원 여부는 공식 출처 검증 데이터만 표시합니다(미확인 시 검증 예정).',
        viewToolDetails: '상세 정보',
        goToCompare: '비교 페이지로 이동',
        resetQuiz: '다시 선택하기',
        reasons: {
          useCase: {
            writing: '긴 글 초안 작성, 구조 정리, 문체 교정에 자주 선택되는 유형입니다.',
            coding: '코드 이해, 오류 분석, 리팩터링 등 개발 워크플로 비교 후보로 적합합니다.',
            research: '출처 확인이 필요한 조사와 빠른 웹 리서치 목적에 잘 맞습니다.',
            multimodal: '텍스트·이미지·문서 등 복합 작업과 연동 환경 비교에 적합합니다.',
          },
          budget: {
            free: '유료 전환 전 무료 플랜의 실제 한도와 제한 조건을 먼저 비교해 보세요.',
            under_20: '개인용 기본 유료 플랜과 검증 완료 시 연간 결제 절감폭을 함께 확인하세요.',
            unlimited: '상위 플랜의 숨은 한도와 API 손익분기점을 나란히 비교하는 것을 권장합니다.',
          },
          korean: {
            high: '비교 페이지에서 한국어 UI, HWP 지원, 국내 법인카드·세금계산서 지원 여부를 확인하세요.',
            medium: '검증 후 한국어 응답 품질 노트와 원화 부가세 포함 청구 여부를 점검하세요.',
            low: '핵심 작업 성능, 컨텍스트 윈도, 데이터 학습 거부(Opt-out) 조건 중심으로 비교하세요.',
          },
          toolStrength: {
            chatgpt: '글쓰기·코딩·멀티모달 등 폭넓은 용도로 가장 많이 비교되는 범용 어시스턴트입니다.',
            gemini: '멀티모달 작업과 Google Workspace 연계 활용 시 함께 검토되는 서비스입니다.',
            claude: '장문 작성, 섬세한 문체 편집, 구조화된 코딩 작업에서 자주 후보에 오르는 서비스입니다.',
            perplexity: '출처 기반 웹 검색과 빠른 리서치 요약에 특화된 AI 검색 서비스입니다.',
            'microsoft-copilot': 'Word·Excel·PowerPoint·Outlook·OneDrive 등 Microsoft 365 업무 환경과 직접 연동되는 생산성 어시스턴트입니다.',
            grok: '실시간 이슈 탐색과 대안적 답변 비교가 필요할 때 검토할 수 있는 범용 어시스턴트입니다.',
            midjourney: 'Fast GPU 시간 한도와 Relax Mode를 제공하는 이미지·비주얼 생성 특화 구독 서비스입니다.',
          },
        },
      },
      discounts: {
        eyebrow: '검증된 할인 혜택',
        heading: '최신 · 마감 임박 할인',
        subheading:
          '빌드 기준일 시점에 유효하고 공식 출처로 검증된 할인 혜택만 마감 임박순으로 표시합니다.',
        viewAllCta: '전체 할인 보기',
        permanentLabel: '상시',
        expiresOnPrefix: '마감일',
        expiresTodayLabel: '오늘 마감',
        daysLeftLabel: (days: number) => `D-${days}`,
        stackableLabel: '중복 가능',
        nonStackableLabel: '단독 적용',
        eligibilityPrefix: '대상:',
        regionPrefix: '지역:',
        verifiedPrefix: '확인일',
        officialSource: '공식 출처',
        emptyTitle: '현재 유효한 검증 할인이 없습니다',
        emptyDescription: (referenceDate: string) =>
          `${referenceDate} 기준 데이터베이스에 등록된 유효 할인 건수는 0건입니다.`,
        emptyHint:
          '미확인 프로모션 코드나 추측성 마감일은 게시하지 않습니다. 학생·교직원·스타트업·통신사/카드 제휴 등 공식 할인이 검증되면 할인 페이지에 즉시 반영됩니다.',
        emptyAction: '할인 페이지로 이동',
      },
    },
  },
};

export function getCommonTranslations(locale: Locale): CommonTranslations {
  return COMMON_DICTIONARY[locale];
}
