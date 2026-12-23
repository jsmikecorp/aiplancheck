import type { Locale } from './common';
import type { GuideCategory } from '../components/guides/guideHelpers';

export interface GuidesTranslations {
  meta: {
    title: string;
    description: string;
    detailTitleTemplate: (guideTitle: string) => string;
  };
  breadcrumb: {
    ariaLabel: string;
    home: string;
    guides: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    trustNote: string;
  };
  categories: Record<GuideCategory, string>;
  badges: {
    screenshotsVerified: string;
    screenshotsPending: string;
    publishedLabel: string;
    updatedLabel: string;
    lastVerifiedLabel: string;
    capturedAtLabel: string;
  };
  index: {
    readGuideCta: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyAction: string;
    resultCountLabel: (count: number) => string;
  };
  detail: {
    summaryHeading: string;
    tocHeading: string;
    tocAriaLabel: string;
    evidenceHeading: string;
    evidenceSubheading: string;
    tbdPlaceholderTitle: string;
    tbdPlaceholderBody: string;
    backToGuidesCta: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaDescription: string;
    ctaButton: string;
    unpairedTranslationNote: string;
  };
}

const GUIDES_DICTIONARY: Record<Locale, GuidesTranslations> = {
  en: {
    meta: {
      title: 'AI Pricing & Verification Guides — aiplancheck',
      description:
        'Practical verification checklists for checking hidden AI usage limits, web vs. mobile app store fees, VAT rules, and verified discounts without guessed numbers.',
      detailTitleTemplate: (guideTitle) => `${guideTitle} — aiplancheck`,
    },
    breadcrumb: {
      ariaLabel: 'Breadcrumb',
      home: 'Home',
      guides: 'Guides',
    },
    hero: {
      eyebrow: 'Verification Guides',
      heading: 'Practical AI Pricing & Billing Guides',
      subheading:
        'Step-by-step checklists built around primary-source verification. Unverified figures and pending real-billing screenshots are clearly marked as TBD instead of estimated.',
      trustNote:
        'We never publish fabricated pricing tables or promote VPN regional payment bypasses.',
    },
    categories: {
      pricing_billing: 'Pricing & Billing',
      usage_limits: 'Usage Limits',
      discounts: 'Discounts',
      privacy_compliance: 'Privacy & Terms',
      comparison_methodology: 'Methodology',
    },
    badges: {
      screenshotsVerified: 'Original screenshots verified',
      screenshotsPending: 'Screenshots pending (TBD)',
      publishedLabel: 'Published',
      updatedLabel: 'Updated',
      lastVerifiedLabel: 'Last verified',
      capturedAtLabel: 'Captured',
    },
    index: {
      readGuideCta: 'Read guide',
      emptyTitle: 'No published guides yet',
      emptyDescription:
        'Guides under verification remain hidden until their checklist structure is finalized.',
      emptyAction: 'Go to Compare',
      resultCountLabel: (count) => `${count} ${count === 1 ? 'guide' : 'guides'} published`,
    },
    detail: {
      summaryHeading: 'Key Takeaways',
      tocHeading: 'On this page',
      tocAriaLabel: 'Table of contents',
      evidenceHeading: 'Verification Screenshots & Billing Evidence',
      evidenceSubheading:
        'Real-billing captures are added here after direct checkout inspection. Personal details are always redacted before publication.',
      tbdPlaceholderTitle: '[TBD: Insert real billing screenshot & verified figures]',
      tbdPlaceholderBody:
        'No screenshot has been uploaded for this evidence slot yet. Replace this placeholder once first-party billing proof and verified figures are recorded.',
      backToGuidesCta: 'Back to all guides',
      ctaEyebrow: 'Effective Cost Calculator',
      ctaHeading: 'Compare your real net monthly cost',
      ctaDescription:
        'Inspect official local prices, FX-converted estimates, VAT-handling status, and eligible discounts side by side.',
      ctaButton: 'Open Compare Calculator',
      unpairedTranslationNote:
        'A direct translation of this guide is not yet published; the language switcher links to the Guides index.',
    },
  },
  ko: {
    meta: {
      title: 'AI 요금 비교·할인·결제 가이드 | AIPlanCheck',
      description:
        'AI 요금 비교, AI 할인 정보, 웹 vs 앱스토어 결제 차이를 공식 출처로 점검하는 가이드 모음입니다. 숨은 사용량 한도, 부가세 처리, AI 학생 할인 자격 체크리스트를 제공합니다.',
      detailTitleTemplate: (guideTitle) => `${guideTitle} — aiplancheck`,
    },
    breadcrumb: {
      ariaLabel: '현재 위치',
      home: '홈',
      guides: '가이드',
    },
    hero: {
      eyebrow: '검증 가이드',
      heading: 'AI 요금 비교·할인·결제 가이드',
      subheading:
        '1차 공식 출처 검증 기준의 실무 체크리스트를 제공합니다. 아직 직접 확인하지 못한 실결제 스크린샷과 수치는 추측하지 않고 TBD 상태로 투명하게 표기합니다.',
      trustNote:
        '검증되지 않은 임의 가격을 지어내지 않으며, VPN 등을 이용한 타 국가 우회 결제는 권장하지 않습니다.',
    },
    categories: {
      pricing_billing: '요금 · 결제',
      usage_limits: '사용량 한도',
      discounts: '할인 혜택',
      privacy_compliance: '개인정보 · 약관',
      comparison_methodology: '검증 방법론',
    },
    badges: {
      screenshotsVerified: '실결제 스크린샷 확인됨',
      screenshotsPending: '스크린샷 입력 대기 (TBD)',
      publishedLabel: '최초 게시',
      updatedLabel: '수정일',
      lastVerifiedLabel: '최종 검증',
      capturedAtLabel: '캡처일',
    },
    index: {
      readGuideCta: '가이드 읽기',
      emptyTitle: '게시된 가이드가 아직 없습니다',
      emptyDescription: '검증 중인 초안 문서는 정식 검토가 완료될 때까지 목록에 노출되지 않습니다.',
      emptyAction: '요금 비교로 이동',
      resultCountLabel: (count) => `총 ${count}편 게시됨`,
    },
    detail: {
      summaryHeading: '핵심 체크 요약',
      tocHeading: '목차',
      tocAriaLabel: '문서 목차',
      evidenceHeading: '실결제 스크린샷 및 검증 증거',
      evidenceSubheading:
        '직접 결제 확인 후 개인정보를 마스킹한 원본 캡처를 삽입하는 영역입니다. 확인 전까지는 TBD 플레이스홀더로 표시됩니다.',
      tbdPlaceholderTitle: '[TBD: 실결제 스크린샷 및 검증 수치 입력]',
      tbdPlaceholderBody:
        '이 증거 슬롯에는 아직 원본 스크린샷이 등록되지 않았습니다. 직접 결제 확인 및 수치 검증 완료 후 이미지를 교체해 주세요.',
      backToGuidesCta: '가이드 목록으로 돌아가기',
      ctaEyebrow: '실부담 계산기',
      ctaHeading: '내 조건으로 실제 월 부담액을 비교해 보세요',
      ctaDescription:
        '공식 현지 가격과 환율 추정가, 부가세 포함 여부, 적용 가능한 공식 할인을 나란히 계산할 수 있습니다.',
      ctaButton: '실부담 계산기 열기',
      unpairedTranslationNote:
        '이 가이드의 대응 번역본이 아직 게시되지 않아 언어 전환 링크가 가이드 목록으로 연결됩니다.',
    },
  },
};

export function getGuidesTranslations(locale: Locale): GuidesTranslations {
  return GUIDES_DICTIONARY[locale];
}
