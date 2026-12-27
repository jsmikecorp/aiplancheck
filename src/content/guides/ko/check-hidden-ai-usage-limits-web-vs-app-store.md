---
title: "AI 숨은 사용량 한도와 웹 vs 앱스토어 결제 수수료 확인 체크리스트"
description: "2026-12-21 공식 웹 요금제 페이지와 Apple App Store 표기를 직접 확인해 ChatGPT·Claude·Google Gemini의 미국·한국 웹 가격과 iOS 인앱 가격을 비교하고, 롤링 사용량 한도·부가세·영수증 점검 방법을 정리한 실무 가이드입니다."
seoTitle: "클로드 가격 웹 앱 차이·챗GPT 플러스 한도"
seoDescription: "클로드 가격 웹 앱 차이와 챗GPT 플러스 한도. 챗GPT·클로드·제미나이 미국·한국 웹 가격과 iOS 앱 가격을 비교합니다."
locale: "ko"
translationKey: "hidden-ai-usage-limits-web-vs-app-store"
publishedAt: "2026-12-20"
updatedAt: "2026-12-21"
lastVerified: "2026-12-21"
category: "pricing_billing"
isDraft: false
hasOriginalScreenshots: false
summaryPoints:
  - "2026-12-21 기준 미국 App Store에서 Claude Max($124.99, 웹 $100)와 Claude Ultra($249.99, 웹 $200)는 웹보다 약 25% 높았고, Claude Pro 연간은 $214.99(웹 $200)였습니다."
  - "미국 App Store의 Claude Pro 월간과 Google AI Plus·Pro·Ultra 20x는 웹 가격과 같았으므로, 차이는 플랜과 플랫폼에 따라 달라집니다."
  - "웹·iOS·Android 가격은 분리해 기록하고 부가세 포함 여부를 확인하며, 연간 결제 전에는 공식 도움말의 5시간·주간 롤링 한도를 점검합니다."
screenshotSlots: []
---

## 표기 월 요금과 실제 청구액이 달라지는 이유

서비스 홍보 페이지에는 보통 단일 기준 달러(USD) 요금만 강조됩니다. 하지만 실제 청구액은 결제 채널(웹 직접 결제 vs 모바일 인앱 결제), 국가별 부가세(VAT)·주세 적용 방식, 해외결제 수수료, 월간/연간 결제 주기에 따라 달라질 수 있습니다.

이 가이드는 기존 체크리스트 템플릿을 보완해 **2026-12-21**에 공식 요금제 페이지와 공식 App Store 목록에서 직접 확인한 수치를 담았습니다. Google Play처럼 가격이 표시되지 않아 직접 확인하지 못한 항목은 추정하지 않고 제외했습니다.

## 체크리스트 1: 웹 직접 결제 vs 앱스토어·플레이스토어 수수료

모바일 앱스토어는 자체 가격 구간과 현지 통화 반올림 정책이 적용되어, 동일한 플랜이라도 iOS·Android 인앱 결제 가격이 웹 직접 결제와 다를 수 있습니다.

1. 공식 웹 요금제 페이지에서 표시 가격, 통화, 세금 안내 문구를 확인합니다.
2. 같은 국가의 공식 App Store 앱 페이지에서 **앱 내 구입** 항목을 열어 구독별 가격을 확인합니다.
3. Google Play 목록은 별도로 확인합니다. iOS와 같다고 가정하지 않습니다.
4. 플랫폼별 금액은 혼합하지 않고 `web`, `ios`, `android`를 분리해 기록합니다.

### 검증 비교표: 미국 웹 vs 미국 App Store (2026-12-21 확인)

| 플랜 | 미국 웹 가격 | 미국 App Store(iOS) 가격 | 차이 |
| --- | --- | --- | --- |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Pro</span> (월간) | $20 | $20.00 | 동일 |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Pro</span> (연간) | $200 (선결제) | $214.99 | +$14.99 (약 +7.5%) |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Max</span> (월간) | $100 | $124.99 | +$24.99 (약 +25%) |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Ultra</span> (월간) | $200 | $249.99 | +$49.99 (약 +25%) |
| <span translate="no" class="notranslate">Google AI Plus</span> (월간) | $4.99 | $4.99 | 동일 |
| <span translate="no" class="notranslate">Google AI Pro</span> (월간) | $19.99 | $19.99 | 동일 |
| <span translate="no" class="notranslate">Google AI Ultra 20x</span> (월간) | $199.99 | $199.99 | 동일 |

출처: [<span translate="no" class="notranslate">Claude</span> 요금제](https://claude.com/pricing), [미국 App Store <span translate="no" class="notranslate">Claude</span>](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684), [Google AI 요금제(미국)](https://one.google.com/about/google-ai-plans/), [미국 App Store Google <span translate="no" class="notranslate">Gemini</span>](https://apps.apple.com/us/app/google-gemini/id6477489729).

<span translate="no" class="notranslate">Claude</span> 요금제 페이지에는 표시 가격에 해당 세금이 포함되지 않았다고 안내되어 있어, 판매세는 결제 단계에서 추가됩니다. App Store 목록에는 세금 처리 방식이 표기되어 있지 않습니다.

### 검증 비교표: 한국 App Store 가격 (2026-12-21 확인)

| 플랜 | 한국 App Store(iOS) 가격 | 한국 웹 가격 |
| --- | --- | --- |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Go</span> (월간) | ₩13,000 | 미기록 |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Plus</span> (월간) | ₩29,000 | 미기록 |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> 100 (월간) | ₩159,000 | 미기록 |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> 200 (월간) | ₩299,000 | 미기록 |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> 500 (월간) | ₩790,000 | 미기록 |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Pro</span> (월간) | ₩33,000 | 미기록 |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Pro</span> (연간) | ₩349,000 | 미기록 |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Max</span> (월간) | ₩199,000 | 미기록 |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Ultra</span> (월간) | ₩449,000 | 미기록 |
| <span translate="no" class="notranslate">Google AI Plus</span> (월간) | ₩7,500 | ₩7,500 |
| <span translate="no" class="notranslate">Google AI Pro</span> (월간) | ₩29,000 | ₩29,000 |
| <span translate="no" class="notranslate">Google AI Ultra 20x</span> (월간) | ₩300,000 | ₩300,000 |

출처: [한국 App Store <span translate="no" class="notranslate">ChatGPT</span>](https://apps.apple.com/kr/app/chatgpt/id6448311069), [한국 App Store <span translate="no" class="notranslate">Claude</span>](https://apps.apple.com/kr/app/claude-by-anthropic/id6473753684), [한국 App Store Google <span translate="no" class="notranslate">Gemini</span>](https://apps.apple.com/kr/app/google-gemini/id6477489729), [Google AI 요금제(한국)](https://one.google.com/intl/ko_kr/about/google-ai-plans/).

한국 Google AI 요금제는 확인일에 App Store 가격과 공식 한국 웹 가격이 같았습니다. <span translate="no" class="notranslate">ChatGPT</span>·<span translate="no" class="notranslate">Claude</span>의 한국 웹 가격은 이번 점검에서 확정하지 못했으므로 웹 대비 차이를 적지 않았습니다. 같은 날 <span translate="no" class="notranslate">ChatGPT</span> 미국 웹 가격은 <span translate="no" class="notranslate">Go</span> $8, <span translate="no" class="notranslate">Plus</span> $20, <span translate="no" class="notranslate">Pro</span> 월 $100부터였으며([<span translate="no" class="notranslate">ChatGPT</span> 요금제](https://chatgpt.com/pricing)), USD 표시 가격 그대로 두고 환율 환산은 하지 않았습니다.

**Google Play(Android):** 2026-12-21에 확인한 Google Play 목록에는 구독 가격이 표시되지 않아 Android 가격은 포함하지 않았습니다.

### 최종 영수증에서 확인할 항목

- 실제 청구 주체가 서비스 본사 직접 청구인지 Apple/Google 스토어 청구인지 확인합니다. 해지·환불 창구가 이에 따라 달라집니다.
- 공급가액과 부가세(세금) 항목이 별도 표기되는지 확인합니다.
- 카드사 해외결제 수수료 및 환전 스프레드는 공식 영수증 금액과 분리해 참고합니다.
- 앱에서 구독한다면 결제 확정 전에 App Store 확인 창에 표시된 가격을 확인합니다. 웹 가격과 다를 수 있습니다.

## 체크리스트 2: 롤링 윈도 및 숨은 사용량 한도 점검

요금제 요약표만으로는 실사용 중 마주치는 모든 제한을 파악하기 어렵습니다. 유료 구독 또는 연간 결제 전환 전에 공식 요금제·도움말 페이지에서 아래 항목을 확인하세요.

- **롤링 메시지 한도:** 월간 총량이 아니라 몇 시간 단위 또는 주간 단위로 초기화되는 제한이 있는지 확인합니다.
- **모델·속도 선택:** 빠른 모드를 쓰면 기본 제공량이 더 빨리 소진될 수 있습니다.
- **한도 도달 시 동작:** 초기화까지 기다려야 하는지, 크레딧을 구매할 수 있는지, 다른 방식으로 계속할 수 있는지 확인합니다.
- **해지 및 환불 조건:** 연간 결제 전환 전 중도 해지·환불 가능 여부와 해지 시점을 확인합니다.

### 2026-12-21 확인한 공식 한도 규칙

| 서비스 | 공식 페이지 안내 내용 | 내 사용량 확인 위치 |
| --- | --- | --- |
| <span translate="no" class="notranslate">Claude</span> <span translate="no" class="notranslate">Pro</span> / <span translate="no" class="notranslate">Max</span> / <span translate="no" class="notranslate">Ultra</span> | <span translate="no" class="notranslate">Pro</span>는 무료보다 많은 사용량을 5시간마다·매주 기준으로 제공합니다. <span translate="no" class="notranslate">Max</span>는 5시간마다·매주 기준 <span translate="no" class="notranslate">Pro</span>의 5배, <span translate="no" class="notranslate">Ultra</span>는 5시간 한도가 없고 매주 기준 <span translate="no" class="notranslate">Pro</span>의 10배를 제공합니다. 한도 도달 속도는 모델, 대화 길이, 파일 크기에 따라 달라집니다. | [<span translate="no" class="notranslate">Claude</span> 요금제](https://claude.com/pricing) |
| Google <span translate="no" class="notranslate">Gemini</span> 앱 | 컴퓨팅 기반 한도로 프롬프트 복잡도, 사용 기능, 대화 길이를 반영합니다. 주간 한도에 도달하기 전까지 5시간마다 새로 채워지며, AI 크레딧 구매로 한도를 늘릴 수 있습니다. <span translate="no" class="notranslate">Plus</span>는 AI 이외 요금제 대비 2배, <span translate="no" class="notranslate">Pro</span>는 4배, <span translate="no" class="notranslate">Ultra</span> 5x·20x는 <span translate="no" class="notranslate">Pro</span> 대비 각각 5배·20배입니다. | [Google AI 요금제](https://one.google.com/intl/ko_kr/about/google-ai-plans/) |
| <span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> (100 / 200 / 500) | 세 등급 모두 <span translate="no" class="notranslate">ChatGPT</span>와 Codex가 함께 쓰는 주간 기본 제공량을 포함하며 5시간 단위 한도는 없습니다. 표시 백분율은 정해진 메시지 수에 대응하지 않습니다. 지원팀은 사용량 한도를 초기화할 수 없습니다. | [<span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> 등급 안내](https://help.openai.com/ko-kr/articles/9793128-about-chatgpt-pro-tiers) |

<span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Plus</span>는 요금제 페이지에 "Limits apply"로만 표기되고 고정 메시지 수가 공개되어 있지 않아 수치를 적지 않았습니다.

## 체크리스트 3: 부가세, 환율 계산 분리 및 약관 준수

국가별 가격을 비교할 때는 사업자가 게시한 **공식 현지 가격**과 환율을 적용해 산출한 **환율 계산 추정가**를 반드시 분리해서 확인해야 합니다. 데이터 점검 원칙과 변경 이력은 [이용약관](/ko/terms/) 및 [변경 이력](/ko/changelog/) 페이지에서 확인할 수 있습니다.

- **부가세 이중 계산 방지:** `vat_included` 상태를 먼저 확인한 뒤에만 세금 조정을 적용해 부가세가 중복 반영되지 않도록 합니다. 이 사이트에서는 한국 App Store 가격을 부가세 포함, 미국 가격을 세금 별도 표시 가격으로 기록합니다.
- **같은 통화끼리 비교:** 위 표처럼 같은 국가·같은 통화 안에서 웹 가격과 App Store 가격을 비교합니다. USD 웹 가격과 KRW 앱 가격을 섞지 않습니다.
- **VPN 우회 결제 비권장:** 국가별 가격 비교는 투명한 정보 제공 목적입니다. VPN 또는 허위 청구지 주소로 타 국가 요금제를 우회 결제하는 행위는 각 서비스의 이용약관 위반 및 계정 제한 위험이 있으므로 권장하지 않습니다.

## 2026-12-21 확인한 출처

- [<span translate="no" class="notranslate">ChatGPT</span> 요금제](https://chatgpt.com/pricing)
- [<span translate="no" class="notranslate">ChatGPT</span> <span translate="no" class="notranslate">Pro</span> 등급 안내 (<span translate="no" class="notranslate">OpenAI</span> 도움말)](https://help.openai.com/ko-kr/articles/9793128-about-chatgpt-pro-tiers)
- [<span translate="no" class="notranslate">Claude</span> 요금제](https://claude.com/pricing)
- [Google AI 요금제 (미국)](https://one.google.com/about/google-ai-plans/)
- [Google AI 요금제 (한국)](https://one.google.com/intl/ko_kr/about/google-ai-plans/)
- [한국 App Store <span translate="no" class="notranslate">ChatGPT</span>](https://apps.apple.com/kr/app/chatgpt/id6448311069)
- [미국 App Store <span translate="no" class="notranslate">Claude</span>](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)
- [한국 App Store <span translate="no" class="notranslate">Claude</span>](https://apps.apple.com/kr/app/claude-by-anthropic/id6473753684)
- [미국 App Store Google <span translate="no" class="notranslate">Gemini</span>](https://apps.apple.com/us/app/google-gemini/id6477489729)
- [한국 App Store Google <span translate="no" class="notranslate">Gemini</span>](https://apps.apple.com/kr/app/google-gemini/id6477489729)

가격과 한도는 언제든 바뀔 수 있습니다. 구독 전 결제 화면 또는 App Store 확인 창의 최종 금액을 반드시 확인하세요.
