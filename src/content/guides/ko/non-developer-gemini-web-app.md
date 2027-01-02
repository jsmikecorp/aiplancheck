---
title: "비개발자가 Gemini로 웹앱을 만들며 겪은 것: 로또 번호 생성기 제작기"
description: "코딩을 모르는 경영학도가 Gemini로 로또 번호 생성기 웹앱을 만들며 겪은 학습 과정, Netlify·GitHub 용어, Grok과의 사용감 차이, 공식 요금제 가격을 정리했습니다."
seoTitle: "비개발자가 Gemini로 웹앱 만들기, 겪은 일과 요금제"
seoDescription: "코딩 모르는 경영학도의 Gemini 웹앱 제작기. Netlify·GitHub 용어, Grok과 사용감 비교, Google AI 요금제 공식 가격"
locale: "ko"
translationKey: "non-developer-gemini-web-app"
publishedAt: "2027-01-06"
updatedAt: "2027-01-06"
lastVerified: "2027-01-06"
category: "comparison_methodology"
isDraft: false
hasOriginalScreenshots: true
summaryPoints:
  - "저는 코딩을 모르는 경영학도이고, 두 번째 웹앱인 로또 번호 생성기는 Gemini로 만들었습니다."
  - "처음에는 Gemini가 알려 주는 단계를 사이트마다 하나씩 따라가야 해서 힘들었습니다. Netlify와 GitHub가 무엇인지부터 배워야 했기 때문입니다."
  - "그래도 저는 원하는 것을 글로 적으면 바로 만들어 주는 Grok이 아직까지 가장 편합니다. 요금제는 먼저 무료로 써 보고, 막히는 작업이 생겼을 때 공식 가격을 비교해 고르세요."
screenshotSlots: []
---

<span translate="no" class="notranslate">Gemini</span>로 웹앱 만들기는 코딩을 몰라도 시작할 수 있습니다. 다만 제가 처음 만들 때는 <span translate="no" class="notranslate">AI</span>가 알려 주는 단계를 하나씩 따라가는 과정이 생각보다 어려웠습니다.

저는 코딩의 코자도 모르는 경영학도이고, 주로 엑셀만 써 왔습니다. <span translate="no" class="notranslate">Grok</span>, <span translate="no" class="notranslate">ChatGPT</span>, <span translate="no" class="notranslate">Gemini AI Pro</span>, <span translate="no" class="notranslate">Claude</span>, <span translate="no" class="notranslate">Muse</span>, 피클을 써 보며 웹앱을 만들어 봤습니다. 첫 번째 이야기인 [Grok 첫 구독 경험](/ko/guides/grok-first-subscription/)에 이어, 이번에는 <span translate="no" class="notranslate">Gemini</span>로 만든 두 번째 웹앱 이야기입니다.

## 두 번째 웹앱은 왜 Gemini로 만들었나요?

두 번째 웹앱은 매주 로또를 사는 습관에서 시작했습니다. 저는 20년 가까이 매주 5,000원씩 로또를 샀는데, 2등은 한 번도 되지 않았습니다. 그래서 통계적으로 많이 나온 번호를 참고하는 번호 생성기를 만들어 보기로 했고, 이때 사용한 도구가 <span translate="no" class="notranslate">Gemini</span>였습니다. 만든 계기와 로또 확률 이야기는 [로또GPT 제작기](https://lottogpt.co.kr/guide/20-year-lotto-buyer-number-generator/)에 따로 정리했습니다.

<figure>
  <img src="/images/guides/lottogpt-generator-screen.webp" alt="Gemini로 만든 로또GPT 무료 번호 생성기 화면: 상단 메뉴, 사주 오행 번호 배너, 추첨기 속 번호 공" width="871" height="859" loading="lazy" decoding="async" style="max-width:100%;height:auto;border:1px solid #e2e8f0;border-radius:12px;" />
  <figcaption style="font-size:0.8rem;color:#64748b;margin-top:0.4rem;">Gemini로 만든 로또 번호 생성기 웹앱 화면.</figcaption>
</figure>

## Gemini가 시키는 단계를 따라가는 게 왜 힘들었나요?

그때의 <span translate="no" class="notranslate">Gemini</span>는 완성된 사이트를 한 번에 올려 주기보다, 해야 할 단계를 알려 주고 제가 직접 따라 하게 하는 방식이었습니다. 문제는 그 단계가 여러 사이트에 걸쳐 있었다는 점입니다.

<span translate="no" class="notranslate">Netlify</span>가 뭔지, <span translate="no" class="notranslate">GitHub</span>가 뭔지 모르는 상태에서 안내를 따라가려니 단어 하나하나가 새로웠습니다. 그래도 하나하나 공부한다는 생각으로 끝까지 해냈습니다.

| 용어 | 쉬운 설명 | 제가 헷갈렸던 점 |
| --- | --- | --- |
| <span translate="no" class="notranslate">GitHub</span> | 만든 파일과 수정 기록을 보관하는 온라인 저장 공간 | 파일을 올리는 곳과 사이트가 보이는 곳이 다르다는 점 |
| <span translate="no" class="notranslate">Netlify</span> | 저장한 파일을 인터넷 주소로 보여 주는 웹 호스팅 서비스 | 저장과 공개가 별개의 단계라는 점 |
| 배포 | 만든 파일을 실제 주소에서 볼 수 있게 올리는 일 | 수정한 뒤 다시 올려야 화면에 반영된다는 점 |
| 도메인 | ssumnam.com처럼 사람이 읽는 사이트 주소 | 호스팅 서비스의 기본 주소와 따로 연결해야 한다는 점 |

## Gemini와 Grok은 사용감이 어떻게 달랐나요?

제 경험으로는 <span translate="no" class="notranslate">Grok</span>이 가장 편했습니다. 원하는 기능과 결과물을 글로 차근차근 적기만 하면 바로 웹앱이 만들어졌기 때문입니다. 반면 로또 번호 생성기를 만들 때의 <span translate="no" class="notranslate">Gemini</span>는 단계를 따라가는 수고가 더 컸습니다.

다만 이것은 제가 각 도구를 쓰던 시점의 경험입니다. 지금은 <span translate="no" class="notranslate">Gemini</span>도 웹앱과 <span translate="no" class="notranslate">Google Sheet</span>를 한 번에 만들어 주는 것을 보고 있습니다. 도구는 빠르게 바뀌니, 예전의 사용감만으로 지금을 판단하지 않는 편이 좋습니다.

| 비교 항목 | Grok (첫 번째 웹앱 때) | Gemini (두 번째 웹앱 때) |
| --- | --- | --- |
| 요청 방식 | 원하는 결과를  평범한 글로 설명 | 안내된 단계를 순서대로 따라감 |
| 제가 느낀 난이도 | 가장 편했음 | 낯선 용어 때문에 힘들었음 |
| 지금 보이는 변화 | 여전히 편하게 쓰고 있음 | 웹앱과 시트를 한 번에 만들어 주는 모습을 봄 |

## 비개발자가 AI로 사이트를 만든다면 어떤 요금제가 필요할까요?

먼저 무료 요금제로 작은 페이지 하나를 만들어 보고, 사용량이나 기능이 부족할 때 유료 요금제를 비교하는 순서를 권합니다. 아래는 이 사이트 데이터에 기록된 공식 가격입니다.

| 서비스 | 요금제 | 공식 가격 |
| --- | --- | --- |
| <span translate="no" class="notranslate">Gemini</span> | Free | 0원 |
| <span translate="no" class="notranslate">Gemini</span> | Google AI Plus | 미국 웹 $4.99/월, 한국 웹 7,500원/월(부가세 포함) |
| <span translate="no" class="notranslate">Gemini</span> | Google AI Pro | 미국 웹 $19.99/월, 한국 웹 29,000원/월(부가세 포함) |
| <span translate="no" class="notranslate">Grok</span> | Plus | 미국 웹 $8/월(세금·수수료 별도) |
| <span translate="no" class="notranslate">Grok</span> | Premium | 미국 웹 $30/월(세금·수수료 별도) |

웹앱 하나를 만드는 데 어떤 요금제가 필요한지는 사람마다 작업량에 따라 다릅니다. 가격과 한도는 [Gemini 요금제](/ko/tools/gemini/)와 [Grok 요금제](/ko/tools/grok/)에서 비교할 수 있습니다.

## 처음 만드는 사람을 위한 체크리스트

1. **결과물 먼저 적기**: 어떤 화면이 나오고, 버튼을 누르면 무슨 일이 생기면 되는지 글로 적으세요.
2. **용어 메모하기**: 모르는 서비스 이름이 나오면 뜻을 한 줄로 적어 두세요.
3. **작게 시작하기**: 처음부터 큰 사이트보다 페이지 하나로 시작하세요.
4. **화면 확인하기**: 만들어진 화면이 요청한 내용과 같은지 직접 눌러 보세요.
5. **비용 확인하기**: 유료 요금제로 바꾸기 전에 공식 가격과 결제 화면의 최종 금액을 확인하세요.

저는 6개월에서 1년쯤 뒤에는 <span translate="no" class="notranslate">AI</span>가 이런 과정을 거의 대신해 줄 거라고 기대합니다.

## 자주 묻는 질문

### 코딩을 몰라도 Gemini로 웹앱을 만들 수 있나요?

네, 시작할 수는 있습니다. 다만 처음에는 GitHub, Netlify 같은 용어와 배포 단계를 이해해야 해서 시간이 걸릴 수 있습니다. 원하는 결과를 구체적으로 적고 작은 페이지부터 만들어 보세요.

### Netlify와 GitHub는 무엇이 다른가요?

GitHub는 파일과 수정 기록을 보관하는 곳이고, Netlify는 그 파일을 인터넷 주소로 보여 주는 호스팅 서비스입니다. 저장과 공개를 나눠서 생각하면 이해하기 쉽습니다.

### Gemini와 Grok 중 어떤 것이 더 쉬운가요?

제 경험으로는 Grok이 가장 편했습니다. 하지만 도구는 계속 바뀌고 있고, Gemini도 지금은 웹앱을 한 번에 만들어 주는 모습을 보이고 있어 직접 같은 요청을 넣어 비교해 보는 것이 좋습니다.

### Gemini로 사이트를 만들려면 유료 요금제가 꼭 필요한가요?

꼭 필요하다고 말할 수는 없습니다. 무료 요금제로 먼저 해 보고, 사용량이 부족할 때 공식 가격을 비교해 결정하세요.

## 함께 확인할 내용

- 첫 번째 이야기: [Grok 첫 구독 경험](/ko/guides/grok-first-subscription/)
- [Gemini 요금제](/ko/tools/gemini/) · [Grok 요금제](/ko/tools/grok/) · [AI 요금 비교 계산기](/ko/compare/)
- 같은 경험담의 다른 각도: [20년 로또 구매자가 만든 무료 번호 생성기 이야기](https://lottogpt.co.kr/guide/20-year-lotto-buyer-number-generator/) · [사주 궁합을 썸 테스트에 붙인 이유](https://ssumnam.com/guide/why-saju-compatibility-on-ssum-test/)
- 썸남 테스트를 만든 이야기: [썸남 테스트 제작기](https://ssumnam.com/guide/how-ssumnam-was-made/)
- 이어지는 경험담: [AI 판독기 웹앱을 만든 비개발자 이야기](/ko/guides/ai-detector-web-app-gemini-grok/)

## 출처

- 운영자 본인의 경험담 「코딩의 코자도 모르는 경영학도의 AI 사용기」 두 번째 이야기
- [Google AI 요금제 공식 안내](https://one.google.com/about/google-ai-plans/)
- [Grok 요금제](https://grok.com/pricing)

가격과 기능은 바뀔 수 있습니다. 결제 전 공식 페이지와 결제 화면의 최종 금액을 확인하세요.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "ko",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "코딩을 몰라도 Gemini로 웹앱을 만들 수 있나요?",
      "acceptedAnswer": { "@type": "Answer", "text": "네, 시작할 수는 있습니다. 다만 처음에는 GitHub, Netlify 같은 용어와 배포 단계를 이해해야 해서 시간이 걸릴 수 있습니다. 원하는 결과를 구체적으로 적고 작은 페이지부터 만들어 보세요." }
    },
    {
      "@type": "Question",
      "name": "Netlify와 GitHub는 무엇이 다른가요?",
      "acceptedAnswer": { "@type": "Answer", "text": "GitHub는 파일과 수정 기록을 보관하는 곳이고, Netlify는 그 파일을 인터넷 주소로 보여 주는 호스팅 서비스입니다. 저장과 공개를 나눠서 생각하면 이해하기 쉽습니다." }
    },
    {
      "@type": "Question",
      "name": "Gemini와 Grok 중 어떤 것이 더 쉬운가요?",
      "acceptedAnswer": { "@type": "Answer", "text": "제 경험으로는 Grok이 가장 편했습니다. 하지만 도구는 계속 바뀌고 있고, Gemini도 지금은 웹앱을 한 번에 만들어 주는 모습을 보이고 있어 직접 같은 요청을 넣어 비교해 보는 것이 좋습니다." }
    },
    {
      "@type": "Question",
      "name": "Gemini로 사이트를 만들려면 유료 요금제가 꼭 필요한가요?",
      "acceptedAnswer": { "@type": "Answer", "text": "꼭 필요하다고 말할 수는 없습니다. 무료 요금제로 먼저 해 보고, 사용량이 부족할 때 공식 가격을 비교해 결정하세요." }
    }
  ]
}
</script>
