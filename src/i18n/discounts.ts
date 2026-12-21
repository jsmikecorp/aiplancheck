import type { Discount } from '../schemas/discount';
import type { RegionCode } from '../schemas/fx';
import type { Locale } from './common';

export const DISCOUNT_FILTER_TABS = [
  'all',
  'student',
  'educator',
  'nonprofit',
  'startup',
  'kr_partner',
  'regional',
] as const;

export type DiscountFilterTabKey = (typeof DISCOUNT_FILTER_TABS)[number];

export const DISCOUNT_SORT_MODES = ['expiring_soon', 'by_tool'] as const;
export type DiscountSortMode = (typeof DISCOUNT_SORT_MODES)[number];

export const KR_LOCAL_CHANNELS = [
  'skt_t_universe',
  'kt_content_pay',
  'lgu_udok',
  'ai_cards',
] as const;

export type KrLocalChannelKey = (typeof KR_LOCAL_CHANNELS)[number];

export interface DiscountFilterTabMeta {
  label: string;
  hint: string;
}

export interface KrChannelMeta {
  title: string;
  category: 'telecom_kr' | 'card_kr';
  categoryLabel: string;
  description: string;
}

export interface DiscountsTranslations {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    home: string;
    discounts: string;
    ariaLabel: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    jumpDirectory: string;
    jumpKorean: string;
    jumpRegional: string;
    dualExpiryNote: string;
  };
  directory: {
    eyebrow: string;
    heading: string;
    subheading: string;
    tabsAriaLabel: string;
    tabs: Record<DiscountFilterTabKey, DiscountFilterTabMeta>;
    sortLabel: string;
    sortOptions: Record<DiscountSortMode, string>;
    buildDateLabel: string;
    runtimeDateLabel: string;
    expiredHiddenTemplate: string;
    resultCountTemplate: string;
    globalEmptyTitle: string;
    globalEmptyDescriptionTemplate: string;
    globalEmptyHint: string;
    filteredEmptyTitle: string;
    filteredEmptyDescription: string;
    resetFilterLabel: string;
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
      viewToolDetailsCta: string;
      verifiedBadge: string;
      pendingBadge: string;
    };
    discountTypes: Record<Discount['type'], string>;
  };
  koreanSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    pendingBadge: string;
    activeCountTemplate: string;
    pendingCountTemplate: string;
    channelEmptyNote: string;
    offersHeading: string;
    offersEmptyTitle: string;
    offersEmptyDescription: string;
    channels: Record<KrLocalChannelKey, KrChannelMeta>;
  };
  regionalSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    tableAriaLabel: string;
    columns: {
      service: string;
      plan: string;
      regions: Record<RegionCode, string>;
    };
    badges: {
      officialLocal: string;
      fxEstimate: string;
      vatIncluded: string;
      vatExcluded: string;
      usStateTaxExcluded: string;
      vatPending: string;
      pending: string;
    };
    fxNoteLabel: string;
    fxUpdatedPrefix: string;
    vpnNoticeTitle: string;
    vpnNoticeBody: string;
    viewToolDetailsCta: string;
  };
}

export const DISCOUNTS_DICTIONARY: Record<Locale, DiscountsTranslations> = {
  en: {
    meta: {
      title: 'Verified AI Discounts, KR Perks & Regional Pricing — aiplancheck',
      description:
        'Browse active verified discounts for ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, Grok, and Midjourney across student, educator, nonprofit, startup, Korean telecom/card, and regional tiers. No VPN bypasses promoted.',
    },
    breadcrumb: {
      home: 'Home',
      discounts: 'Discounts',
      ariaLabel: 'Breadcrumb',
    },
    hero: {
      eyebrow: 'Verified Eligibility Hub',
      heading: 'AI Subscription Discounts, Local Perks & Regional Official Prices',
      subheading:
        'Filter verified discounts by eligibility tier, track Korean telecom and card benefits separately, and compare official US, KR, EU, and JP list prices with transparent VAT labeling.',
      jumpDirectory: 'Browse Discount Directory',
      jumpKorean: 'Korean Telecom & Card Perks',
      jumpRegional: 'Regional Official Prices',
      dualExpiryNote:
        'Dual expiration protection: expired offers are excluded at build time AND hidden automatically on browser load using today’s local date (YYYY-MM-DD).',
    },
    directory: {
      eyebrow: 'Filterable Directory',
      heading: 'Active Verified Discounts',
      subheading:
        'Switch eligibility tiers below. Default sorting puts soonest-expiring promotions first and ongoing discounts last.',
      tabsAriaLabel: 'Filter discounts by eligibility tier',
      tabs: {
        all: {
          label: 'All',
          hint: 'All active verified discounts across every eligibility tier.',
        },
        student: {
          label: 'Student',
          hint: 'SheerID, university email verification, and GitHub Student Developer Pack offers.',
        },
        educator: {
          label: 'Educator & Researcher',
          hint: 'Verified faculty, teacher, and academic researcher programs.',
        },
        nonprofit: {
          label: 'Nonprofit',
          hint: 'Registered nonprofit and charitable organization discounts.',
        },
        startup: {
          label: 'Startup API Credits',
          hint: 'Official startup programs and cloud/API credit grants.',
        },
        kr_partner: {
          label: 'KR Telecom & AI Cards',
          hint: 'SKT T-Universe, KT Content Pay, LG U+ Udok, and Korean AI discount cards.',
        },
        regional: {
          label: 'Regional',
          hint: 'Official country- or region-specific promotions (no VPN bypasses).',
        },
      },
      sortLabel: 'Sort by',
      sortOptions: {
        expiring_soon: 'Expiring soon (ongoing last)',
        by_tool: 'By AI tool',
      },
      buildDateLabel: 'Build check',
      runtimeDateLabel: 'Browser check',
      expiredHiddenTemplate: '{count} expired offer(s) hidden at runtime',
      resultCountTemplate: 'Showing {shown} active offer(s)',
      globalEmptyTitle: 'No active verified discounts published yet',
      globalEmptyDescriptionTemplate:
        'As of {date}, there are 0 verified active offers in our discount database.',
      globalEmptyHint:
        'We never list unverified coupon codes or guessed expiration dates. Verified student, educator, nonprofit, startup, Korean telecom/card, and regional promotions appear here automatically once confirmed.',
      filteredEmptyTitle: 'No active offers match this tier',
      filteredEmptyDescription:
        'There are currently no verified, unexpired discounts in the selected category. Try switching to All or check back after the next verification cycle.',
      resetFilterLabel: 'Show all tiers',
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
        viewToolDetailsCta: 'Tool details',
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
    koreanSection: {
      eyebrow: 'Korea Local Perks',
      heading: 'Korean Telecom Bundles & AI Discount Cards',
      subheading:
        'Dedicated tracker for South Korea–specific subscription bundles and card rebates. Unverified rates remain transparently marked as Pending without guesswork.',
      pendingBadge: 'Pending verification',
      activeCountTemplate: '{count} active offer(s)',
      pendingCountTemplate: '{count} pending check',
      channelEmptyNote:
        'No verified active promotion is registered for this channel yet. Only official source-confirmed offers are published.',
      offersHeading: 'Korean Telecom & Card Partner Offers',
      offersEmptyTitle: 'No active verified Korean partner offers right now',
      offersEmptyDescription:
        'Check official SKT T-Universe, KT Content Pay, LG U+ Udok, and card issuer notices directly until verified entries are added.',
      channels: {
        skt_t_universe: {
          title: 'SKT T-Universe',
          category: 'telecom_kr',
          categoryLabel: 'KR Telecom',
          description:
            'Tracks official SK Telecom T-Universe subscription bundle promotions and eligible AI partner perks.',
        },
        kt_content_pay: {
          title: 'KT Content Pay',
          category: 'telecom_kr',
          categoryLabel: 'KR Telecom',
          description:
            'Tracks official KT carrier-billing and Content Pay partner offers for AI subscriptions.',
        },
        lgu_udok: {
          title: 'LG U+ Udok',
          category: 'telecom_kr',
          categoryLabel: 'KR Telecom',
          description:
            'Tracks official LG U+ Udok subscription platform packages and AI tool add-on discounts.',
        },
        ai_cards: {
          title: 'Korean AI Discount Cards',
          category: 'card_kr',
          categoryLabel: 'KR Card',
          description:
            'Tracks verified domestic credit/check card rebates and recurring billing discounts for AI services.',
        },
      },
    },
    regionalSection: {
      eyebrow: 'Global List Prices',
      heading: 'Official Regional Pricing Comparison (US | KR | EU | JP)',
      subheading:
        'Compares official local web list prices, currency, and VAT inclusion status across four regions. FX estimates are strictly separated and never replace official local price fields.',
      tableAriaLabel: 'Official regional pricing comparison table',
      columns: {
        service: 'Service',
        plan: 'Representative Plan',
        regions: {
          US: 'US (USD)',
          KR: 'KR (KRW)',
          EU: 'EU (EUR)',
          JP: 'JP (JPY)',
        },
      },
      badges: {
        officialLocal: 'Official local',
        fxEstimate: 'FX estimate',
        vatIncluded: 'VAT incl.',
        vatExcluded: 'VAT excl.',
        usStateTaxExcluded: 'State tax excl.',
        vatPending: 'VAT pending',
        pending: 'Pending',
      },
      fxNoteLabel: 'FX fallback:',
      fxUpdatedPrefix: 'FX updated',
      vpnNoticeTitle: 'Neutral Policy Notice (No VPN Bypass)',
      vpnNoticeBody:
        'Notice: This regional official pricing comparison is provided strictly for transparency. We do not encourage cross-region payment bypasses (such as VPNs); purchasing from another region may violate Terms of Service and carries a risk of account suspension.',
      viewToolDetailsCta: 'Details',
    },
  },
  ko: {
    meta: {
      title: '검증된 AI 할인 허브 · 한국 통신사/카드 혜택 · 국가별 정가 비교 — aiplancheck',
      description:
        '학생(SheerID·대학·GitHub 학생팩), 교직원·연구자, 비영리, 스타트업 API 크레딧, SKT T우주·KT 콘텐츠페이·LG U+ 유독·AI 할인카드, 지역 특화 할인을 한곳에서 확인하세요. VPN 우회 결제를 유도하지 않습니다.',
    },
    breadcrumb: {
      home: '홈',
      discounts: '할인 정보',
      ariaLabel: '현재 위치',
    },
    hero: {
      eyebrow: '검증된 할인 혜택 허브',
      heading: 'AI 구독 할인 · 한국 특화 제휴 · 국가별 공식 가격 비교',
      subheading:
        '자격 계층별 공식 할인을 필터링하고, 국내 통신사·AI 할인카드 혜택을 별도 섹션으로 확인하며, 미국·한국·유럽·일본의 공식 정가와 VAT 포함 여부를 투명하게 비교하세요.',
      jumpDirectory: '할인 목록 보기',
      jumpKorean: '한국 통신사 · 카드 특화',
      jumpRegional: '국가별 공식 가격 비교',
      dualExpiryNote:
        '이중 만료 방어 적용: 빌드 시점 필터링에 더해 브라우저 로드 시 오늘 날짜(YYYY-MM-DD) 기준으로 만료일이 지난 카드를 즉시 숨깁니다.',
    },
    directory: {
      eyebrow: '계층별 필터링',
      heading: '유효 검증 할인 목록',
      subheading:
        '자격 계층별 탭과 정렬 옵션을 전환해 적용 가능한 혜택을 확인하세요. 기본 정렬은 마감 임박순(상시 할인은 후순위)입니다.',
      tabsAriaLabel: '할인 자격 계층 필터 탭',
      tabs: {
        all: {
          label: '전체',
          hint: '모든 자격 계층의 유효 검증 할인을 모아 봅니다.',
        },
        student: {
          label: '학생',
          hint: 'SheerID, 대학 이메일 인증, GitHub 학생팩 등 학생 대상 혜택입니다.',
        },
        educator: {
          label: '교직원·연구자',
          hint: '공식 교원·교직원 및 학술 연구자 대상 프로그램입니다.',
        },
        nonprofit: {
          label: '비영리',
          hint: '공식 등록 비영리 단체·기관 대상 할인 프로그램입니다.',
        },
        startup: {
          label: '스타트업 API 크레딧',
          hint: '스타트업 프로그램 및 API·클라우드 크레딧 지원 혜택입니다.',
        },
        kr_partner: {
          label: '한국 통신사·AI 할인카드',
          hint: 'SKT T우주·KT 콘텐츠페이·LG U+ 유독 및 국내 AI 할인카드 혜택입니다.',
        },
        regional: {
          label: '지역 특화',
          hint: '특정 국가·지역 거주자 대상 공식 프로모션입니다(VPN 우회 제외).',
        },
      },
      sortLabel: '정렬',
      sortOptions: {
        expiring_soon: '마감 임박순 (상시 후순위)',
        by_tool: '도구별',
      },
      buildDateLabel: '빌드 검증일',
      runtimeDateLabel: '브라우저 확인일',
      expiredHiddenTemplate: '런타임 기준 만료 {count}건 숨김 처리됨',
      resultCountTemplate: '유효 할인 {shown}건 표시',
      globalEmptyTitle: '현재 등록된 유효 검증 할인이 없습니다',
      globalEmptyDescriptionTemplate:
        '{date} 기준 데이터베이스에 등록된 유효 할인 건수는 0건입니다.',
      globalEmptyHint:
        '미확인 프로모션 코드나 추측성 마감일은 절대 게시하지 않습니다. 학생·교직원·비영리·스타트업·국내 통신사/카드·지역 특화 혜택은 공식 출처 검증 후 즉시 반영됩니다.',
      filteredEmptyTitle: '선택한 계층에 유효한 할인이 없습니다',
      filteredEmptyDescription:
        '현재 선택한 조건에 해당하는 만료 전 검증 할인이 없습니다. 전체 탭으로 전환하거나 다음 검증 업데이트를 확인해 주세요.',
      resetFilterLabel: '전체 보기',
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
        viewToolDetailsCta: '도구 상세',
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
    koreanSection: {
      eyebrow: '대한민국 지역 특화',
      heading: '한국 통신사(SKT·KT·LG U+) · AI 할인카드',
      subheading:
        '국내 이용자를 위한 통신사 구독 번들과 AI 특화 카드 혜택을 별도로 추적합니다. 공식 확인 전 수치는 추측하지 않고 검증 예정으로 표기합니다.',
      pendingBadge: '검증 예정',
      activeCountTemplate: '유효 혜택 {count}건',
      pendingCountTemplate: '검증 대기 {count}건',
      channelEmptyNote:
        '현재 이 채널에 공식 검증된 유효 혜택이 등록되지 않았습니다. 확인 전 임의 할인율이나 조건은 기재하지 않습니다.',
      offersHeading: '국내 통신사 · 카드 제휴 현황 (검증 완료 · 확인 대기)',
      offersEmptyTitle: '현재 등록된 국내 통신사·카드 검증 할인이 없습니다',
      offersEmptyDescription:
        '공식 검증 데이터가 등록되기 전까지는 SKT T우주, KT 콘텐츠페이, LG U+ 유독 및 각 카드사의 공식 공지를 직접 확인해 주세요.',
      channels: {
        skt_t_universe: {
          title: 'SKT T우주',
          category: 'telecom_kr',
          categoryLabel: '국내 통신사',
          description:
            'SK텔레콤 T우주 구독 패키지 및 제휴 AI 서비스 공식 할인 여부를 추적합니다.',
        },
        kt_content_pay: {
          title: 'KT 콘텐츠페이',
          category: 'telecom_kr',
          categoryLabel: '국내 통신사',
          description:
            'KT 통신사 결제·콘텐츠페이 연계 AI 구독 프로모션 여부를 추적합니다.',
        },
        lgu_udok: {
          title: 'LG U+ 유독',
          category: 'telecom_kr',
          categoryLabel: '국내 통신사',
          description:
            'LG U+ 유독 구독 플랫폼의 AI 서비스 결합·할인 구성 여부를 추적합니다.',
        },
        ai_cards: {
          title: 'AI 할인카드',
          category: 'card_kr',
          categoryLabel: 'AI 할인카드',
          description:
            '국내 신용·체크카드의 AI 구독 정기결제 청구 할인·적립 혜택을 추적합니다.',
        },
      },
    },
    regionalSection: {
      eyebrow: '국가별 공식 정가',
      heading: '국가별 공식 가격 비교표 (US | KR | EU | JP)',
      subheading:
        '주요 4개 지역의 공식 웹 정가, 통화, 부가세(VAT) 포함 여부를 나란히 비교합니다. 공식 현지 가격과 환율 환산 추정가는 엄격히 분리해 표시합니다.',
      tableAriaLabel: '국가별 공식 가격 비교표',
      columns: {
        service: '서비스',
        plan: '대표 플랜',
        regions: {
          US: '미국 (USD)',
          KR: '한국 (KRW)',
          EU: '유럽 (EUR)',
          JP: '일본 (JPY)',
        },
      },
      badges: {
        officialLocal: '공식 현지 가격',
        fxEstimate: '환율 환산 추정',
        vatIncluded: '부가세 포함',
        vatExcluded: '부가세 별도',
        usStateTaxExcluded: '주세 별도',
        vatPending: '부가세 확인 대기',
        pending: '검증 예정',
      },
      fxNoteLabel: '환율 참고:',
      fxUpdatedPrefix: '환율 기준일',
      vpnNoticeTitle: '중립 이용 안내 (VPN 우회 결제 미권장)',
      vpnNoticeBody:
        '안내: 국가별 공식 가격 비교표는 투명한 정보 제공 목적이며, 국가 간 우회 결제(VPN 등)를 유도하지 않습니다. 타 지역 결제는 서비스 약관 위반 및 계정 정지 리스크가 있습니다.',
      viewToolDetailsCta: '상세',
    },
  },
};

export function getDiscountsTranslations(locale: Locale): DiscountsTranslations {
  return DISCOUNTS_DICTIONARY[locale];
}
