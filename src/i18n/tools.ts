import type { Discount } from '../schemas/discount';
import type { Locale } from './common';

export interface ToolsTranslations {
  meta: {
    titleTemplate: (toolName: string) => string;
    descriptionTemplate: (toolName: string) => string;
  };
  breadcrumb: {
    home: string;
    compare: string;
    ariaLabel: string;
  };
  hero: {
    eyebrow: string;
    categoryLabel: string;
    lastVerifiedLabel: string;
    verifiedBadge: string;
    pendingBadge: string;
    openInCalculatorCta: string;
    officialSiteCta: string;
    affiliateSiteCta: string;
    officialSourceSecondaryLink: string;
    trafficOnlyNote: string;
    affiliateDisclosureAbove: string;
    affiliateDisclosureBelow: string;
  };
  pricing: {
    eyebrow: string;
    heading: string;
    subheading: string;
    regionSwitcherLabel: string;
    tableAriaLabel: string;
    columns: {
      plan: string;
      cycle: string;
      web: string;
      ios: string;
      android: string;
      fxEstimateWeb: string;
    };
    cycles: {
      monthly: string;
      annual: string;
    };
    badges: {
      officialLocal: string;
      fxEstimate: string;
      officialUsed: string;
      vatIncluded: string;
      vatExcluded: string;
      usStateTaxExcluded: string;
      vatPending: string;
      pending: string;
    };
    fxRateTemplate: string;
    vpnNoticeTitle: string;
    vpnNoticeBody: string;
  };
  limits: {
    eyebrow: string;
    heading: string;
    subheading: string;
    freeTitle: string;
    freeHardCapLabel: string;
    paidTitle: string;
    paidHiddenNoteLabel: string;
    apiBreakevenTitle: string;
    pendingText: string;
  };
  specs: {
    eyebrow: string;
    heading: string;
    subheading: string;
    status: {
      yes: string;
      no: string;
      pending: string;
      verified: string;
    };
    context: {
      title: string;
      freeTokensLabel: string;
      paidTokensLabel: string;
      notesLabel: string;
      tokensSuffix: string;
      pendingNotes: string;
    };
    privacy: {
      title: string;
      optOutAvailableLabel: string;
      defaultOptInLabel: string;
      notesLabel: string;
      pendingNotes: string;
    };
    cancelRefund: {
      title: string;
      ratingLabel: string;
      notesLabel: string;
      pendingNotes: string;
      ratings: Record<'easy' | 'moderate' | 'hard', string>;
    };
    localization: {
      title: string;
      koreanUiLabel: string;
      koreanQualityLabel: string;
      hwpSupportLabel: string;
      corporateCardLabel: string;
      taxInvoiceLabel: string;
      pendingNote: string;
    };
  };
  discounts: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewAllCta: string;
    emptyTitle: string;
    emptyDescriptionTemplate: string;
    expiredHiddenTemplate: string;
    card: {
      eligibilityLabel: string;
      regionsLabel: string;
      expiresLabel: string;
      lastVerifiedLabel: string;
      ongoingLabel: string;
      expiresTodayLabel: string;
      daysLeftTemplate: string;
      stackableLabel: string;
      nonStackableLabel: string;
      officialSourceCta: string;
      verifiedBadge: string;
      pendingBadge: string;
    };
    discountTypes: Record<Discount['type'], string>;
  };
  changeLog: {
    eyebrow: string;
    heading: string;
    subheading: string;
    lastVerifiedBadgePrefix: string;
    officialSourceCta: string;
    emptyNote: string;
  };
  otherTools: {
    heading: string;
    viewDetailsCta: string;
    backToCompareCta: string;
  };
}

/** Korean Naver autocomplete phrases used only in /ko/tools/* meta title and description. */
const KO_TOOL_META: Record<string, { title: string; description: string }> = {
  chatgpt: {
    title: '챗GPT 플러스 가격·요금제 비교·한도 | AI가격비교',
    description:
      '챗GPT 플러스 가격과 챗GPT 요금제 비교. 원화 실부담, 부가세, 챗GPT 플러스 한도, 웹 앱 결제 차이와 할인 정보를 확인하세요.',
  },
  claude: {
    title: '클로드 프로 가격·요금제 한국가격 | AI가격비교',
    description:
      '클로드 프로 가격과 클로드 요금제 한국가격. 원화 실부담, 클로드 가격 웹 앱 차이, 사용량, 할인과 대학생 무료 여부를 확인하세요.',
  },
  gemini: {
    title: '제미나이 유료 가격·요금제 차이 | AI가격비교',
    description:
      '제미나이 유료 가격과 제미나이 요금제 차이. 원화 실부담, 부가세, 사용 한도, 웹 앱 결제 차이와 대학생 무료를 확인하세요.',
  },
  grok: {
    title: '그록 가격·사용량·요금제 | AI가격비교',
    description:
      '그록 가격과 그록 가격 사용량. 원화 실부담, 부가세, 숨은 한도, 웹 앱 결제 차이와 할인 정보를 확인하세요.',
  },
  perplexity: {
    title: '퍼플렉시티 프로 가격·한도 | AI가격비교',
    description:
      '퍼플렉시티 가격과 퍼플렉시티 프로 가격. 원화 실부담, 주간 한도, 부가세, 웹 앱 결제 차이와 할인 정보를 확인하세요.',
  },
  midjourney: {
    title: '미드저니 가격·한화·요금제 | AI가격비교',
    description:
      '미드저니 가격과 미드저니 가격 한화. 원화 실부담, 부가세, 사용 한도, 웹 앱 결제 차이와 할인 정보를 확인하세요.',
  },
  'microsoft-copilot': {
    title: '코파일럿 가격·사용량·요금제 | AI가격비교',
    description:
      '코파일럿 가격과 코파일럿 가격 사용량. 원화 실부담, 부가세, 숨은 한도, 웹 앱 결제 차이와 할인 정보를 확인하세요.',
  },
};

export const TOOLS_DICTIONARY: Record<Locale, ToolsTranslations> = {
  en: {
    meta: {
      titleTemplate: (toolName: string) =>
        `${toolName} Pricing, Hidden Limits, Privacy & Discounts — AIPlanCheck`,
      descriptionTemplate: (toolName: string) =>
        `Review official local pricing, FX estimates, VAT handling, free/paid hidden limits, context window, privacy opt-out, cancellation difficulty, Korean localization, and active verified discounts for ${toolName}.`,
    },
    breadcrumb: {
      home: 'Home',
      compare: 'Compare',
      ariaLabel: 'Breadcrumb',
    },
    hero: {
      eyebrow: 'Official Pricing & Limits Profile',
      categoryLabel: 'Category',
      lastVerifiedLabel: 'Last verified',
      verifiedBadge: 'Verified',
      pendingBadge: 'Pending verification',
      openInCalculatorCta: 'Open in Cost Calculator',
      officialSiteCta: 'Visit Official Pricing Page',
      affiliateSiteCta: 'Go to Official Partner Offer',
      officialSourceSecondaryLink: 'Official source page',
      trafficOnlyNote:
        'Editorial link only (no affiliate commission). Connects directly to the official provider page.',
      affiliateDisclosureAbove:
        'Affiliate Disclosure (FTC / KFTC): The button below is an affiliate link. We may receive a commission if you subscribe, at no extra cost to you.',
      affiliateDisclosureBelow:
        'Economic Interest Notice: Partner compensation never alters our verified pricing, hidden-limit notes, or pending verification statuses. You may also use the direct official source link above.',
    },
    pricing: {
      eyebrow: 'Plans & Taxes',
      heading: 'Official Local Prices & FX Estimates',
      subheading:
        'Fixed official local list prices (Web, iOS, Android) are strictly separated from FX-converted estimates. VAT inclusion is explicitly flagged on every available price.',
      regionSwitcherLabel: 'Select billing region',
      tableAriaLabel: 'Plan pricing table by region and platform',
      columns: {
        plan: 'Plan',
        cycle: 'Billing Cycle',
        web: 'Web (Official)',
        ios: 'iOS (Official)',
        android: 'Android (Official)',
        fxEstimateWeb: 'FX Estimate (Web)',
      },
      cycles: {
        monthly: 'Monthly',
        annual: 'Annual',
      },
      badges: {
        officialLocal: 'Official local',
        fxEstimate: 'FX estimate',
        officialUsed: 'Official local available',
        vatIncluded: 'VAT incl.',
        vatExcluded: 'VAT excl.',
        usStateTaxExcluded: 'State tax excl.',
        vatPending: 'VAT pending',
        pending: 'Pending',
      },
      fxRateTemplate: '1 USD = {rate} {currency} (FX updated {updatedAt})',
      vpnNoticeTitle: 'Neutral Policy Notice (No VPN Bypass)',
      vpnNoticeBody:
        'Regional pricing is listed strictly for transparency. We do not encourage cross-region payment bypasses (such as VPNs); purchasing from another region may violate provider Terms of Service and risk account suspension.',
    },
    limits: {
      eyebrow: 'Usage Caps',
      heading: 'Free Tier, Paid Hidden Limits & API Break-even',
      subheading:
        'Unverified message caps, rolling windows, and downgrade thresholds remain marked as Pending until confirmed from official documentation.',
      freeTitle: 'Free Plan Limits',
      freeHardCapLabel: 'Hard cap notes',
      paidTitle: 'Paid & Hidden Limits',
      paidHiddenNoteLabel: 'Hidden limit notes',
      apiBreakevenTitle: 'API Break-even Note',
      pendingText: 'Pending official verification.',
    },
    specs: {
      eyebrow: 'Specifications & Policies',
      heading: 'Context, Privacy, Cancellation & Localization',
      subheading:
        'Key operational criteria beyond headline subscription price, verified strictly against primary sources.',
      status: {
        yes: 'Yes',
        no: 'No',
        pending: 'Pending',
        verified: 'Verified',
      },
      context: {
        title: 'Context Window & File Uploads',
        freeTokensLabel: 'Free tier tokens',
        paidTokensLabel: 'Paid tier tokens',
        notesLabel: 'Upload & context notes',
        tokensSuffix: 'tokens',
        pendingNotes: 'File upload limits and context rules pending verification.',
      },
      privacy: {
        title: 'Privacy & Enterprise Options',
        optOutAvailableLabel: 'Training opt-out available',
        defaultOptInLabel: 'Default training opt-in',
        notesLabel: 'Enterprise & policy notes',
        pendingNotes: 'Data training opt-out and business/enterprise terms pending verification.',
      },
      cancelRefund: {
        title: 'Cancellation & Refund Difficulty',
        ratingLabel: 'Difficulty rating',
        notesLabel: 'Policy notes',
        pendingNotes: 'Self-serve cancellation flow and refund terms pending verification.',
        ratings: {
          easy: 'Easy',
          moderate: 'Moderate',
          hard: 'Hard',
        },
      },
      localization: {
        title: 'Localization & Korean Workflow',
        koreanUiLabel: 'Korean UI',
        koreanQualityLabel: 'Korean quality note',
        hwpSupportLabel: 'HWP file support',
        corporateCardLabel: 'Korean corporate card',
        taxInvoiceLabel: 'Korean tax invoice',
        pendingNote: 'Localization verification pending.',
      },
    },
    discounts: {
      eyebrow: 'Active Offers',
      heading: 'Valid Discounts for This Tool',
      subheading:
        'Only active, source-verified discounts valid today are shown. Expired offers are excluded at build time and hidden again on browser load.',
      viewAllCta: 'View all discounts',
      emptyTitle: 'No active verified discounts for this tool',
      emptyDescriptionTemplate:
        'As of {date}, there are 0 verified active offers registered for {tool}.',
      expiredHiddenTemplate: '{count} expired offer(s) hidden at runtime',
      card: {
        eligibilityLabel: 'Eligibility',
        regionsLabel: 'Regions',
        expiresLabel: 'Expires',
        lastVerifiedLabel: 'Last verified',
        ongoingLabel: 'Ongoing',
        expiresTodayLabel: 'Expires today',
        daysLeftTemplate: 'D-{days}',
        stackableLabel: 'Stackable',
        nonStackableLabel: 'Non-stackable',
        officialSourceCta: 'Official source',
        verifiedBadge: 'Verified',
        pendingBadge: 'Pending',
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
    },
    changeLog: {
      eyebrow: 'Audit Trail',
      heading: 'Recent Change Log',
      subheading:
        'Chronological history of pricing, limit, and verification status updates for this service.',
      lastVerifiedBadgePrefix: 'Last verified',
      officialSourceCta: 'Verify on official page',
      emptyNote: 'No change log entries recorded yet.',
    },
    otherTools: {
      heading: 'Compare Other Core AI Services',
      viewDetailsCta: 'View details',
      backToCompareCta: 'Back to 10-Axis Compare',
    },
  },
  ko: {
    meta: {
      titleTemplate: (toolName: string) =>
        KO_TOOL_META[toolName]?.title ?? `${toolName} 요금제·가격 | AI가격비교`,
      descriptionTemplate: (toolName: string) =>
        KO_TOOL_META[toolName]?.description ??
        `${toolName} 원화 실부담, 부가세, 숨은 사용 한도, 웹 앱 결제 차이와 할인 정보를 확인하세요.`,
    },
    breadcrumb: {
      home: '홈',
      compare: 'AI 비교',
      ariaLabel: '현재 위치',
    },
    hero: {
      eyebrow: '공식 요금 · 한도 상세 분석',
      categoryLabel: '분류',
      lastVerifiedLabel: '최종 확인일',
      verifiedBadge: '검증 완료',
      pendingBadge: '검증 예정',
      openInCalculatorCta: '실부담 계산기에서 열기',
      officialSiteCta: '공식 요금 페이지 방문',
      affiliateSiteCta: '공식 제휴 링크로 이동',
      officialSourceSecondaryLink: '일반 공식 출처 페이지',
      trafficOnlyNote:
        '제휴 수수료가 없는 일반 공식 링크입니다. 서비스 제공사의 공식 페이지로 직접 연결됩니다.',
      affiliateDisclosureAbove:
        '경제적 이해관계 고지 (미국 FTC / 대한민국 공정위 기준): 아래 버튼은 제휴 링크이며, 이를 통해 구독할 경우 당사가 일정 수수료를 받을 수 있습니다. (이용자 추가 부담 없음)',
      affiliateDisclosureBelow:
        '광고·제휴 안내: 제휴 여부와 무관하게 공식 가격, 숨은 한도, 검증 상태는 동일 기준으로 투명하게 표기합니다. 상단·보조 링크를 통해 일반 공식 페이지로 직접 이동할 수도 있습니다.',
    },
    pricing: {
      eyebrow: '요금제 및 세금',
      heading: '요금제별 공식 현지 가격 · 환율 환산가 표',
      subheading:
        '고정 공식 현지 가격(Web·iOS·Android)과 환율 기반 계산 추정가를 엄격히 분리해 표시하며, 모든 확인된 가격에 부가세(VAT) 포함 여부를 명시합니다.',
      regionSwitcherLabel: '결제 국가 선택',
      tableAriaLabel: '국가 및 플랫폼별 요금제 가격표',
      columns: {
        plan: '요금제',
        cycle: '결제 주기',
        web: 'Web (공식)',
        ios: 'iOS (공식)',
        android: 'Android (공식)',
        fxEstimateWeb: '환율 환산가 (Web)',
      },
      cycles: {
        monthly: '월간',
        annual: '연간',
      },
      badges: {
        officialLocal: '공식 현지 가격',
        fxEstimate: '환율 환산 추정',
        officialUsed: '공식 현지 가격 제공',
        vatIncluded: '부가세 포함',
        vatExcluded: '부가세 별도',
        usStateTaxExcluded: '주세 별도',
        vatPending: '부가세 확인 대기',
        pending: '검증 예정',
      },
      fxRateTemplate: '1 USD = {rate} {currency} (환율 기준일 {updatedAt})',
      vpnNoticeTitle: '중립 이용 안내 (VPN 우회 결제 미권장)',
      vpnNoticeBody:
        '국가별 가격 정보는 투명한 비교 목적이며, 국가 간 우회 결제(VPN 등)를 유도하지 않습니다. 타 지역 결제는 서비스 약관 위반 및 계정 정지 리스크가 있습니다.',
    },
    limits: {
      eyebrow: '사용 한도 분석',
      heading: '무료·유료 숨은 한도 및 API 손익분기점 메모',
      subheading:
        '공식 문서로 확인되지 않은 메시지 제한, 롤링 한도, 다운그레이드 기준은 임의로 추정하지 않고 검증 예정으로 유지합니다.',
      freeTitle: '무료 플랜 한도',
      freeHardCapLabel: '하드 캡 메모',
      paidTitle: '유료 · 숨은 한도',
      paidHiddenNoteLabel: '숨은 한도 메모',
      apiBreakevenTitle: 'API 손익분기점 메모',
      pendingText: '공식 출처 검증 대기 중입니다.',
    },
    specs: {
      eyebrow: '세부 사양 및 정책',
      heading: '컨텍스트 · 프라이버시 · 해지/환불 · 지역화',
      subheading:
        '구독 가격 외에 실사용과 기업 도입 시 꼭 확인해야 하는 4가지 핵심 기준입니다.',
      status: {
        yes: '지원',
        no: '미지원',
        pending: '검증 예정',
        verified: '검증 완료',
      },
      context: {
        title: '컨텍스트 · 파일 업로드',
        freeTokensLabel: '무료 컨텍스트 토큰',
        paidTokensLabel: '유료 컨텍스트 토큰',
        notesLabel: '업로드 · 컨텍스트 메모',
        tokensSuffix: '토큰',
        pendingNotes: '파일 업로드 제한 및 컨텍스트 세부 정책 검증 대기 중입니다.',
      },
      privacy: {
        title: '프라이버시 (학습 제외 · 기업 옵션)',
        optOutAvailableLabel: '학습 제외(Opt-out) 지원',
        defaultOptInLabel: '기본 학습 동의 여부',
        notesLabel: '기업 옵션 · 정책 메모',
        pendingNotes: '데이터 학습 제외 및 팀/엔터프라이즈 보호 옵션 검증 대기 중입니다.',
      },
      cancelRefund: {
        title: '해지 · 환불 난이도',
        ratingLabel: '난이도 등급',
        notesLabel: '정책 메모',
        pendingNotes: '셀프 해지 절차 및 환불 정책 검증 대기 중입니다.',
        ratings: {
          easy: '쉬움',
          moderate: '보통',
          hard: '어려움',
        },
      },
      localization: {
        title: '지역화 (한국어 · HWP · 법인카드)',
        koreanUiLabel: '한국어 UI',
        koreanQualityLabel: '한국어 품질 메모',
        hwpSupportLabel: 'HWP 파일 지원',
        corporateCardLabel: '한국 법인카드 결제',
        taxInvoiceLabel: '세금계산서 발행',
        pendingNote: '국내 실무·지역화 항목 검증 대기 중입니다.',
      },
    },
    discounts: {
      eyebrow: '유효 할인 목록',
      heading: '이 도구의 유효 검증 할인',
      subheading:
        '빌드 기준일과 브라우저 접속일 기준으로 만료되지 않고 공식 출처로 검증된 할인만 표시합니다.',
      viewAllCta: '전체 할인 허브 보기',
      emptyTitle: '현재 유효한 검증 할인이 없습니다',
      emptyDescriptionTemplate:
        '{date} 기준 {tool}에 등록된 유효 검증 할인은 0건입니다.',
      expiredHiddenTemplate: '런타임 기준 만료 {count}건 숨김 처리됨',
      card: {
        eligibilityLabel: '자격 요건',
        regionsLabel: '적용 지역',
        expiresLabel: '마감일',
        lastVerifiedLabel: '최종 확인일',
        ongoingLabel: '상시',
        expiresTodayLabel: '오늘 마감',
        daysLeftTemplate: 'D-{days}',
        stackableLabel: '중복 가능',
        nonStackableLabel: '단독 적용',
        officialSourceCta: '공식 출처',
        verifiedBadge: '검증 완료',
        pendingBadge: '검증 예정',
      },
      discountTypes: {
        student: '학생',
        educator: '교직원·연구자',
        nonprofit: '비영리',
        startup: '스타트업',
        telecom_kr: '국내 통신사',
        card_kr: 'AI 할인카드',
        regional: '지역 특화',
      },
    },
    changeLog: {
      eyebrow: '변경 이력',
      heading: '최근 변경 이력 (Change Log)',
      subheading:
        '요금제·한도·검증 상태의 변경 내역을 최신순으로 투명하게 기록합니다.',
      lastVerifiedBadgePrefix: '최종 확인일',
      officialSourceCta: '공식 페이지에서 확인',
      emptyNote: '아직 기록된 변경 이력이 없습니다.',
    },
    otherTools: {
      heading: '다른 핵심 AI 도구 비교',
      viewDetailsCta: '상세 보기',
      backToCompareCta: '10축 비교표로 돌아가기',
    },
  },
};

export function getToolsTranslations(locale: Locale): ToolsTranslations {
  return TOOLS_DICTIONARY[locale];
}
