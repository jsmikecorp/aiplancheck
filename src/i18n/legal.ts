import type { FooterKey, Locale } from './common';

export type LegalPageKey = FooterKey;

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalPageContent {
  meta: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  lead: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

export interface LegalChromeTranslations {
  breadcrumb: {
    ariaLabel: string;
    home: string;
  };
  lastUpdatedLabel: string;
  tocHeading: string;
  tocAriaLabel: string;
  relatedHeading: string;
  relatedNavAria: string;
  affiliateTable: {
    heading: string;
    subheading: string;
    columns: {
      service: string;
      monetizationType: string;
      status: string;
    };
    trafficOnlyLabel: string;
    affiliateLabel: string;
    verifiedLabel: string;
    pendingLabel: string;
    footnote: string;
  };
  privacyCmpBox: {
    badge: string;
    heading: string;
    body: string;
  };
  contactCard: {
    badge: string;
    heading: string;
    emailPlaceholder: string;
    note: string;
    changelogLinkLabel: string;
  };
}

export interface LegalLocaleDictionary {
  chrome: LegalChromeTranslations;
  pages: Record<LegalPageKey, LegalPageContent>;
}

const LEGAL_LAST_UPDATED = '2026-12-20';

const LEGAL_DICTIONARY: Record<Locale, LegalLocaleDictionary> = {
  en: {
    chrome: {
      breadcrumb: {
        ariaLabel: 'Breadcrumb',
        home: 'Home',
      },
      lastUpdatedLabel: 'Last updated',
      tocHeading: 'Sections',
      tocAriaLabel: 'Page sections',
      relatedHeading: 'Other Trust & Policy Pages',
      relatedNavAria: 'Policy pages navigation',
      affiliateTable: {
        heading: 'Current Monetization Status by Listed Service',
        subheading:
          'Generated directly from src/data/tools.json (SSOT). Big-3 and core assistants marked traffic_only carry no affiliate links.',
        columns: {
          service: 'Service',
          monetizationType: 'Link Type',
          status: 'Data Status',
        },
        trafficOnlyLabel: 'No affiliate (traffic_only)',
        affiliateLabel: 'Affiliate disclosed',
        verifiedLabel: 'Verified',
        pendingLabel: 'Pending',
        footnote:
          'If a service status ever changes to affiliate, this table and the corresponding tool page will display full FTC and KFTC disclosures.',
      },
      privacyCmpBox: {
        badge: 'EU / EEA / UK Advertising Consent',
        heading: 'Google-Certified Ad Consent Service (Funding Choices)',
        body: 'In the future, we plan to provide EU/EEA/UK visitors with a Google-certified consent service before Google AdSense loads, so they can make their choices before personalized ads are served.',
      },
      contactCard: {
        badge: 'Direct Contact',
        heading: 'Direct Inquiry Channel',
        emailPlaceholder: 'jsmikecorp@gmail.com',
        note: 'For pricing corrections, official discount tips, or general inquiries, email jsmikecorp@gmail.com with primary-source URLs whenever possible.',
        changelogLinkLabel: 'View recent verification changelog',
      },
    },
    pages: {
      about: {
        meta: {
          title: 'About & Verification Methodology — AIPlanCheck',
          description:
            'Purpose, primary-source verification methodology, official vs. FX price separation, and weekly/daily review schedule for aiplancheck.',
        },
        eyebrow: 'About the Platform',
        heading: 'About AIPlanCheck',
        lead: 'An independent static reference built to compare official AI subscription prices, hidden usage limits, tax handling, and verified eligibility discounts without guesswork.',
        lastUpdated: '2027-01-02',
        sections: [
          {
            id: 'purpose',
            heading: '1. Platform Purpose',
            paragraphs: [
              'AI subscription pages frequently scatter billing details across web checkout screens, mobile app stores, help-center articles, and regional tax notices. aiplancheck consolidates those primary facts into a clean, bilingual (EN/KO) static site.',
              'We publish strictly factual comparisons built from a single validated JSON data source so readers can evaluate effective net costs transparently.',
            ],
          },
          {
            id: 'methodology',
            heading: '2. Primary-Source Verification Methodology',
            paragraphs: [
              'Every pricing, limit, and discount field in our database is validated at build time using strict Zod schemas. If an official value cannot be confirmed directly from a first-party source, we record it as null / Pending rather than guessing.',
            ],
            bullets: [
              'Official local prices vs. FX estimates: Vendor-published local prices (official_local_prices) are strictly separated from exchange-rate estimates (fx_converted_prices).',
              'VAT double-calculation guard: Every price entry explicitly tracks vat_included status before tax calculations run.',
              'Hidden limits and terms: Rolling message caps, context windows, opt-out privacy terms, and refund difficulty are documented separately from headline marketing prices.',
              'No fabricated figures: Unverified fields stay visibly flagged as Pending until confirmed.',
            ],
          },
          {
            id: 'cadence',
            heading: '3. Weekly & Daily Review Cadence',
            paragraphs: [
              'Because AI pricing and promotional eligibility can change without prior notice, verification follows a structured review schedule:',
            ],
            bullets: [
              'Weekly check: Review official pricing pages, web vs. mobile app store fees, usage limits, and privacy/refund terms for tracked tools.',
              'Daily check: Audit active and expiring-soon discounts, removing expired offers automatically at build time.',
              'Public audit trail: Every confirmed update and verification timestamp is recorded in the Changelog.',
            ],
          },
          {
            id: 'ai-disclosure',
            heading: "4. AI Use Disclosure",
            paragraphs: [
              "AIPlanCheck lists AI subscription services, but the site itself does not call a generative AI service while you use it. Price comparisons, calculators, and the three-step finder use data collected from official vendor pricing sources and the site's own calculation rules.",
              "Guide and article text may be drafted with the help of AI tools and is reviewed by the site operator before publication.",
              "This content is for reference only and does not constitute financial, medical, or legal advice. Please check the official vendor page for current prices and terms before subscribing.",
            ],
          },
        ],
      },
      privacy: {
        meta: {
          title: 'Privacy Policy — AIPlanCheck',
          description:
            'How aiplancheck handles static-site data, cookies, Google AdSense advertising readiness, and EU/EEA/UK CMP consent management.',
        },
        eyebrow: 'Privacy & Cookies',
        heading: 'Privacy Policy',
        lead: 'aiplancheck serves prebuilt web pages. We do not require accounts, store user payment details, or run server-side databases that build profiles of users.',
        lastUpdated: '2026-12-29',
        sections: [
          {
            id: 'data-collected',
            heading: '1. Information We Collect',
            paragraphs: [
              'Browsing comparison tables, guides, or calculators does not require registration or personal information. Calculator selections run entirely inside your browser.',
              'If you email us regarding an error report or inquiry, we process only the email address and message content you choose to send in order to reply.',
            ],
          },
          {
            id: 'cookies-storage',
            heading: '2. Cookies & Local Browser Behavior',
            paragraphs: [
              'Our core site does not automatically redirect you based on your location or browser language and does not set cross-site tracking cookies for language selection.',
              'Your hosting provider may maintain minimal standard server access logs (such as IP address, timestamp, and requested URL) strictly for security and operational reliability.',
            ],
          },
          {
            id: 'adsense-cmp',
            heading: '3. Google AdSense & EU Advertising Consent Management',
            paragraphs: [
              'When Google AdSense is enabled in production, Google and its third-party advertising vendors may use cookies or local identifiers to serve ads based on prior visits to this site or other websites, subject to your consent choices.',
              'Before any AdSense script executes for visitors in the European Union (EU), European Economic Area (EEA), or United Kingdom (UK), a Google-certified advertising consent management service (Funding Choices) will be introduced on this site.',
            ],
            bullets: [
              'EU/EEA/UK visitors can accept, reject, or manage ad personalization preferences directly via the consent prompt when this service is active.',
              'Users worldwide may manage Google ad personalization settings through their Google Ads Settings account page.',
            ],
          },
          {
            id: 'external-links',
            heading: '4. External Links & Policy Updates',
            paragraphs: [
              'Official vendor sites and third-party checkout pages operate under their own privacy policies. We recommend reviewing those policies before submitting payment or account information.',
              'Updates to this policy will be reflected on this page with an updated revision date.',
            ],
          },
        ],
      },
      affiliateDisclosure: {
        meta: {
          title: 'Affiliate Disclosure — AIPlanCheck',
          description:
            'US FTC and South Korea KFTC economic-relationship disclosure, editorial independence policy, and current non-affiliate transparency status for listed AI tools.',
        },
        eyebrow: 'Transparency & Ethics',
        heading: 'Affiliate Disclosure',
        lead: 'This page explains how aiplancheck handles monetization links in compliance with U.S. FTC guidelines (16 CFR Part 255) and South Korea KFTC endorsement disclosure standards.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'standards',
            heading: '1. FTC & KFTC Economic-Relationship Disclosure',
            paragraphs: [
              'If a link on this site is an affiliate link, clicking it and completing an eligible purchase may earn aiplancheck a commission at no additional cost to you.',
              'Whenever a tool is configured with monetization_type: "affiliate", clear economic-relationship disclosure text appears directly alongside the link in plain language, matching both U.S. Federal Trade Commission (FTC) and Korea Fair Trade Commission (KFTC) requirements.',
            ],
          },
          {
            id: 'big-three',
            heading: '2. Big-3 & Core Tools Non-Affiliate Transparency',
            paragraphs: [
              'Major consumer AI subscriptions—including the core assistants tracked in our database—are currently listed as traffic_only with no affiliate link (affiliate_url: null).',
              'Links to those services go straight to their official pricing or product pages so comparisons remain neutral and uninfluenced by commission rates.',
            ],
          },
          {
            id: 'independence',
            heading: '3. Editorial Independence',
            paragraphs: [
              'Commercial relationships never alter effective-cost calculations, VAT handling, verification status badges, or the ordering of comparison tables. Unverified figures remain labeled Pending regardless of link type.',
            ],
          },
        ],
      },
      terms: {
        meta: {
          title: 'Terms of Service — AIPlanCheck',
          description:
            'Informational-only terms, pricing volatility disclaimer, and neutral notice regarding VPN regional billing risks and external Terms of Service.',
        },
        eyebrow: 'Terms & Disclaimers',
        heading: 'Terms of Service',
        lead: 'By using aiplancheck, you agree to treat the information on this site as an independent reference rather than a binding price quote or legal advice.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'informational',
            heading: '1. Informational Purpose Only',
            paragraphs: [
              'aiplancheck provides structured comparisons of publicly available subscription terms, tax indicators, usage limits, and verified discount programs for informational purposes only.',
              'We are not affiliated with, endorsed by, or acting as a reseller for any listed AI provider unless explicitly stated in our Affiliate Disclosure.',
            ],
          },
          {
            id: 'volatility',
            heading: '2. Pricing Volatility & Disclaimer of Warranties',
            paragraphs: [
              'AI subscription prices, rolling usage limits, exchange rates, tax rules, and promotional expiration dates change frequently. While we verify entries periodically, the site is provided "as is" without warranty of real-time accuracy or completeness.',
              'Always verify the final billing currency, tax amount, renewal cycle, and refund terms on the vendor’s official checkout screen before completing any payment.',
            ],
          },
          {
            id: 'vpn-risk',
            heading: '3. Regional Pricing & VPN Bypass Non-Endorsement',
            paragraphs: [
              'Regional price comparisons across US, KR, EU, and JP are presented strictly for market transparency and legitimate residents or travelers checking their own billing region.',
              'aiplancheck does not promote, instruct, or encourage using VPNs, proxy services, or inaccurate billing addresses to purchase subscriptions at another country’s local rate. Doing so may violate the provider’s Terms of Service and can result in payment rejection, plan cancellation, or account suspension.',
            ],
          },
          {
            id: 'changes',
            heading: '4. External Links & Revisions',
            paragraphs: [
              'We are not responsible for third-party websites, checkout experiences, or service outages. These terms may be updated as the platform evolves; the revision date at the top of this page marks the latest version.',
            ],
          },
        ],
      },
      contact: {
        meta: {
          title: 'Contact & Error Reports — AIPlanCheck',
          description:
            'Report pricing or hidden-limit inaccuracies, submit verified official AI discounts, or send general inquiries to aiplancheck.',
        },
        eyebrow: 'Get in Touch',
        heading: 'Contact',
        lead: 'Found an outdated price, a VAT mismatch, a newly documented usage limit, or an active official discount? Help keep the database accurate.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'report-types',
            heading: '1. What You Can Contact Us About',
            paragraphs: [
              'We welcome factual submissions backed by first-party official links or redacted billing receipts.',
            ],
            bullets: [
              'Pricing & VAT error reports: Changes to official local web/iOS/Android prices or tax-inclusion flags.',
              'Hidden usage limits: Newly documented rolling caps, model fallbacks, context limits, or cancellation policy changes.',
              'Official discount submissions: Active student, educator, nonprofit, startup, or regional partner promotions with an official source URL and expiration date.',
              'General, privacy, or partnership inquiries: Questions regarding disclosures, corrections, or site policies.',
            ],
          },
          {
            id: 'helpful-details',
            heading: '2. Helpful Details to Include',
            paragraphs: [
              'To speed up verification against our build-time schema rules, please include:',
            ],
            bullets: [
              'Service name and plan tier (for example, monthly vs. annual).',
              'Billing region and platform (US/KR/EU/JP and Web/iOS/Android).',
              'Direct URL to the official pricing page, help article, or promotion terms.',
              'Observation date and whether displayed amounts include or exclude VAT/state tax.',
            ],
          },
          {
            id: 'privacy-reminder',
            heading: '3. Redaction Reminder',
            paragraphs: [
              'Never send passwords, full payment card numbers, government IDs, or unredacted personal invoices. Remove sensitive fields before sharing any supporting capture.',
            ],
          },
        ],
      },
    },
  },
  ko: {
    chrome: {
      breadcrumb: {
        ariaLabel: '현재 위치',
        home: '홈',
      },
      lastUpdatedLabel: '최종 수정일',
      tocHeading: '문서 항목',
      tocAriaLabel: '페이지 목차',
      relatedHeading: '다른 신뢰 · 정책 페이지',
      relatedNavAria: '정책 및 안내 페이지 이동',
      affiliateTable: {
        heading: '등록 서비스별 제휴 링크 현황',
        subheading:
          'src/data/tools.json(SSOT)에서 실시간으로 읽어온 현황입니다. 빅3 등 traffic_only 항목에는 제휴 링크가 포함되지 않습니다.',
        columns: {
          service: '서비스',
          monetizationType: '링크 유형',
          status: '데이터 상태',
        },
        trafficOnlyLabel: '무제휴 (traffic_only)',
        affiliateLabel: '제휴 링크 고지 대상',
        verifiedLabel: '검증 완료',
        pendingLabel: '검증 예정',
        footnote:
          '추후 특정 서비스가 제휴(affiliate)로 전환될 경우 본 표와 해당 도구 상세 페이지 상·하단에 FTC 및 공정위 기준 고지 문구가 함께 노출됩니다.',
      },
      privacyCmpBox: {
        badge: 'EU / EEA / UK 광고 동의 안내',
        heading: 'Google 인증 광고 동의 서비스 (Funding Choices)',
        body: '향후 광고를 제공할 때에는 Google AdSense가 로드되기 전에 EU/EEA/UK 방문자를 위한 Google 인증 동의 서비스를 도입하여, 적법한 동의 절차를 거칠 수 있도록 할 예정입니다.',
      },
      contactCard: {
        badge: '공식 문의 이메일',
        heading: '문의 및 제보 채널',
        emailPlaceholder: 'jsmikecorp@gmail.com',
        note: '가격·한도 오류 제보, 공식 할인 제보 및 일반 문의는 가능하면 1차 공식 출처 URL과 함께 jsmikecorp@gmail.com으로 보내주세요.',
        changelogLinkLabel: '최근 검증 업데이트 로그 보기',
      },
    },
    pages: {
      about: {
        meta: {
          title: '소개 및 검증 방법론 | AI가격비교',
          description:
            'aiplancheck의 운영 목적, 1차 공식 출처 검증 방법론, 공식 현지 가격·환율 추정가 분리 원칙 및 주간·일간 점검 정책을 안내합니다.',
        },
        eyebrow: '플랫폼 소개',
        heading: 'AI가격비교 소개',
        lead: '추측성 수치를 배제하고 공식 AI 구독 가격, 숨은 사용량 한도, 부가세 포함 여부 및 검증된 할인 혜택을 투명하게 비교하는 정적(SSG) 정보 플랫폼입니다.',
        lastUpdated: '2027-01-02',
        sections: [
          {
            id: 'purpose',
            heading: '1. 운영 목적',
            paragraphs: [
              'AI 구독 요금 정보는 웹 결제 화면, 모바일 앱스토어, 공식 도움말 문서, 국가별 세금 안내에 흩어져 있어 실제 월 부담액을 비교하기 어렵습니다. aiplancheck는 이 정보를 영어·한국어 이중 언어 구조의 가벼운 정적 사이트로 정리합니다.',
              '모든 비교 화면과 계산기는 검증된 단일 JSON 데이터 출처(SSOT)를 기준으로 생성되어 중복 하드코딩과 정보 불일치를 최소화합니다.',
            ],
          },
          {
            id: 'methodology',
            heading: '2. 1차 공식 출처 검증 방법론',
            paragraphs: [
              '모든 요금, 한도, 할인, 환율 데이터는 빌드 시점마다 Zod 스키마 검증을 거칩니다. 1차 공식 출처로 직접 확인되지 않은 값은 임의로 추정하지 않고 null 또는 검증 예정(pending)으로 유지합니다.',
            ],
            bullets: [
              '공식 현지 가격과 환율 추정가 분리: 사업자가 고지한 공식 현지 가격(official_local_prices)과 환율 기반 계산 가격(fx_converted_prices)을 구조와 화면 모두에서 엄격히 분리합니다.',
              '부가세 이중 계산 방지: 모든 가격 항목마다 vat_included 여부를 명시하고 계산 로직에서 이를 참조합니다.',
              '숨은 한도 분리 기록: 롤링 메시지 한도, 컨텍스트 길이, 데이터 학습 거부(Opt-out), 해지·환불 난이도를 기본 월 요금과 함께 제공합니다.',
              '임의 수치 금지: 미확인 항목은 추측 대신 검증 예정 배지로 투명하게 노출합니다.',
            ],
          },
          {
            id: 'cadence',
            heading: '3. 주간 · 일간 점검 정책',
            paragraphs: [
              '요금제와 프로모션 조건은 예고 없이 변경될 수 있으므로 아래와 같은 주기로 점검합니다.',
            ],
            bullets: [
              '주간 점검: 추적 대상 도구의 공식 가격 페이지, 웹·앱스토어 결제 차이, 사용량 한도 및 개인정보·환불 약관 변동 여부를 확인합니다.',
              '일간 점검: 진행 중이거나 마감이 임박한 할인 혜택을 점검하고 만료된 항목은 빌드 기준일 기준으로 자동 제외합니다.',
              '변경 이력 공개: 확인된 변경 내역과 최종 검증일은 변경 이력(Changelog) 페이지에 날짜 역순으로 기록합니다.',
            ],
          },
          {
            id: 'ai-disclosure',
            heading: "4. AI 활용 안내",
            paragraphs: [
              "AI가격비교는 AI 구독 서비스를 비교하는 사이트이지만, 이용 중에 생성형 AI를 직접 호출하지 않습니다. 가격 비교, 계산기, 3단계 찾기 기능은 각 서비스의 공식 가격 출처에서 수집한 데이터와 사이트의 자체 계산 규칙을 사용합니다.",
              "가이드·기사 본문은 AI 도구를 활용해 초안을 작성할 수 있으며, 운영자가 발행 전에 검토합니다.",
              "이 사이트의 정보는 참고용이며 금융·의료·법률 조언이 아닙니다. 구독 전에는 공식 판매처에서 최신 가격과 조건을 확인해 주세요.",
            ],
          },
        ],
      },
      privacy: {
        meta: {
          title: '개인정보 처리방침 | AI가격비교',
          description:
            '개인정보 처리, 쿠키, Google AdSense 광고 쿠키, EU/EEA/UK 방문자용 Google 인증 CMP 동의 관리 안내입니다.',
        },
        eyebrow: '개인정보 · 쿠키',
        heading: '개인정보 처리방침',
        lead: 'aiplancheck는 미리 만들어 둔 웹페이지를 제공하며 회원가입, 결제 정보 수집, 별도의 서버 사용자 성향 분석용 데이터베이스를 운영하지 않습니다.',
        lastUpdated: '2026-12-29',
        sections: [
          {
            id: 'data-collected',
            heading: '1. 수집하는 정보',
            paragraphs: [
              '비교표, 가이드, 실부담 계산기 이용에는 별도 로그인이나 개인정보 입력이 필요하지 않으며, 모든 계산과 필터 동작은 이용자 브라우저 내에서 처리됩니다.',
              '오류 제보나 문의를 위해 이메일을 보내주신 경우, 답변 및 사실 확인 목적으로 발신 이메일 주소와 본문 내용만 최소한으로 처리합니다.',
            ],
          },
          {
            id: 'cookies-storage',
            heading: '2. 쿠키 및 브라우저 동작',
            paragraphs: [
              '본 사이트는 브라우저 언어 또는 IP 주소로 추정한 위치에 따라 사용자를 자동으로 다른 페이지로 이동시키지 않으며, 언어 전환은 사용자가 직접 누르는 링크로만 제공됩니다.',
              '웹사이트 호스팅 사업자는 보안과 서비스 안정성 유지를 위해 최소한의 접속 로그(IP, 요청 시각, URL 등)를 처리할 수 있습니다.',
            ],
          },
          {
            id: 'adsense-cmp',
            heading: '3. Google AdSense 및 EU 광고 동의 관리',
            paragraphs: [
              '향후 Google AdSense가 정식 활성화될 경우, Google 및 제휴 광고 사업자는 방문 기록에 기반한 광고 제공을 위해 쿠키 또는 로컬 식별자를 사용할 수 있습니다.',
              'EU, EEA, 영국(UK) 방문자에게는 광고 스크립트 실행 전 Google 인증 동의 관리 서비스(Funding Choices)를 도입하여 개인화 광고 동의·거부·설정 변경 선택권을 제공할 예정입니다.',
            ],
            bullets: [
              'EU/EEA/UK 방문자는 이 동의 관리 서비스가 활성화되면 안내 창에서 광고 동의 여부를 직접 선택·철회할 수 있습니다.',
              '모든 이용자는 Google 계정 광고 설정 페이지에서 개인 맞춤 광고를 관리할 수 있습니다.',
            ],
          },
          {
            id: 'external-links',
            heading: '4. 외부 링크 및 방침 개정',
            paragraphs: [
              '공식 AI 서비스 및 결제 페이지로 이동한 이후의 개인정보 처리는 각 사업자의 개인정보 처리방침을 따릅니다.',
              '본 방침이 변경되는 경우 페이지 상단의 최종 수정일을 갱신해 고지합니다.',
            ],
          },
        ],
      },
      affiliateDisclosure: {
        meta: {
          title: '제휴 및 경제적 이해관계 고지 | AI가격비교',
          description:
            '미국 FTC 및 대한민국 공정거래위원회 기준 경제적 이해관계 고지, 빅3 무제휴 투명성 안내 및 편집 독립성 원칙입니다.',
        },
        eyebrow: '투명성 · 제휴 고지',
        heading: '제휴 및 경제적 이해관계 고지',
        lead: '미국 연방거래위원회(FTC, 16 CFR Part 255) 및 대한민국 공정거래위원회(추천·보증 등에 관한 표시·광고 심사지침) 기준에 따라 경제적 이해관계와 무제휴 현황을 투명하게 공개합니다.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'standards',
            heading: '1. FTC 및 공정위 기준 경제적 이해관계 고지',
            paragraphs: [
              '본 사이트에 제휴(affiliate) 링크가 포함되는 경우, 이용자가 해당 링크를 통해 유료 결제를 진행하면 이용자의 추가 비용 없이 aiplancheck에 일정 수수료가 지급될 수 있습니다.',
              'monetization_type이 affiliate로 설정된 모든 도구와 링크 주변에는 미국 FTC 및 한국 공정위 기준을 충족하는 경제적 이해관계 고지 문구를 명확히 표시합니다.',
            ],
          },
          {
            id: 'big-three',
            heading: '2. 빅3 등 주요 서비스 무제휴 투명성 안내',
            paragraphs: [
              '현재 데이터베이스에 등록된 주요 범용 AI(빅3 포함 주요 7종)는 모두 제휴 링크가 없는 무제휴(traffic_only, affiliate_url: null) 상태로 운영됩니다.',
              '해당 서비스의 이동 버튼은 중립적인 정보 제공을 위해 각 사업자의 공식 가격·서비스 페이지로 직접 연결됩니다.',
            ],
          },
          {
            id: 'independence',
            heading: '3. 편집 및 계산 독립성',
            paragraphs: [
              '제휴 여부는 실부담 금액 계산식, 부가세 반영 규칙, 검증 상태 배지(검증 완료/검증 예정), 비교표 정렬 기준에 어떠한 영향도 미치지 않습니다.',
            ],
          },
        ],
      },
      terms: {
        meta: {
          title: '이용약관 및 면책 조항 | AI가격비교',
          description:
            '정보 제공 목적 안내, 가격·한도 변동 면책 조항, 타 국가 VPN 우회 결제 비권장 및 이용약관 위반 리스크에 대한 중립 고지입니다.',
        },
        eyebrow: '약관 · 면책 고지',
        heading: '이용약관',
        lead: 'aiplancheck의 모든 콘텐츠는 독립적인 참고 정보로 제공되며, 공식 결제 견적서나 법률 자문을 대체하지 않습니다.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'informational',
            heading: '1. 정보 제공 목적',
            paragraphs: [
              '본 사이트는 공개된 AI 구독 요금제, 부가세 포함 여부, 사용량 한도, 검증된 할인 혜택을 구조화해 비교하는 정보 제공 목적의 플랫폼입니다.',
              '제휴 고지에 명시된 경우를 제외하고 본 사이트는 등록된 AI 서비스 사업자의 공식 대행사, 리셀러 또는 제휴사가 아닙니다.',
            ],
          },
          {
            id: 'volatility',
            heading: '2. 가격 변동 및 면책 조항',
            paragraphs: [
              'AI 요금제 가격, 롤링 사용량 한도, 환율, 세율 및 할인 마감일은 예고 없이 변경될 수 있습니다. 주기적 점검을 수행하지만 실시간 완전성이나 정확성을 보증하지는 않습니다.',
              '실제 구독 결제 전에는 반드시 각 서비스의 공식 결제 화면에서 최종 청구 통화, 세금 합산액, 갱신 주기, 해지·환불 조건을 직접 확인하시기 바랍니다.',
            ],
          },
          {
            id: 'vpn-risk',
            heading: '3. 타 국가 VPN 우회 결제 비권장 및 약관 리스크 고지',
            paragraphs: [
              '미국·한국·유럽·일본 간 지역별 가격 비교는 투명한 시장 정보 확인 및 실제 거주자·출장자의 본인 청구 지역 확인을 위한 목적입니다.',
              'aiplancheck는 VPN, 프록시 또는 실제 거주지와 다른 청구지 주소를 이용한 타 국가 우회 결제를 유도하거나 권장하지 않습니다. 우회 결제는 각 서비스의 이용약관 위반으로 간주되어 결제 거절, 플랜 해지 또는 계정 이용 제한 등의 불이익이 발생할 수 있습니다.',
            ],
          },
          {
            id: 'changes',
            heading: '4. 외부 링크 및 약관 개정',
            paragraphs: [
              '외부 공식 사이트 및 결제 모듈에서 발생하는 장애나 거래 분쟁에 대해서는 본 사이트가 책임을 지지 않습니다. 본 약관은 필요 시 개정되며 상단 최종 수정일에 반영됩니다.',
            ],
          },
        ],
      },
      contact: {
        meta: {
          title: '문의하기 및 오류·할인 제보 | AI가격비교',
          description:
            '요금·부가세·숨은 한도 오류 제보, 신규 공식 할인 제보 및 일반 문의를 위한 안내 페이지입니다.',
        },
        eyebrow: '제보 · 문의',
        heading: '문의하기',
        lead: '변경된 요금, 부가세 표기 오류, 새로 확인된 숨은 한도, 공식 할인 정보가 있다면 제보해 주세요. 1차 출처 확인 후 데이터에 반영합니다.',
        lastUpdated: LEGAL_LAST_UPDATED,
        sections: [
          {
            id: 'report-types',
            heading: '1. 접수 가능한 문의 유형',
            paragraphs: [
              '1차 공식 출처 URL 또는 개인정보를 마스킹한 실제 결제 증빙을 함께 보내주시면 검증이 훨씬 빨라집니다.',
            ],
            bullets: [
              '가격 · 부가세 오류 제보: 웹·iOS·Android 공식 현지 가격 또는 부가세 포함 여부 변동 사항.',
              '숨은 한도 제보: 롤링 메시지 제한, 모델 전환 조건, 컨텍스트 한도, 해지·환불 정책 변경 사항.',
              '할인 정보 제보: 학생·교직원·비영리·스타트업·국내 통신사/카드 제휴 등 공식 출처와 마감일이 확인되는 혜택.',
              '일반 · 개인정보 · 제휴 문의: 정책 관련 질문, 정정 요청 또는 협업 문의.',
            ],
          },
          {
            id: 'helpful-details',
            heading: '2. 제보 시 함께 적어주시면 좋은 정보',
            paragraphs: [
              '빌드 타임 스키마 검증에 맞춰 신속하게 반영할 수 있도록 아래 내용을 포함해 주세요.',
            ],
            bullets: [
              '서비스명과 플랜명(월간/연간 결제 여부 포함).',
              '확인한 국가 및 결제 플랫폼(US/KR/EU/JP, Web/iOS/Android).',
              '공식 요금제 페이지, 도움말 문서 또는 프로모션 안내 URL.',
              '확인 날짜 및 화면 금액의 부가세·주세 포함 여부.',
            ],
          },
          {
            id: 'privacy-reminder',
            heading: '3. 개인정보 보호 안내',
            paragraphs: [
              '비밀번호, 전체 카드 번호, 신분증 번호, 마스킹되지 않은 영수증 원본 등 민감한 개인정보는 절대 전송하지 마세요. 캡처 공유 시 개인 식별 정보를 반드시 가린 후 보내주시기 바랍니다.',
            ],
          },
        ],
      },
    },
  },
};

export function getLegalDictionary(locale: Locale): LegalLocaleDictionary {
  return LEGAL_DICTIONARY[locale];
}
