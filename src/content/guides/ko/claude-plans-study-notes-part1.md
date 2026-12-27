---
title: "Claude 요금제, 앱으로 결제하면 1년에 180만 원 넘게 더 낼까? 가격·한도 정리 노트 (1편)"
description: "Claude Free·Pro·Max·Ultra·Team·Enterprise 요금제를 공부하듯 정리한 노트 1편입니다. 웹 달러 가격과 한국 App Store 원화 가격의 차이, 5시간·주간 사용량 한도, Fable과 API 크레딧 조건을 공식 자료 기준으로 정리했습니다."
seoTitle: "클로드 가격 웹 앱 차이·클로드 프로 가격 (1편)"
seoDescription: "클로드 가격 웹 앱 차이 정리 1편. 클로드 프로 가격과 Free·Max 웹 달러 가격, 한국 앱 원화 가격, 사용량 한도를 비교합니다."
locale: "ko"
translationKey: "claude-plans-study-notes-part1"
publishedAt: "2026-12-26"
updatedAt: "2026-12-26"
lastVerified: "2026-12-24"
category: "pricing_billing"
isDraft: false
hasOriginalScreenshots: false
summaryPoints:
  - 'Claude 웹 가격은 세금 별도 달러 표시이고, 한국 App Store는 원화 가격이 따로 있습니다. Ultra는 웹 $200, 한국 App Store 월 ₩449,000입니다.'
  - '웹 달러 가격에 부가세 10%를 더해 사이트 환율($1 = ₩1,338.7, 2026-12-23)로 환산하면, Ultra를 앱으로 결제할 때 1년에 약 185만 원을 더 내는 셈입니다(추정).'
  - 'Max는 5시간·주간 한도가 Pro의 5배이고, Ultra는 인증 계정에 한해 5시간 한도가 없으며 주간 한도는 Pro의 10배입니다.'
screenshotSlots: []
---

<span translate="no" class="notranslate">Claude</span> 요금제는 이름만 보고 고르면 생각보다 돈을 더 내게 되기 쉽습니다. 그래서 공식 요금제 페이지와 도움말, 한국 <span translate="no" class="notranslate">App Store</span> 가격을 옆에 놓고 공부하듯 노트로 정리했습니다. 기준일은 2026년 12월 24일입니다.

먼저 큰 그림부터 보겠습니다. <span translate="no" class="notranslate">Free</span>는 가볍게 써 보는 단계, <span translate="no" class="notranslate">Pro</span>는 실무와 코딩 입문, <span translate="no" class="notranslate">Max</span>는 하루 종일 쓰는 사람, <span translate="no" class="notranslate">Ultra</span>는 5시간 한도에 작업이 끊기는 게 싫은 헤비 유저용입니다. <span translate="no" class="notranslate">Team</span>과 <span translate="no" class="notranslate">Enterprise</span>는 조직용입니다. 그런데 실제로 내는 돈을 가르는 건 요금제 이름만이 아닙니다. 어디서 결제하느냐도 꽤 큽니다.

이 글은 1편으로, 가격과 사용량 한도를 다룹니다. 요금제별로 어떤 기능이 열리는지, 보안과 해지, 그리고 결국 무엇을 고르면 되는지는 [2편](/ko/guides/claude-plans-study-notes-part2/)에서 정리합니다.

## 노트 1. 가격표와 결제 경로

<span translate="no" class="notranslate">Claude</span> 요금제 페이지는 "표시 가격에 해당 세금이 포함되지 않았다"고 안내합니다. 웹에서는 달러로 결제하고, 한국 <span translate="no" class="notranslate">App Store</span>에는 원화 가격이 따로 있습니다. 같은 요금제인데 앱 쪽이 더 비쌉니다.

아래 표의 "한국 웹 추정"은 공식 원화 가격이 아닙니다. 웹 달러 가격에 부가세 10%를 더한 뒤, 사이트 환율($1 = ₩1,338.7, 2026-12-23 기준)로 바꾼 추정치입니다. <span translate="no" class="notranslate">Claude</span>의 한국 웹 원화 가격은 사이트 데이터에도 확정값으로 기록되어 있지 않고, 카드사 해외 결제 수수료도 빠져 있으니 실제 청구액은 결제 화면에서 확인하세요.

| 요금제 | 웹 (세금 별도) | 한국 웹 추정 (부가세 10% 포함, 환율 환산) | 한국 <span translate="no" class="notranslate">App Store</span> | 앱과 웹 추정가 차이 |
| --- | --- | --- | --- | --- |
| <span translate="no" class="notranslate">Free</span> | $0 | ₩0 | ₩0 | - |
| <span translate="no" class="notranslate">Pro</span> 월간 | $20 | 약 ₩29,451 | ₩33,000 | 앱이 월 약 ₩3,549 비쌈 |
| <span translate="no" class="notranslate">Pro</span> 연간 | $200/년 | 약 ₩294,514 | ₩349,000/년 | 앱이 연 약 ₩54,486 비쌈 |
| <span translate="no" class="notranslate">Max</span> | $100 | 약 ₩147,257 | ₩199,000 | 앱이 월 약 ₩51,743 비쌈 |
| <span translate="no" class="notranslate">Ultra</span> | $200 | 약 ₩294,514 | ₩449,000 | 앱이 월 약 ₩154,486 비쌈 |
| <span translate="no" class="notranslate">Team Standard</span> | 연간 결제 시 월 $20, 월간 결제 시 $25 (좌석당) | 세금 별도 | 웹 전용 | - |
| <span translate="no" class="notranslate">Team Premium</span> | 연간 결제 시 월 $100, 월간 결제 시 $125 (좌석당) | 세금 별도 | 웹 전용 | - |
| <span translate="no" class="notranslate">Enterprise</span> | 연간 결제 좌석당 월 $20 + API 요율 사용량, 최소 20석 | 세금 별도 | 계약 전용 | - |

메모해 둘 것이 몇 가지 있습니다. 연간 결제는 개인 요금제 중 <span translate="no" class="notranslate">Pro</span>에만 있고, <span translate="no" class="notranslate">Max</span>와 <span translate="no" class="notranslate">Ultra</span>는 월 결제 전용입니다. 그리고 예전에 <span translate="no" class="notranslate">Max 20x</span>라고 불리던 요금제가 2026년 10월 30일부터 <span translate="no" class="notranslate">Ultra</span>로 이름이 바뀌었습니다. 가격은 그대로입니다.

제목의 180만 원은 여기서 나옵니다. <span translate="no" class="notranslate">Ultra</span>를 앱으로 결제하면 위의 추정 기준으로 매달 약 154,486원, 1년이면 약 185만 원을 더 내는 셈입니다. 부가세가 붙지 않는다고 가정하면 차이는 오히려 더 커집니다. 그래서 가격만 놓고 보면 웹 결제가 유리합니다.

## 노트 2. 한도는 "몇 회"가 아니라 배수입니다

<span translate="no" class="notranslate">Anthropic</span>은 정확한 메시지 횟수를 공개하지 않습니다. 사용하는 모델, 대화 길이, 파일 크기에 따라 한도에 도달하는 속도가 달라진다고 안내합니다. 유료 요금제에는 5시간마다 초기화되는 세션 한도와 일주일에 한 번 초기화되는 주간 한도가 있습니다.

| 구분 | <span translate="no" class="notranslate">Free</span> | <span translate="no" class="notranslate">Pro</span> | <span translate="no" class="notranslate">Max</span> | <span translate="no" class="notranslate">Ultra</span> |
| --- | --- | --- | --- | --- |
| 5시간 한도 | 제한적 | 1x (기준) | <span translate="no" class="notranslate">Pro</span>의 5배 | 인증 계정은 5시간 한도 없음 |
| 주간 한도 | 제한적 | 1x (기준) | <span translate="no" class="notranslate">Pro</span>의 5배 | <span translate="no" class="notranslate">Pro</span>의 10배 |
| <span translate="no" class="notranslate">Fable</span> | 사용 불가 | 사용량 크레딧으로 결제 | 주간 한도의 최대 50%까지 포함 | 주간 한도의 최대 50%까지 포함 |
| <span translate="no" class="notranslate">Opus</span> | 사용 불가 | 사용 가능 | 사용 가능 | 사용 가능 |
| <span translate="no" class="notranslate">Sonnet</span>·<span translate="no" class="notranslate">Haiku</span> | 사용 가능 | 사용 가능 | 사용 가능 | 사용 가능 |

<span translate="no" class="notranslate">Ultra</span>의 "5시간 한도 없음"에는 조건이 붙습니다. 공식 안내는 "인증 계정"에 한하며, 아직 인증되지 않은 계정에는 임시 한도가 적용된다고 밝히고 있습니다.

모델 쪽도 정리해 두면 좋습니다. 공식 모델 안내에 따르면 현재 모델은 <span translate="no" class="notranslate">Fable 5.2</span>, <span translate="no" class="notranslate">Opus 5.6</span>, <span translate="no" class="notranslate">Sonnet 5.6</span>, <span translate="no" class="notranslate">Haiku 5.5</span>입니다. <span translate="no" class="notranslate">Free</span>에서는 <span translate="no" class="notranslate">Opus</span>와 <span translate="no" class="notranslate">Fable</span>을 쓸 수 없고, <span translate="no" class="notranslate">Pro</span>에서 <span translate="no" class="notranslate">Fable</span>을 쓰려면 사용량 크레딧을 따로 써야 합니다.

<span translate="no" class="notranslate">Max</span>에는 월 $100, <span translate="no" class="notranslate">Ultra</span>에는 월 $200의 <span translate="no" class="notranslate">Claude Platform</span> API 크레딧이 포함됩니다. 다만 조건이 있습니다.

- 해당 요금제를 7일 동안 유지한 뒤부터 직접 청구(claim)할 수 있습니다.
- 쓰지 않은 크레딧은 결제 주기 말에 사라지며 다음 달로 넘어가지 않습니다.
- <span translate="no" class="notranslate">Claude API</span>, 콘솔 <span translate="no" class="notranslate">Playground</span>, <span translate="no" class="notranslate">Managed Agents</span>, <span translate="no" class="notranslate">Agent SDK</span>에 쓸 수 있습니다. 터미널·IDE·데스크톱·웹의 <span translate="no" class="notranslate">Claude Code</span>나 <span translate="no" class="notranslate">Claude</span>·<span translate="no" class="notranslate">Claude Cowork</span>의 추가 사용량에는 적용되지 않습니다.

중요한 메모 하나. 도움말에 따르면 <span translate="no" class="notranslate">claude.ai</span>, <span translate="no" class="notranslate">Claude Code</span>, <span translate="no" class="notranslate">Claude Desktop</span>, <span translate="no" class="notranslate">Claude Duet</span> 사용량이 모두 같은 한도에서 빠집니다. 오전에 코딩을 오래 돌리면 오후 대화에 쓸 여유가 줄어드는 구조입니다. 사용량은 설정의 <span translate="no" class="notranslate">Usage</span>에서 확인할 수 있습니다.

또 <span translate="no" class="notranslate">Opus 5.6</span>과 <span translate="no" class="notranslate">Sonnet 5.6</span>은 모든 effort 단계에서 thinking이 항상 켜져 있습니다. 가벼운 작업이라면 effort를 낮추는 것이 한도를 아끼는 방법입니다. 참고로 <span translate="no" class="notranslate">Haiku 5.5</span>도 <span translate="no" class="notranslate">Claude</span> 앱에서는 thinking을 끌 수 없다고 안내되어 있습니다.

## 2편 안내

[2편](/ko/guides/claude-plans-study-notes-part2/)에서는 요금제별로 열리는 기능, 보안과 해지, API 종량제 단가, 그리고 용도별로 어떤 요금제가 맞는지 정리합니다.

## 함께 확인할 내용

- 주요 AI 7종의 플랜·가격·한도 비교: [AI 요금 비교](/ko/compare/)
- 웹과 앱스토어 가격 차이 점검: [AI 숨은 사용량 한도와 웹 vs 앱스토어 결제 수수료 확인 체크리스트](/ko/guides/check-hidden-ai-usage-limits-web-vs-app-store/)
- 나라마다 가격이 다른 이유: [AI 구독 가격이 나라마다 다른 이유](/ko/guides/why-ai-subscription-prices-differ-by-country/)
- <span translate="no" class="notranslate">Claude Cowork</span>가 어떤 요금제에 포함되는지: [AI 에이전트 비교](/ko/agents/)

## 출처 (2026-12-24 확인)

- [<span translate="no" class="notranslate">Claude</span> 요금제](https://claude.com/pricing)
- [한국 <span translate="no" class="notranslate">App Store</span> <span translate="no" class="notranslate">Claude</span>](https://apps.apple.com/kr/app/claude-by-anthropic/id6473753684)
- [<span translate="no" class="notranslate">Max 20x</span> 요금제의 <span translate="no" class="notranslate">Ultra</span> 변경 안내](https://claude.com/changelog/ultra-plan)
- [사용량 한도와 길이 한도 (<span translate="no" class="notranslate">Claude</span> 고객센터)](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
- [<span translate="no" class="notranslate">Max</span>·<span translate="no" class="notranslate">Ultra</span>·<span translate="no" class="notranslate">Team</span> 월간 API 크레딧 (<span translate="no" class="notranslate">Claude</span> 고객센터)](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)
- [<span translate="no" class="notranslate">Fable</span> 모델 이용 조건 (<span translate="no" class="notranslate">Claude</span> 고객센터)](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- [모델·effort·thinking 설정 (<span translate="no" class="notranslate">Claude</span> 고객센터)](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

가격, 한도, 환율은 언제든 바뀔 수 있습니다. 결제 전 공식 페이지와 결제 화면의 최종 금액을 확인하세요.
