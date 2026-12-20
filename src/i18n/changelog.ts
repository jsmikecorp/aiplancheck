import type { Locale } from './common';
import type { ChangelogEventKind } from '../components/changelog/changelogHelpers';

export interface ChangelogTranslations {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    ariaLabel: string;
    home: string;
    changelog: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    latestCheckLabel: string;
    fxUpdatedLabel: string;
    noEntriesYetLabel: string;
  };
  stats: {
    toolsTracked: string;
    toolChanges: string;
    discountsTracked: string;
    pendingReview: string;
  };
  snapshot: {
    heading: string;
    subheading: string;
    lastVerifiedPrefix: string;
    openToolCta: string;
  };
  filters: {
    ariaLabel: string;
    all: string;
    tool_change: string;
    tool_verification: string;
    discount_verification: string;
  };
  badges: {
    eventKinds: Record<ChangelogEventKind, string>;
    verified: string;
    pending: string;
  };
  timeline: {
    heading: string;
    viewToolLink: string;
    viewDiscountsLink: string;
    officialSourceLink: string;
    resultCountLabel: (shown: number, total: number) => string;
    emptyAllTitle: string;
    emptyAllDescription: string;
    emptyFilterTitle: string;
    emptyFilterDescription: string;
    emptyDiscountsHint: string;
    resetFilterCta: string;
    goToCompareCta: string;
  };
}

const CHANGELOG_DICTIONARY: Record<Locale, ChangelogTranslations> = {
  en: {
    meta: {
      title: 'Verification & Pricing Changelog — AI Pricing Compare',
      description:
        'Reverse-chronological timeline of AI tool change logs, last-verified source checks, and discount verification updates.',
    },
    breadcrumb: {
      ariaLabel: 'Breadcrumb',
      home: 'Home',
      changelog: 'Changelog',
    },
    hero: {
      eyebrow: 'Data Audit Trail',
      heading: 'Pricing & Verification Changelog',
      subheading:
        'A unified reverse-chronological feed combining every tool change_log entry, tool last_verified check, and discount verification record directly from our SSOT data.',
      latestCheckLabel: 'Latest log date',
      fxUpdatedLabel: 'FX table date',
      noEntriesYetLabel: 'No logs yet',
    },
    stats: {
      toolsTracked: 'Tools tracked',
      toolChanges: 'Change log entries',
      discountsTracked: 'Discount checks',
      pendingReview: 'Tools pending verification',
    },
    snapshot: {
      heading: 'Current Tool Verification Status',
      subheading: 'Jump directly to any service detail page to inspect full pricing and limits.',
      lastVerifiedPrefix: 'Checked',
      openToolCta: 'Details',
    },
    filters: {
      ariaLabel: 'Filter timeline events',
      all: 'All events',
      tool_change: 'Tool changes',
      tool_verification: 'Tool checks',
      discount_verification: 'Discount checks',
    },
    badges: {
      eventKinds: {
        tool_change: 'Change Log',
        tool_verification: 'Tool Verification',
        discount_verification: 'Discount Verification',
      },
      verified: 'Verified',
      pending: 'Pending',
    },
    timeline: {
      heading: 'Unified Timeline',
      viewToolLink: 'View tool details',
      viewDiscountsLink: 'All discounts',
      officialSourceLink: 'Official source',
      resultCountLabel: (shown, total) => `Showing ${shown} of ${total} events`,
      emptyAllTitle: 'No changelog events recorded yet',
      emptyAllDescription:
        'As soon as official pricing, hidden usage limits, or verified discounts are logged in the database, they will appear here in reverse chronological order.',
      emptyFilterTitle: 'No events match this filter',
      emptyFilterDescription:
        'Try switching back to All events to review tool change logs and verification timestamps.',
      emptyDiscountsHint:
        'No verified discount records are currently published in discounts.json.',
      resetFilterCta: 'Show all events',
      goToCompareCta: 'Go to Compare',
    },
  },
  ko: {
    meta: {
      title: '업데이트 로그 및 검증 이력 — AI Pricing Compare',
      description:
        'AI 도구별 변경 이력(change_log), 최종 검증일(last_verified), 할인 데이터 검증 기록을 날짜 역순으로 통합 제공합니다.',
    },
    breadcrumb: {
      ariaLabel: '현재 위치',
      home: '홈',
      changelog: '변경 이력',
    },
    hero: {
      eyebrow: '데이터 감사 로그',
      heading: '업데이트 로그 · 검증 이력',
      subheading:
        '모든 도구의 change_log[], last_verified 확인일, discounts.json의 최근 검증 이력을 날짜 역순의 단일 타임라인으로 통합 표시합니다.',
      latestCheckLabel: '최근 기록일',
      fxUpdatedLabel: '환율표 기준일',
      noEntriesYetLabel: '기록 없음',
    },
    stats: {
      toolsTracked: '추적 도구 수',
      toolChanges: '변경 이력 건수',
      discountsTracked: '할인 검증 건수',
      pendingReview: '검증 대기 도구',
    },
    snapshot: {
      heading: '도구별 현재 검증 현황',
      subheading: '각 도구를 선택하면 상세 요금·한도 및 공식 출처 페이지로 바로 이동합니다.',
      lastVerifiedPrefix: '확인일',
      openToolCta: '상세 보기',
    },
    filters: {
      ariaLabel: '타임라인 이벤트 필터',
      all: '전체 보기',
      tool_change: '도구 변경 이력',
      tool_verification: '도구 검증 기록',
      discount_verification: '할인 검증 기록',
    },
    badges: {
      eventKinds: {
        tool_change: '변경 이력',
        tool_verification: '도구 검증',
        discount_verification: '할인 검증',
      },
      verified: '검증 완료',
      pending: '검증 예정',
    },
    timeline: {
      heading: '통합 변경 타임라인',
      viewToolLink: '도구 상세 보기',
      viewDiscountsLink: '할인 페이지',
      officialSourceLink: '공식 출처',
      resultCountLabel: (shown, total) => `전체 ${total}건 중 ${shown}건 표시`,
      emptyAllTitle: '아직 등록된 변경 이력이 없습니다',
      emptyAllDescription:
        '공식 요금, 숨은 한도 또는 검증된 할인 혜택이 데이터베이스에 기록되면 이곳에 날짜 역순으로 자동 표시됩니다.',
      emptyFilterTitle: '선택한 유형의 이력이 없습니다',
      emptyFilterDescription:
        '전체 보기로 전환하면 도구 변경 이력과 최근 검증 기록을 모두 확인할 수 있습니다.',
      emptyDiscountsHint:
        '현재 discounts.json에 등록된 검증 할인 이력이 0건입니다.',
      resetFilterCta: '전체 이벤트 보기',
      goToCompareCta: '요금 비교로 이동',
    },
  },
};

export function getChangelogTranslations(locale: Locale): ChangelogTranslations {
  return CHANGELOG_DICTIONARY[locale];
}
