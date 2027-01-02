---
title: "AI 판독기 웹앱을 만든 비개발자 이야기: AI 글 판독은 어디까지 믿을 수 있을까?"
description: "코딩 모르는 경영학도가 남은 AI 구독 사용량으로 Gemini와 Grok을 함께 써서 만든 AI 판독기 이야기와 AI 글 판독의 원리, 오탐 가능성을 정리했습니다."
seoTitle: "AI 판독기 제작기, AI 글 판독 믿을 수 있을까?"
seoDescription: "비개발자가 Gemini·Grok으로 AI 탐지 사이트를 만든 후기와 검색 수요에서 얻은 교훈, AI 글 판독의 원리와 한계"
locale: "ko"
translationKey: "ai-detector-web-app-gemini-grok"
publishedAt: "2027-01-04"
updatedAt: "2027-01-04"
lastVerified: "2027-01-04"
category: "comparison_methodology"
isDraft: false
hasOriginalScreenshots: false
summaryPoints: ["저는 코딩을 모르는 경영학도이고, AI 구독을 해 놓고 사용량이 남아 있으면 아깝다는 생각에 Gemini와 Grok으로 AI 판독기 aiforens.com을 만들었습니다.", "만들고 나니 찾는 사람이 적었습니다. 교수는 1명이고 학생은 1,000명이라는 점에서, 만들기 전에 누가 얼마나 필요로 하는지부터 봐야 한다는 걸 배웠습니다.", "AI 글 판독 결과는 가능성일 뿐입니다. 사람이 쓴 글을 AI가 쓴 글로 잘못 판단하는 오탐이 생길 수 있으므로 참고용 1차 판독으로만 쓰세요."]
screenshotSlots: []
---

AI 판독기는 어떤 글을 AI가 썼을 가능성이 있는지 추정하는 도구입니다. 결과를 확정적인 증거로 볼 수는 없습니다. 저는 이런 AI 탐지 사이트를 코딩 없이 직접 만들어 보고, 만드는 일과 사람들이 찾는 일은 다르다는 것도 알게 됐습니다.

AI로 쓴 과제, 자소서, 논문… 교수님이나 회사 HR은 이걸 어떻게 판단할까요? 그 생각이 들어서 코딩 모르는 경영학도가 AI 판독 웹앱([aiforens.com](https://aiforens.com/))을 만들어 봤습니다. 그런데 만들고 나서야 깨달았어요. 교수 1명보다 학생 1,000명이 쓰는 앱을 만들었어야 했다는 걸요. [썸 궁합 테스트를 만든 Grok 첫 구독기](/ko/guides/grok-first-subscription/), [Gemini로 만든 로또 번호 추첨기](/ko/guides/non-developer-gemini-web-app/), [AI 구독 실부담 이야기](/ko/guides/i-paid-full-price-for-every-ai/)에 이은 네 번째 이야기입니다.

## 왜 AI 판독 웹앱을 만들게 됐나요?

대학생들이 AI로 논문을 쓰고, 과제를 하고, 자소서를 쓴다는 기사를 읽은 것이 계기였습니다. 대학교수나 회사 채용 담당자 입장에서는 판단하기 꽤 힘들겠다는 생각이 들었어요. 교수님이라면 AI로 쓴 과제인지 체크하고 싶지 않을까요? 회사라면 AI로 쓴 자소서를 진정성 면에서 의심하게 되지 않을까요?

솔직한 이유도 하나 더 있습니다. AI 구독료를 내고 있는데 토큰이나 사용량이 남아 있는 걸 보면 왠지 돈을 허투루 쓰는 느낌이 들거든요. 그래서 뭐라도 만들어서 일상생활의 불편한 점을 조금이라도 개선해 보자고 생각했습니다.

## AI에게 글을 확인시켜 보니 어땠나요?

다른 사람들이 쓴 글을 그냥 AI에 넣어 보니, AI로 작성했을 가능성이 아주 높고 AI가 흔히 사용하는 구조가 확인됐다는 판단이 나왔습니다. 요즘은 카톡으로도 AI를 활용해 글을 쓰는 사람이 많아서 그런 글도 AI로 체크해 봤어요. 그때 처음 든 생각은 "우와, 이거 필요하겠는데?"였습니다. 그래서 AI가 쓴 글을 체크하는 사이트 AIforens.com을 만들었습니다.

이 앱은 Gemini와 Grok을 함께 이용해서 만들었어요. 첫 번째 웹앱은 Grok으로, 두 번째는 Gemini로 만들었는데, 웹앱을 만드는 방식이 저도 조금씩 발전하고 있습니다.

## AI 판독기는 어떤 원리로 AI가 쓴 글을 찾나요?

AI 판독기는 글쓴이를 직접 확인하는 것이 아니라, 글에 나타난 패턴이 AI가 만든 글과 얼마나 비슷한지 추정합니다. 방법은 도구마다 다릅니다.

예를 들어 OpenAI가 2023년에 공개했다가 종료한 분류기는 같은 주제로 사람이 쓴 글과 AI가 쓴 글을 짝지어 학습한 언어 모델이었습니다. 2023년 스탠퍼드 연구진은 여러 AI 탐지기가 문장의 **퍼플렉서티(Perplexity)**를 단서로 본다고 설명했습니다. 퍼플렉서티는 쉽게 말해 이어지는 단어가 언어 모델에게 얼마나 예상하기 쉬운지를 나타내는 값입니다.

[AIforens](https://aiforens.com/)는 사이트 안내에 따르면 문장 패턴과 파일 기록을 종합해 1차 참고 판독을 제공합니다. 판독은 브라우저 안에서 처리되며, 글과 파일을 서버로 보내지 않는다고 밝혀 두었습니다.

## AI 탐지 사이트 결과는 얼마나 믿을 수 있나요?

AI 탐지 결과만으로 누가 글을 썼는지 단정하면 안 됩니다. 오탐(False Positive)은 사람이 직접 쓴 글인데도 AI가 쓴 글로 표시되는 경우입니다.

- **OpenAI:** 자체 AI 텍스트 분류기를 낮은 정확도 때문에 2023년 7월 20일부터 제공하지 않는다고 밝혔습니다. OpenAI는 짧은 글에서 특히 신뢰하기 어렵고, 분류기를 주요 의사결정 도구로 쓰면 안 된다고 했습니다. 당시 분류기는 영어 외의 언어에서도 성능이 크게 떨어졌습니다. ([OpenAI 원문](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/))
- **스탠퍼드 연구진:** 2023년 《Patterns》에 실린 연구에서 영어가 모국어가 아닌 사람이 쓴 TOEFL 에세이를 여러 AI 탐지기가 AI 글로 잘못 분류하는 경우가 많았다고 보고했습니다. ([논문 원문](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/))
- **밴더빌트 대학교:** 2023년 8월 오탐, 비원어민에 대한 편향, 작동 방식의 불투명성, 개인정보 문제를 들어 Turnitin의 AI 탐지 기능을 끈다고 발표했습니다. ([밴더빌트 대학교 안내](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/))

위 자료는 2023년에 조사된 도구들에 관한 것이며, 현재의 모든 AI 탐지 사이트나 AIforens를 측정한 결과는 아닙니다. 그래도 판독 결과를 근거로 학생의 성적이나 지원자의 합격을 결정하기 전에 다른 자료와 작성자의 설명을 함께 봐야 한다는 점은 참고할 만합니다.

## 만들어 보니 결과는 어땠나요?

결과는… 딱히 검색량이 없더라고요. 만들 때는 분명 필요할 것 같았는데, 정작 찾는 사람이 적었던 거예요.

그런데 최근 GitHub에서 1위가 "AI 티 안 나게 고쳐주는 기능"이라는 소식을 듣고 "아차" 했습니다. 당연히 조금 더 생각했어야 했어요. 교수는 1명이고 학생은 1,000명인데, 1,000명이 쓰는 앱을 만드는 게 맞는 거죠. 1명이 쓰는 앱은 별로 효용 가치가 없다는 것을 알게 되었습니다.

여기서 '교수 1명, 학생 1,000명'은 실제 통계가 아니라 제가 사용자 쪽을 뒤늦게 비교하며 떠올린 비유입니다. 제품이 실제 고객의 필요에 맞는 상태를 제품·시장 적합성(Product-Market Fit)이라고 하는데, 저는 내 눈으로 필요해 보이는 기능을 먼저 만들고 나서야 그 기능을 찾는 사람이 있는지 확인한 셈입니다.

| 구분 | 제가 처음 생각한 것 | 만들고 나서 배운 것 |
| --- | --- | --- |
| 사용자 | 과제와 자소서를 검토하는 교수, HR | 글을 직접 쓰는 학생이 훨씬 많다는 점도 함께 봐야 했음 |
| 수요 확인 | "이거 필요하겠는데?"라는 제 느낌 | 실제로 검색하는 사람이 있는지 먼저 확인 |
| 만드는 순서 | 아이디어 → 웹앱 제작 → 반응 확인 | 사용자 질문 수집 → 작은 시제품 → 반응을 보고 개선 |
| AI 구독 활용 | 남은 사용량으로 무엇이든 만들어 보기 | 남은 사용량 일부를 수요 조사에도 쓰기 |

## 남은 AI 구독 사용량으로 웹앱을 만들면 비용은 얼마인가요?

이미 구독 중인 AI의 사용 한도 안에서 만든다면 앱 하나 때문에 새 요금제를 추가하지 않아도 됩니다. 새로 결제하려는 분이라면 무료 요금제부터 써 보세요. 아래는 Gemini와 Grok 가운데 고를 때 참고할 수 있는 공식 가격으로, 이 사이트에 기록된 데이터입니다.

| 서비스 | 요금제 | 미국 웹 가격 | 한국 웹 가격 |
| --- | --- | --- | --- |
| Gemini | Free | $0/월 | 0원/월 |
| Gemini | Google AI Plus | $4.99/월(세금 별도) | 7,500원/월(부가세 포함) |
| Gemini | Google AI Pro | $19.99/월(세금 별도) | 29,000원/월(부가세 포함) |
| Grok | Free | $0/월 | 확인된 한국 가격 없음 |
| Grok | Plus | $8/월(세금·수수료 별도) | 확인된 한국 가격 없음 |
| Grok | Premium | $30/월(세금·수수료 별도) | 확인된 한국 가격 없음 |

두 AI를 함께 쓰겠다고 처음부터 둘 다 유료로 결제할 필요는 없습니다. 사용 한도는 [Gemini 요금제](/ko/tools/gemini/)와 [Grok 요금제](/ko/tools/grok/)에서 확인하고, 도메인이나 호스팅처럼 웹앱 운영에 드는 비용은 AI 구독료와 따로 계산하세요.

## 다음 웹앱을 만들기 전에 무엇을 확인하면 될까요?

제 실수를 반복하지 않으려면 만들기 전에 아래 항목을 확인해 보세요.

- [ ] 이 앱을 쓸 사람을 한 문장으로 적을 수 있다.
- [ ] 글을 검사하는 사람뿐 아니라 글을 쓰는 사람에게도 필요한 기능인지 살펴봤다.
- [ ] 대상 사용자가 검색창에 어떤 단어를 입력할지 적어 보고 실제 검색 수요를 확인했다.
- [ ] 잠재 사용자에게 지금 어떻게 그 문제를 해결하는지 물어봤다.
- [ ] 전체 기능을 만들기 전에 작은 시제품으로 반응을 볼 수 있다.
- [ ] 다른 사람의 글을 AI에 넣기 전에 이름과 연락처 같은 개인정보를 지운다.
- [ ] 현재 구독의 남은 사용량과 추가 결제 필요 여부를 확인했다.

지금은 aiforens.com이 AI 판독기 역할을 하고 있지만, 앞으로는 AI 티가 안 나게 글과 사진을 수정해 주는 기능을 넣어서 전천후 앱으로 만들어야겠습니다. 다만 학교나 회사마다 AI 사용 규정이 다를 수 있으니, 과제나 지원서에 AI를 쓸 때는 해당 규정을 먼저 확인하고 따라야 합니다. AI로 쓴 글인지 궁금하다면 [aiforens.com](https://aiforens.com/)에서 먼저 확인해 볼 수 있습니다. 단, 결과는 참고용 1차 판독이에요.

## 자주 묻는 질문

### 코딩을 몰라도 AI 판독기 같은 웹앱을 만들 수 있나요?

저는 코딩을 모르는 경영학도이지만 Gemini와 Grok을 함께 이용해 AI 판독 웹앱을 만들었습니다. 만들기 전에 누가 쓸 앱인지, 그 사람들이 실제로 찾는 기능인지부터 확인하는 것을 권합니다.

### AI 글 판독 결과만으로 AI가 썼다고 확정할 수 있나요?

아니요. AI 판독기는 문장의 패턴을 보고 가능성을 추정합니다. 사람이 쓴 글이 AI 글로 표시될 수도 있으므로 결과는 참고용으로만 쓰고, 작성 과정이나 다른 근거를 함께 확인해야 합니다.

### 카톡처럼 짧은 글도 AI 탐지 사이트로 확인할 수 있나요?

확인해 볼 수는 있지만 짧은 글일수록 결과를 더 조심스럽게 봐야 합니다. OpenAI도 이전에 운영한 자사 분류기가 짧은 글에서 매우 불안정했다고 밝혔습니다.

### 남은 AI 구독 사용량으로 웹앱을 만들려면 추가 구독이 필요한가요?

기존 구독의 사용 한도 안에서 만들 수 있다면 추가 구독은 필요하지 않습니다. 한도를 넘거나 필요한 기능이 없을 때 Gemini와 Grok의 공식 가격을 비교해 결정하세요.

## 함께 확인할 내용

- [Grok 첫 구독 경험](/ko/guides/grok-first-subscription/)
- [비개발자가 Gemini로 웹앱 만들기](/ko/guides/non-developer-gemini-web-app/)
- [AI 구독 정가로만 내던 시절](/ko/guides/i-paid-full-price-for-every-ai/)
- 썸남닷컴 시리즈: [썸남 테스트 제작기](https://ssumnam.com/guide/how-ssumnam-was-made/) · [사주 궁합을 썸 테스트에 붙인 이유](https://ssumnam.com/guide/why-saju-compatibility-on-ssum-test/)
- 같은 경험담의 다른 각도: [썸 상대 카톡이 AI가 써 준 것 같을 때](https://ssumnam.com/guide/ssum-kakao-ai-reply/)

## 출처

- 운영자 본인의 경험담 「코딩 모르는 경영학도의 AI 사용기」 네 번째 이야기
- [OpenAI, New AI classifier for indicating AI-written text (2023)](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)
- [Liang 외, GPT detectors are biased against non-native English writers, Patterns (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)
- [Vanderbilt University, Guidance on AI Detection (2023)](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/)
- [AIforens 서비스 안내](https://aiforens.com/)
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
      "name": "코딩을 몰라도 AI 판독기 같은 웹앱을 만들 수 있나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "저는 코딩을 모르는 경영학도이지만 Gemini와 Grok을 함께 이용해 AI 판독 웹앱을 만들었습니다. 만들기 전에 누가 쓸 앱인지, 그 사람들이 실제로 찾는 기능인지부터 확인하는 것을 권합니다."
      }
    },
    {
      "@type": "Question",
      "name": "AI 글 판독 결과만으로 AI가 썼다고 확정할 수 있나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "아니요. AI 판독기는 문장의 패턴을 보고 가능성을 추정합니다. 사람이 쓴 글이 AI 글로 표시될 수도 있으므로 결과는 참고용으로만 쓰고, 작성 과정이나 다른 근거를 함께 확인해야 합니다."
      }
    },
    {
      "@type": "Question",
      "name": "카톡처럼 짧은 글도 AI 탐지 사이트로 확인할 수 있나요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "확인해 볼 수는 있지만 짧은 글일수록 결과를 더 조심스럽게 봐야 합니다. OpenAI도 이전에 운영한 자사 분류기가 짧은 글에서 매우 불안정했다고 밝혔습니다."
      }
    },
    {
      "@type": "Question",
      "name": "남은 AI 구독 사용량으로 웹앱을 만들려면 추가 구독이 필요한가요?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "기존 구독의 사용 한도 안에서 만들 수 있다면 추가 구독은 필요하지 않습니다. 한도를 넘거나 필요한 기능이 없을 때 Gemini와 Grok의 공식 가격을 비교해 결정하세요."
      }
    }
  ]
}
</script>
