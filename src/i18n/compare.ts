import type { CoreToolSlug, Locale } from './common';
import type { BillingCycle, Platform } from '../lib/calculator';
import type { Discount } from '../schemas/discount';
import type { RegionCode } from '../schemas/fx';

export const USE_CASE_TABS = ['all', 'writing', 'coding', 'research', 'korean'] as const;
export type UseCaseTabKey = (typeof USE_CASE_TABS)[number];

export const COMPARISON_AXES = [
  'pricing',
  'freeLimits',
  'hiddenLimits',
  'modelAccess',
  'useCaseStrengths',
  'contextFiles',
  'privacy',
  'cancelRefund',
  'localization',
  'discounts',
] as const;
export type ComparisonAxisKey = (typeof COMPARISON_AXES)[number];

export const ELIGIBILITY_OPTIONS = [
  'none',
  'student',
  'educator',
  'nonprofit',
  'startup',
  'telecom_kr',
  'card_kr',
  'regional',
] as const;
export type EligibilityOptionKey = (typeof ELIGIBILITY_OPTIONS)[number];

export const PLATFORMS: readonly Platform[] = ['web', 'ios', 'android'] as const;
export const BILLING_CYCLES: readonly BillingCycle[] = ['monthly', 'annual'] as const;

export const USE_CASE_HIGHLIGHT_MAP: Readonly<
  Record<
    UseCaseTabKey,
    {
      tools: readonly CoreToolSlug[];
      axes: readonly ComparisonAxisKey[];
    }
  >
> = {
  all: {
    tools: [],
    axes: [],
  },
  writing: {
    tools: ['claude', 'chatgpt'],
    axes: ['useCaseStrengths', 'contextFiles', 'privacy'],
  },
  coding: {
    tools: ['claude', 'chatgpt'],
    axes: ['hiddenLimits', 'modelAccess', 'contextFiles'],
  },
  research: {
    tools: ['perplexity', 'gemini', 'chatgpt'],
    axes: ['useCaseStrengths', 'freeLimits', 'contextFiles'],
  },
  korean: {
    tools: ['chatgpt', 'claude', 'gemini'],
    axes: ['localization', 'pricing', 'discounts'],
  },
};

export interface AxisLabelEntry {
  title: string;
  subtitle: string;
}

export interface CompareTranslations {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    home: string;
    compare: string;
    ariaLabel: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    jumpCalculator: string;
    jumpMatrix: string;
    methodologyNote: string;
  };
  calculator: {
    eyebrow: string;
    heading: string;
    subheading: string;
    controlsHeading: string;
    resultHeading: string;
    labels: {
      tool: string;
      plan: string;
      country: string;
      billingCycle: string;
      platform: string;
      eligibility: string;
    };
    billingCycles: Record<BillingCycle, string>;
    platforms: Record<Platform, string>;
    eligibilityOptions: Record<EligibilityOptionKey, string>;
    regions: Record<RegionCode, string>;
    pendingPlanOptionLabel: string;
    result: {
      effectiveMonthly: string;
      annualTotal: string;
      perMonthSuffix: string;
      perYearSuffix: string;
      freePrice: string;
      priceSourceLabel: string;
      officialLocal: string;
      fxConverted: string;
      appliedFxRateTemplate: string;
      vatSectionLabel: string;
      vatIncluded: string;
      vatExcluded: string;
      vatAppliedTemplate: string;
      usStateTaxNotice: string;
      vatPending: string;
      annualSavingsLabel: string;
      annualSavingsSummaryTemplate: string;
      annualSavingsZero: string;
      annualSavingsUnavailable: string;
      appStoreGapLabel: string;
      iosLabel: string;
      androidLabel: string;
      appStoreNotAvailable: string;
      appStoreMoreExpensiveTemplate: string;
      appStoreCheaperTemplate: string;
      appStoreSamePrice: string;
      monthlyDiffLabel: string;
      annualDiffLabel: string;
      appStoreFallbackNotice: string;
      discountsLabel: string;
      nonStackableBestBadge: string;
      stackableBadge: string;
      discountNoneSelected: string;
      discountNoActiveMatch: string;
      discountPendingEligibleTemplate: string;
      discountOtherPlanNoteTemplate: string;
      discountAnnualSavingTemplate: string;
      discountExpiresPrefix: string;
      discountOngoing: string;
      discountExpiresToday: string;
      discountDaysLeftTemplate: string;
      referenceDateLabel: string;
      pendingBannerTitle: string;
      pendingBannerDescription: string;
      affiliateNotice: string;
      vpnNeutralNotice: string;
      officialSourceCta: string;
      viewToolDetailCta: string;
      viewDiscountsCta: string;
      subtotalWithVatLabel: string;
      basePriceLabel: string;
      vatAmountLabel: string;
      activeRegionLabel: string;
      selectedPlanPendingTag: string;
    };
  };
  matrix: {
    eyebrow: string;
    heading: string;
    subheading: string;
    countrySwitcherLabel: string;
    mobileScrollHint: string;
    tabsAriaLabel: string;
    tabs: Record<UseCaseTabKey, { label: string; note: string }>;
    highlightedToolBadge: string;
    highlightedAxisBadge: string;
    stickyToolHeader: string;
    loadInCalculatorCta: string;
    officialSourceCta: string;
    viewDetailsCta: string;
    lastVerifiedPrefix: string;
    affiliateBadge: string;
    status: {
      pending: string;
      verified: string;
      yes: string;
      no: string;
    };
    axes: Record<ComparisonAxisKey, AxisLabelEntry>;
    toolStrengthTags: Record<CoreToolSlug, readonly string[]>;
    toolStrengthNotes: Record<CoreToolSlug, string>;
    pricing: {
      webPriceLabel: string;
      iosGapLabel: string;
      androidGapLabel: string;
      notAvailable: string;
      officialLocal: string;
      fxConverted: string;
      vatIncluded: string;
      vatAdded: string;
      vatExcluded: string;
      usStateTaxExcluded: string;
      vatPending: string;
      perMonthSuffix: string;
      freePrice: string;
    };
    hiddenLimits: {
      paidLimitsLabel: string;
      hiddenNotesLabel: string;
      apiBreakevenLabel: string;
    };
    modelAccess: {
      verifiedPlansLabel: string;
      pendingPlansNote: string;
    };
    context: {
      freeTokensLabel: string;
      paidTokensLabel: string;
      tokensSuffix: string;
    };
    privacy: {
      optOutAvailableLabel: string;
      defaultOptInLabel: string;
    };
    cancelRefund: {
      ratings: Record<'easy' | 'moderate' | 'hard', string>;
    };
    localization: {
      koreanUi: string;
      qualityNote: string;
      hwpSupport: string;
      corporateCard: string;
      taxInvoice: string;
    };
    discounts: {
      activeCountTemplate: string;
      pendingCountTemplate: string;
      noActiveOffers: string;
      ongoingLabel: string;
      expiresToday: string;
      daysLeftTemplate: string;
      viewAllCta: string;
    };
    discountTypes: Record<Discount['type'], string>;
    vpnNotice: string;
    footerMethodologyNote: string;
  };
}

export const COMPARE_DICTIONARY: Record<Locale, CompareTranslations> = {
  en: {
    meta: {
      title: '10-Axis AI Plan Comparison & Effective Cost Calculator — aiplancheck',
      description:
        'Compare ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, and Midjourney across 10 axes—pricing, hidden limits, context, privacy, cancellation, Korean localization, and discounts—with an interactive real net cost calculator.',
    },
    breadcrumb: {
      home: 'Home',
      compare: 'Compare',
      ariaLabel: 'Breadcrumb',
    },
    hero: {
      eyebrow: 'Full Matrix & Calculator',
      heading: 'Compare AI Plans Across 10 Axes & Calculate Real Net Cost',
      subheading:
        'Check official local prices vs. FX estimates, VAT handling, web vs. app-store price gaps, hidden usage limits, and verified eligibility discounts for US, KR, EU, and JP.',
      jumpCalculator: 'Open Cost Calculator',
      jumpMatrix: 'Jump to 10-Axis Table',
      methodologyNote:
        'Every calculation runs directly against the verified Zod-checked SSOT engine. Unverified values stay transparently marked as Pending—never guessed.',
    },
    calculator: {
      eyebrow: 'Interactive Tool',
      heading: 'Effective Cost Calculator',
      subheading:
        'Estimate your real monthly and annual out-of-pocket cost using our unit-tested pricing engine. Expired discounts are automatically excluded against your browser’s current date.',
      controlsHeading: 'Configure your scenario',
      resultHeading: 'Calculated cost breakdown',
      labels: {
        tool: 'AI Service',
        plan: 'Plan Tier',
        country: 'Country / Region',
        billingCycle: 'Billing Cycle',
        platform: 'Payment Platform',
        eligibility: 'Discount Eligibility',
      },
      billingCycles: {
        monthly: 'Monthly',
        annual: 'Annual',
      },
      platforms: {
        web: 'Web',
        ios: 'iOS App Store',
        android: 'Android Play Store',
      },
      eligibilityOptions: {
        none: 'None (Standard pricing)',
        student: 'Student',
        educator: 'Educator',
        nonprofit: 'Nonprofit',
        startup: 'Startup',
        telecom_kr: 'KR Telecom Bundle',
        card_kr: 'KR Card Benefit',
        regional: 'Regional Offer',
      },
      regions: {
        US: 'US (USD)',
        KR: 'KR (KRW)',
        EU: 'EU (EUR)',
        JP: 'JP (JPY)',
      },
      pendingPlanOptionLabel: 'Pending verification',
      result: {
        effectiveMonthly: 'Effective Monthly Cost',
        annualTotal: 'Annual Total',
        perMonthSuffix: '/mo',
        perYearSuffix: '/yr',
        freePrice: 'Free',
        priceSourceLabel: 'Price source',
        officialLocal: 'Official local price',
        fxConverted: 'FX-converted estimate',
        appliedFxRateTemplate: 'FX rate applied: 1 USD = {rate} {currency} (updated {updatedAt})',
        vatSectionLabel: 'VAT / Sales Tax',
        vatIncluded: 'VAT included in source price',
        vatExcluded: 'VAT excluded (calculated separately)',
        vatAppliedTemplate: 'Applied tax rate: {rate}% ({amount})',
        usStateTaxNotice:
          'US state and local sales taxes are excluded and vary by billing address.',
        vatPending: 'Tax status pending verification',
        annualSavingsLabel: 'Annual vs. Monthly Billing Savings',
        annualSavingsSummaryTemplate: 'Save {amount}/yr ({percent}%) with annual billing',
        annualSavingsZero: 'No difference between monthly and annual billing.',
        annualSavingsUnavailable: 'Annual comparison pending verified counterpart plan pricing.',
        appStoreGapLabel: 'Web vs. App Store Price Gap',
        iosLabel: 'iOS App Store',
        androidLabel: 'Android Play Store',
        appStoreNotAvailable: 'Not available',
        appStoreMoreExpensiveTemplate: '{diff}/mo higher than web ({percent})',
        appStoreCheaperTemplate: '{diff}/mo lower than web ({percent})',
        appStoreSamePrice: 'Same effective price as web',
        monthlyDiffLabel: 'Monthly diff',
        annualDiffLabel: 'Annual diff',
        appStoreFallbackNotice:
          'Official app-store local price is unverified for this region. Displayed cost falls back to USD/FX conversion without inventing store markup.',
        discountsLabel: 'Optimal Auto-Applied Discounts',
        nonStackableBestBadge: 'Best non-stackable (1 selected)',
        stackableBadge: 'Stackable',
        discountNoneSelected:
          'No eligibility selected. Choose Student, Educator, Startup, or another option above to check active offers.',
        discountNoActiveMatch:
          'No active verified discounts match this service, region, eligibility, and date.',
        discountPendingEligibleTemplate:
          '{count} related offer(s) are currently pending verification and excluded from cost math.',
        discountOtherPlanNoteTemplate:
          '{count} verified offer(s) for this eligibility apply to another plan tier or Business/Enterprise/API only and are not deducted from this plan.',
        discountAnnualSavingTemplate: '-{amount}/yr',
        discountExpiresPrefix: 'Expires',
        discountOngoing: 'Ongoing',
        discountExpiresToday: 'Expires today',
        discountDaysLeftTemplate: '{days}d left',
        referenceDateLabel: 'Runtime reference date',
        pendingBannerTitle: 'Pricing data pending verification',
        pendingBannerDescription:
          'Official local pricing and/or FX base rates for this selection have not been verified yet. No estimated placeholder numbers are displayed.',
        affiliateNotice:
          'Affiliate Disclosure: We may earn a commission if you subscribe through qualifying partner links, at no extra cost to you. (FTC / KFTC compliant disclosure)',
        vpnNeutralNotice:
          'Regional prices are shown strictly for transparency. Using a VPN to purchase in another country may violate provider Terms of Service and risk account suspension.',
        officialSourceCta: 'Official pricing page',
        viewToolDetailCta: 'Service details',
        viewDiscountsCta: 'Browse all discounts',
        subtotalWithVatLabel: 'Subtotal (after tax)',
        basePriceLabel: 'Base price (before tax)',
        vatAmountLabel: 'Calculated tax',
        activeRegionLabel: 'Selected region',
        selectedPlanPendingTag: 'Pending',
      },
    },
    matrix: {
      eyebrow: 'Side-by-Side Matrix',
      heading: '10-Axis Detailed Comparison Table',
      subheading:
        'Switch use-case tabs to highlight relevant tools and comparison axes. On mobile, the service column stays pinned while you scroll horizontally across all 10 axes.',
      countrySwitcherLabel: 'Pricing region',
      mobileScrollHint: 'Swipe horizontally to compare all 10 axes →',
      tabsAriaLabel: 'Filter highlights by use case',
      tabs: {
        all: {
          label: 'All',
          note: 'Showing all 7 core AI services across all 10 axes without extra emphasis.',
        },
        writing: {
          label: 'Writing & Planning',
          note: 'Highlighting services commonly evaluated for long-form drafting, editing, and document workflows.',
        },
        coding: {
          label: 'Coding & Dev',
          note: 'Highlighting services frequently shortlisted for code generation, debugging, and technical limits.',
        },
        research: {
          label: 'Research & Search',
          note: 'Highlighting services suited for source-backed web synthesis and rapid research workflows.',
        },
        korean: {
          label: 'Korean & Local',
          note: 'Emphasizing Korean UI, HWP support, local card/tax-invoice options, KRW billing, and local offers.',
        },
      },
      highlightedToolBadge: 'Recommended focus',
      highlightedAxisBadge: 'Key axis',
      stickyToolHeader: 'AI Service',
      loadInCalculatorCta: 'Use in calculator',
      officialSourceCta: 'Official',
      viewDetailsCta: 'Details',
      lastVerifiedPrefix: 'Checked',
      affiliateBadge: 'Affiliate disclosed',
      status: {
        pending: 'Pending',
        verified: 'Verified',
        yes: 'Yes',
        no: 'No',
      },
      axes: {
        pricing: {
          title: '① Pricing & Billing',
          subtitle: 'Web vs. App Store, VAT',
        },
        freeLimits: {
          title: '② Free Plan Limits',
          subtitle: 'Entry caps & hard limits',
        },
        hiddenLimits: {
          title: '③ Hidden Limits',
          subtitle: '5h/weekly caps, downgrade, API break-even',
        },
        modelAccess: {
          title: '④ Model Access',
          subtitle: 'Tier access & plan lineup',
        },
        useCaseStrengths: {
          title: '⑤ Use-Case Strengths',
          subtitle: 'Primary workflow fit',
        },
        contextFiles: {
          title: '⑥ Context & Files',
          subtitle: 'Token limits & upload notes',
        },
        privacy: {
          title: '⑦ Privacy',
          subtitle: 'Training opt-out & org options',
        },
        cancelRefund: {
          title: '⑧ Cancel & Refund',
          subtitle: 'Ease & policy notes',
        },
        localization: {
          title: '⑨ Localization',
          subtitle: 'Korean, HWP, corp. card, tax invoice',
        },
        discounts: {
          title: '⑩ Discount Summary',
          subtitle: 'Active verified offers',
        },
      },
      toolStrengthTags: {
        chatgpt: ['General purpose', 'Writing', 'Coding', 'Multimodal'],
        gemini: ['Research', 'Multimodal', 'Workspace'],
        claude: ['Long-form writing', 'Coding', 'Editing'],
        perplexity: ['AI search', 'Citations', 'Research'],
        'microsoft-copilot': ['Microsoft 365', 'Office apps', 'Productivity'],
        grok: ['Real-time info', 'General chat'],
        midjourney: ['Image generation', 'Visual creative', 'Fast GPU'],
      },
      toolStrengthNotes: {
        chatgpt: 'Broad multi-purpose assistant evaluated across writing, coding, and everyday tasks.',
        gemini: 'Often evaluated alongside Google Workspace and multimodal document workflows.',
        claude: 'Frequently compared for nuanced writing, editing, and structured coding sessions.',
        perplexity: 'Search-first assistant focused on source-cited web answers and quick synthesis.',
        'microsoft-copilot': 'Bundled into Microsoft 365 Personal, Family, Premium, and Pro for Word, Excel, PowerPoint, and Outlook.',
        grok: 'General assistant considered for real-time discussion lookups and alternative framing.',
        midjourney: 'Dedicated visual creation platform priced by Fast GPU hours, Relax Mode, and Stealth Mode tiers.',
      },
      pricing: {
        webPriceLabel: 'Web (Est./mo)',
        iosGapLabel: 'iOS gap',
        androidGapLabel: 'Android gap',
        notAvailable: 'Not available',
        officialLocal: 'Official local',
        fxConverted: 'FX estimate',
        vatIncluded: 'VAT incl.',
        vatAdded: 'Incl. est. VAT',
        vatExcluded: 'VAT excl.',
        usStateTaxExcluded: 'State tax excl.',
        vatPending: 'VAT pending',
        perMonthSuffix: '/mo',
        freePrice: 'Free',
      },
      hiddenLimits: {
        paidLimitsLabel: 'Paid limits',
        hiddenNotesLabel: 'Hidden caps',
        apiBreakevenLabel: 'API break-even',
      },
      modelAccess: {
        verifiedPlansLabel: 'Verified plans',
        pendingPlansNote: 'Model lineup & tier routing pending official verification.',
      },
      context: {
        freeTokensLabel: 'Free',
        paidTokensLabel: 'Paid',
        tokensSuffix: 'tokens',
      },
      privacy: {
        optOutAvailableLabel: 'Opt-out',
        defaultOptInLabel: 'Default opt-in',
      },
      cancelRefund: {
        ratings: {
          easy: 'Easy',
          moderate: 'Moderate',
          hard: 'Hard',
        },
      },
      localization: {
        koreanUi: 'Korean UI',
        qualityNote: 'Quality',
        hwpSupport: 'HWP',
        corporateCard: 'KR Corp. Card',
        taxInvoice: 'Tax Invoice',
      },
      discounts: {
        activeCountTemplate: '{count} active offer(s)',
        pendingCountTemplate: '+{count} pending verification',
        noActiveOffers: 'No active verified offers',
        ongoingLabel: 'Ongoing',
        expiresToday: 'Expires today',
        daysLeftTemplate: '{days}d left',
        viewAllCta: 'View discounts',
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
      vpnNotice:
        'Cross-region pricing comparison is strictly informational. Using VPNs to bypass regional pricing may violate Terms of Service and lead to account restrictions.',
      footerMethodologyNote:
        'Qualitative use-case tags describe general positioning only—no invented benchmark scores or unverified pricing figures are included.',
    },
  },
  ko: {
    meta: {
      title: 'AI 요금 비교 · AI 가격 비교표 | 주요 AI 7종 플랜 비교 | AIPlanCheck',
      description:
        'AI 요금 비교·AI 가격 비교표입니다. ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, Midjourney 주요 AI 7종의 유료 요금제를 가격·결제, 무료/숨은 한도, 부가세, 웹 vs 앱스토어 차이, 할인까지 10개 축으로 비교하고 실부담 비용을 계산하세요.',
    },
    breadcrumb: {
      home: '홈',
      compare: '요금 비교',
      ariaLabel: '현재 위치',
    },
    hero: {
      eyebrow: '상세 매트릭스 & 실부담 계산기',
      heading: 'AI 요금 비교 · AI 가격 비교표와 실부담 계산기',
      subheading:
        '미국·한국·유럽·일본의 공식 현지 가격과 환율 환산 추정가, 부가세 포함 여부, 웹 vs 앱스토어 격차, 숨은 한도와 검증된 할인 혜택을 한 화면에서 확인하세요.',
      jumpCalculator: '실부담 계산기 열기',
      jumpMatrix: '10축 비교표 보기',
      methodologyNote:
        '모든 계산은 빌드 시 Zod 검증을 통과한 단일 데이터(SSOT)와 단위 테스트가 완료된 계산기 엔진을 그대로 실행합니다. 미확인 수치는 추측 없이 검증 예정으로 표기합니다.',
    },
    calculator: {
      eyebrow: '핵심 도구',
      heading: '인터랙티브 실부담 계산기',
      subheading:
        '국가·결제 주기·플랫폼·할인 자격을 선택해 월 환산 실부담과 연간 총액을 확인하세요. 브라우저의 오늘 날짜를 기준으로 만료된 할인은 런타임에 즉시 제외됩니다.',
      controlsHeading: '계산 조건 선택',
      resultHeading: '실부담 계산 결과',
      labels: {
        tool: 'AI 서비스',
        plan: '플랜 티어',
        country: '국가 / 지역',
        billingCycle: '결제 주기',
        platform: '결제 플랫폼',
        eligibility: '할인 자격',
      },
      billingCycles: {
        monthly: '월간 결제',
        annual: '연간 결제',
      },
      platforms: {
        web: '웹 결제',
        ios: 'iOS 앱스토어',
        android: 'Android 플레이스토어',
      },
      eligibilityOptions: {
        none: '해당 없음 (기본 요금)',
        student: '학생',
        educator: '교직원',
        nonprofit: '비영리 단체',
        startup: '스타트업',
        telecom_kr: '국내 통신사 제휴',
        card_kr: '국내 카드 혜택',
        regional: '지역 한정 프로모션',
      },
      regions: {
        US: '미국 (USD)',
        KR: '한국 (KRW)',
        EU: '유럽 (EUR)',
        JP: '일본 (JPY)',
      },
      pendingPlanOptionLabel: '검증 예정',
      result: {
        effectiveMonthly: '최종 월 환산 실부담',
        annualTotal: '연간 총액',
        perMonthSuffix: '/월',
        perYearSuffix: '/년',
        freePrice: '무료',
        priceSourceLabel: '가격 출처',
        officialLocal: '공식 현지 가격',
        fxConverted: '환율 환산 추정가',
        appliedFxRateTemplate: '적용 환율: 1 USD = {rate} {currency} (기준일 {updatedAt})',
        vatSectionLabel: '부가세(VAT) / 세금 안내',
        vatIncluded: '부가세 포함 가격',
        vatExcluded: '부가세 별도 (세액 합산 계산)',
        vatAppliedTemplate: '적용 세율: {rate}% (세액 {amount})',
        usStateTaxNotice:
          '미국(US) 결제는 주(State) 및 지역 판매세가 별도로 부과되며 청구지 주소에 따라 달라집니다.',
        vatPending: '부가세 포함 여부 검증 대기',
        annualSavingsLabel: '월간 대비 연간 결제 절감',
        annualSavingsSummaryTemplate: '연간 결제 시 연 {amount} ({percent}%) 절감',
        annualSavingsZero: '월간 결제와 연간 결제 총액이 동일합니다.',
        annualSavingsUnavailable: '비교 대상 결제 주기의 검증된 가격이 없어 산출 대기 중입니다.',
        appStoreGapLabel: '웹 대비 앱스토어 가격 격차',
        iosLabel: 'iOS 앱스토어',
        androidLabel: 'Android 플레이스토어',
        appStoreNotAvailable: '앱스토어 공식가 미확인',
        appStoreMoreExpensiveTemplate: '웹 대비 월 {diff} 비쌈 ({percent})',
        appStoreCheaperTemplate: '웹 대비 월 {diff} 저렴 ({percent})',
        appStoreSamePrice: '웹 결제와 동일 금액',
        monthlyDiffLabel: '월간 격차',
        annualDiffLabel: '연간 격차',
        appStoreFallbackNotice:
          '해당 국가의 공식 앱스토어 가격이 아직 미확인 상태이므로 임의 수수료를 더하지 않고 USD/환율 환산 기준을 표시합니다.',
        discountsLabel: '자동 적용된 최적 할인 내역',
        nonStackableBestBadge: '단독 적용(stackable: false) 최적 1건 자동 선택',
        stackableBadge: '중복 적용 가능',
        discountNoneSelected:
          '선택한 할인 자격이 없습니다. 학생·교직원·스타트업·통신사·카드 등 자격을 선택해 적용 가능 혜택을 확인하세요.',
        discountNoActiveMatch:
          '현재 선택한 서비스·국가·자격·기준일에 유효한 검증 할인이 없습니다.',
        discountPendingEligibleTemplate:
          '관련 할인 {count}건이 검증 대기 중이며 계산 금액에는 반영되지 않았습니다.',
        discountOtherPlanNoteTemplate:
          '이 자격에 해당하는 검증 할인 {count}건은 다른 플랜 티어 또는 기업(Business·Enterprise)·API 전용 혜택이므로 현재 플랜 계산에서 제외되었습니다.',
        discountAnnualSavingTemplate: '연 -{amount}',
        discountExpiresPrefix: '마감일',
        discountOngoing: '상시',
        discountExpiresToday: '오늘 마감',
        discountDaysLeftTemplate: 'D-{days}',
        referenceDateLabel: '할인 판정 기준일',
        pendingBannerTitle: '가격 데이터 검증 대기 중',
        pendingBannerDescription:
          '선택한 조합의 공식 현지 가격 또는 기준 환율 데이터가 아직 검증되지 않았습니다. 임의 추정치 없이 검증 대기 상태로 투명하게 표시합니다.',
        affiliateNotice:
          '제휴 고지: 일부 제휴 링크를 통해 구독할 경우 당사가 일정 수수료를 받을 수 있으며 이용자 추가 부담은 없습니다. (미국 FTC / 대한민국 공정거래위원회 기준 준수)',
        vpnNeutralNotice:
          '국가별 가격 정보는 투명한 비교 목적입니다. VPN 등을 이용한 타 국가 우회 결제는 이용약관 위반 및 계정 제한 위험이 있어 권장하지 않습니다.',
        officialSourceCta: '공식 요금 페이지',
        viewToolDetailCta: '서비스 상세 보기',
        viewDiscountsCta: '전체 할인 보기',
        subtotalWithVatLabel: '세금 반영 소계',
        basePriceLabel: '공급가액 (세전)',
        vatAmountLabel: '적용 세액',
        activeRegionLabel: '선택 국가',
        selectedPlanPendingTag: '검증 예정',
      },
    },
    matrix: {
      eyebrow: '한눈에 비교하기',
      heading: '10축 상세 비교 테이블',
      subheading:
        '용도별 추천 탭을 전환해 강점 도구와 핵심 비교 축을 강조해 보세요. 모바일에서는 왼쪽 서비스 컬럼이 고정되며 가로 스크롤로 10개 축을 매끄럽게 비교할 수 있습니다.',
      countrySwitcherLabel: '비교 기준 국가',
      mobileScrollHint: '좌우로 스크롤해 10개 비교 축을 확인하세요 →',
      tabsAriaLabel: '용도별 강조 탭',
      tabs: {
        all: {
          label: '전체',
          note: '주요 7종 AI의 10개 비교 축을 강조 표시 없이 균형 있게 표시합니다.',
        },
        writing: {
          label: '글쓰기·기획',
          note: '장문 작성, 문체 다듬기, 기획서 초안·문서 워크플로에서 자주 비교되는 도구와 축을 강조합니다.',
        },
        coding: {
          label: '코딩·개발',
          note: '코드 생성, 디버깅, 리팩터링 및 숨은 사용 한도·컨텍스트 축을 강조합니다.',
        },
        research: {
          label: '리서치·검색',
          note: '출처 기반 웹 검색과 빠른 자료 조사에 적합한 도구와 무료 한도·컨텍스트 축을 강조합니다.',
        },
        korean: {
          label: '한국어·국내 실무',
          note: '한국어 UI·HWP·법인카드·세금계산서 지원 여부와 원화 결제·국내 할인 축을 강조합니다.',
        },
      },
      highlightedToolBadge: '탭 추천 강조',
      highlightedAxisBadge: '핵심 축',
      stickyToolHeader: '서비스명',
      loadInCalculatorCta: '계산기로 불러오기',
      officialSourceCta: '공식 페이지',
      viewDetailsCta: '상세',
      lastVerifiedPrefix: '확인일',
      affiliateBadge: '제휴 링크 고지',
      status: {
        pending: '검증 예정',
        verified: '검증 완료',
        yes: '지원',
        no: '미지원',
      },
      axes: {
        pricing: {
          title: '① 가격·결제',
          subtitle: '웹 vs 앱스토어, VAT',
        },
        freeLimits: {
          title: '② 무료 플랜 한도',
          subtitle: '무료 범위 · 하드 캡',
        },
        hiddenLimits: {
          title: '③ 숨은 한도',
          subtitle: '5시간·주간·다운그레이드·API 손익분기점',
        },
        modelAccess: {
          title: '④ 모델 접근성',
          subtitle: '티어별 모델·플랜 구성',
        },
        useCaseStrengths: {
          title: '⑤ 용도별 강점',
          subtitle: '주요 활용 적합도',
        },
        contextFiles: {
          title: '⑥ 컨텍스트·파일 업로드',
          subtitle: '토큰 한도 · 업로드 노트',
        },
        privacy: {
          title: '⑦ 프라이버시',
          subtitle: '학습 제외 · 기업 옵션',
        },
        cancelRefund: {
          title: '⑧ 해지·환불 난이도',
          subtitle: '등급 · 정책 노트',
        },
        localization: {
          title: '⑨ 지역화',
          subtitle: '한국어 · HWP · 법인카드 · 세금계산서',
        },
        discounts: {
          title: '⑩ 할인 정보 요약',
          subtitle: '유효 검증 할인 현황',
        },
      },
      toolStrengthTags: {
        chatgpt: ['범용', '글쓰기·기획', '코딩·개발', '멀티모달'],
        gemini: ['리서치·검색', '멀티모달', 'Workspace'],
        claude: ['글쓰기·기획', '코딩·개발', '장문 편집'],
        perplexity: ['AI 검색', '출처 요약', '리서치'],
        'microsoft-copilot': ['Microsoft 365', '오피스 연동', '생산성'],
        grok: ['실시간 탐색', '범용 대화'],
        midjourney: ['이미지 생성', '비주얼 특화', 'Fast GPU'],
      },
      toolStrengthNotes: {
        chatgpt: '글쓰기·코딩·멀티모달 등 폭넓은 용도에서 자주 비교되는 범용 어시스턴트입니다.',
        gemini: '멀티모달 작업과 Google Workspace 연계 활용 시 함께 비교되는 서비스입니다.',
        claude: '장문 작성, 섬세한 편집, 구조화된 코딩 작업에서 자주 검토되는 서비스입니다.',
        perplexity: '출처 기반 웹 검색과 빠른 리서치 요약에 초점을 맞춘 AI 검색 서비스입니다.',
        'microsoft-copilot': 'Microsoft 365 Personal·Family·Premium·Pro에 통합되어 Word·Excel·PowerPoint·Outlook과 함께 쓰기 좋습니다.',
        grok: '실시간 이슈 탐색과 대안적 답변 비교가 필요할 때 검토할 수 있는 서비스입니다.',
        midjourney: 'Fast GPU 시간, Relax Mode, Stealth Mode 기준으로 나뉘는 이미지·영상 생성 특화 구독입니다.',
      },
      pricing: {
        webPriceLabel: '웹 (월 환산)',
        iosGapLabel: 'iOS 격차',
        androidGapLabel: 'Android 격차',
        notAvailable: '앱스토어 공식가 미확인',
        officialLocal: '공식 현지 가격',
        fxConverted: '환율 환산 추정가',
        vatIncluded: '부가세 포함',
        vatAdded: '부가세 반영',
        vatExcluded: '부가세 별도',
        usStateTaxExcluded: '주세 별도',
        vatPending: '부가세 확인 대기',
        perMonthSuffix: '/월',
        freePrice: '무료',
      },
      hiddenLimits: {
        paidLimitsLabel: '유료 한도',
        hiddenNotesLabel: '숨은 제한',
        apiBreakevenLabel: 'API 손익분기점',
      },
      modelAccess: {
        verifiedPlansLabel: '검증된 플랜',
        pendingPlansNote: '티어별 모델 접근 구성은 공식 출처 검증 대기 중입니다.',
      },
      context: {
        freeTokensLabel: '무료',
        paidTokensLabel: '유료',
        tokensSuffix: '토큰',
      },
      privacy: {
        optOutAvailableLabel: '학습 제외(Opt-out)',
        defaultOptInLabel: '기본 학습 동의',
      },
      cancelRefund: {
        ratings: {
          easy: '쉬움',
          moderate: '보통',
          hard: '어려움',
        },
      },
      localization: {
        koreanUi: '한국어 UI',
        qualityNote: '한국어 품질',
        hwpSupport: 'HWP 지원',
        corporateCard: '법인카드',
        taxInvoice: '세금계산서',
      },
      discounts: {
        activeCountTemplate: '유효 할인 {count}건',
        pendingCountTemplate: '검증 대기 {count}건 별도',
        noActiveOffers: '현재 유효한 검증 할인 없음',
        ongoingLabel: '상시',
        expiresToday: '오늘 마감',
        daysLeftTemplate: 'D-{days}',
        viewAllCta: '할인 페이지',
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
      vpnNotice:
        '국가별 요금 비교는 정보 제공 목적입니다. VPN을 통한 우회 결제는 서비스 이용약관 위반 및 계정 제한 위험이 있어 권장하지 않습니다.',
      footerMethodologyNote:
        '용도별 강점 태그는 일반적인 서비스 포지셔닝 안내이며 임의 벤치마크 점수나 미확인 수치를 포함하지 않습니다.',
    },
  },
};

export function getCompareTranslations(locale: Locale): CompareTranslations {
  return COMPARE_DICTIONARY[locale];
}
