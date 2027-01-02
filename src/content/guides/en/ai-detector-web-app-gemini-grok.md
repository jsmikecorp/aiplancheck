---
title: "Building an AI Detector Web App as a Non-Developer"
description: "A non-developer built an AI detector with Gemini and Grok. Lessons on user demand, and how AI text detection works and where it fails."
seoTitle: "Building an AI Detector Web App as a Non-Developer"
seoDescription: "A non-developer built an AI detector with Gemini and Grok. Lessons on user demand, and how AI text detection works and where it fails."
locale: "en"
translationKey: "ai-detector-web-app-gemini-grok"
publishedAt: "2027-01-04"
updatedAt: "2027-01-04"
lastVerified: "2027-01-04"
category: "comparison_methodology"
isDraft: false
hasOriginalScreenshots: false
summaryPoints: ["I am a business major who doesn't know how to code. I used the AI subscriptions I was already paying for to build the AI detector aiforens.com with Gemini and Grok.", "After building it, I found that few people were searching for it. There is one professor for a thousand students: I learned to check who needs an app, and how many of them there are, before building it.", "AI text detection only estimates a likelihood. Detectors can falsely flag human writing, so treat the result as an initial reference check."]
screenshotSlots: []
---

An AI detector estimates whether a piece of text is likely to have been written by AI. It cannot prove who wrote it. I built an AI detection site without coding, and I also learned that being able to build something is different from having people want it.

Assignments, cover letters, papers written with AI… how do professors or HR staff judge these? That question led me, a business major who knows nothing about coding, to build an AI detection web app, [aiforens.com](https://aiforens.com/). Only after I built it did I realize that I should have made an app for a thousand students rather than one professor. This is the fourth story in my series, after [my first Grok subscription](/guides/grok-first-subscription/), [the lotto number generator I built with Gemini](/guides/non-developer-gemini-web-app/), and [my AI subscription costs](/guides/i-paid-full-price-for-every-ai/).

## Why did I decide to build an AI detector?

It started with an article about university students using AI to write papers, complete assignments, and write job application essays. I thought this must be very hard for professors and recruiters. Wouldn't a professor want to check whether an assignment was written by AI? Wouldn't a company question the sincerity of an AI-written application essay?

To be honest, there was another reason. When I'm paying for an AI subscription and see leftover tokens or usage, I feel like I'm wasting money. So I wanted to make something that would ease a small inconvenience in everyday life.

## What happened when I asked AI to check some writing?

I ran other people's writing through AI, and it said the text was very likely written with AI because it contained structures that AI commonly uses. Many people now use AI for KakaoTalk messages too, so I checked some of those as well. My first thought was, "Wow, people could really use this." That's how I came to build AIforens.com, a site that checks whether text was written by AI.

I built this app using Gemini and Grok together. I made my first web app with Grok and my second with Gemini, and I can see that the way I build web apps is gradually improving.

## How do AI detectors find AI-written text?

AI detectors don't directly identify the author. They estimate how closely the patterns in a text resemble AI-generated writing, and different tools use different methods.

For example, the classifier OpenAI released and later retired in 2023 was a language model trained on pairs of human-written and AI-written texts on the same topics. A 2023 study by Stanford researchers explained that many GPT detectors rely on **perplexity**, which, put simply, measures how predictable the words in a text are to a language model.

According to its website, [AIforens](https://aiforens.com/) combines sentence patterns and file records to provide an initial reference check. The site says that checking happens in the browser and that texts and files are not sent to a server.

## Can you trust the results of an AI detection site?

No AI detection result should be the sole basis for deciding who wrote a text. A **false positive** happens when a detector labels writing that a person wrote themselves as AI-written.

- **OpenAI:** OpenAI says its AI text classifier has been unavailable since July 20, 2023, because of its low rate of accuracy. It said the classifier was very unreliable on short texts and should not be used as a primary decision-making tool. That classifier also performed significantly worse in languages other than English. ([OpenAI announcement](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/))
- **Stanford researchers:** In a 2023 study published in *Patterns*, several AI detectors frequently misclassified TOEFL essays written by non-native English speakers as AI-generated. ([Full paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/))
- **Vanderbilt University:** In August 2023, Vanderbilt announced that it was disabling Turnitin's AI detection tool, citing false positives, bias against non-native English speakers, a lack of transparency, and privacy concerns. ([Vanderbilt guidance](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/))

These sources concern tools examined in 2023. They are not measurements of every current AI detection site, or of AIforens. Even so, they are a good reason to look at other evidence and hear from the writer before using a detection result to affect a student's grade or an applicant's chances.

## What happened after I launched it?

The result was that there was hardly any search volume. When I was building it, I was sure people would need it, but few people were actually looking for it.

Then I recently heard that the number one project on GitHub was a tool for editing writing so it doesn't look like AI, and I realized my mistake. I should have thought about this more. There is one professor and a thousand students, so it makes more sense to build the app that a thousand students use. I learned that an app used by only one person has limited value.

"One professor and a thousand students" is my illustration, not a statistic. When a product meets what customers actually need, it's called **product-market fit**. I built a feature that seemed necessary to me, and only afterward checked whether anyone was looking for it.

| Aspect | What I thought at first | What I learned afterward |
| --- | --- | --- |
| Users | Professors and HR staff reviewing assignments and applications | I should also have considered the much larger number of students writing them |
| Checking demand | My feeling that people could use this | Check first whether people actually search for it |
| Order of work | Idea → build the web app → see the response | Collect user questions → small prototype → improve based on response |
| Using AI subscriptions | Use leftover usage to build anything | Spend some of the leftover usage on checking demand |

## What does it cost to build a web app with leftover AI subscription usage?

If you stay within the limits of an AI subscription you already have, you don't need to add a new plan for one app. If you're starting out, try a free plan first. To compare the two tools I used, the table below shows the current official Gemini and Grok prices recorded in this site's data.

| Service | Plan | US web price | Korea web price |
| --- | --- | --- | --- |
| Gemini | Free | $0/month | ₩0/month |
| Gemini | Google AI Plus | $4.99/month (plus tax) | ₩7,500/month (VAT included) |
| Gemini | Google AI Pro | $19.99/month (plus tax) | ₩29,000/month (VAT included) |
| Grok | Free | $0/month | No verified Korean price |
| Grok | Plus | $8/month (plus taxes and fees) | No verified Korean price |
| Grok | Premium | $30/month (plus taxes and fees) | No verified Korean price |

You don't need to pay for both AI tools from the start just to use them together. Check usage limits on the [Gemini plans](/tools/gemini/) and [Grok plans](/tools/grok/) pages, and budget for costs such as a domain or hosting separately from AI subscriptions.

## What should you check before building your next web app?

To avoid repeating my mistake, go through this checklist before you start building.

- [ ] I can describe in one sentence who will use this app.
- [ ] I have considered the people who write the content, not only the people who review it.
- [ ] I have written down what those users would type into a search engine and checked actual search demand.
- [ ] I have asked potential users how they solve this problem today.
- [ ] I can test the response with a small prototype before building every feature.
- [ ] I remove names, contact details, and other personal information before putting someone else's writing into an AI tool.
- [ ] I have checked my remaining subscription usage and whether I need to pay for anything more.

Right now aiforens.com works as an AI detector. In the future, I'd like to add a feature that edits text and photos so they don't look like AI, making it an all-purpose app. Schools and companies may have their own rules on AI use, however, so check and follow those rules before using AI for assignments or applications. If you're curious whether a text was written by AI, you can check it at [aiforens.com](https://aiforens.com/). The result is only an initial reference check.

## Frequently Asked Questions

### Can I build a web app like an AI detector without knowing how to code?

I am a business major who doesn't know how to code, and I built an AI detection web app using Gemini and Grok together. Before building, I recommend checking who will use the app and whether those people are actually looking for it.

### Can an AI detector prove that a text was written by AI?

No. An AI detector estimates likelihood from patterns in the text. Human writing can be flagged as AI-written, so use the result only as a reference and consider the writing process and other evidence.

### Can AI detection sites check short texts such as chat messages?

You can try, but be more cautious with shorter texts. OpenAI said its former classifier was very unreliable on short texts.

### Do I need another subscription to build a web app with leftover AI usage?

Not if you can build it within your existing subscription limits. If you reach a limit or need a feature you don't have, compare the official prices of Gemini and Grok before deciding.

## Related reading

- [My first Grok subscription](/guides/grok-first-subscription/)
- [Building a web app with Gemini as a non-developer](/guides/non-developer-gemini-web-app/)
- [I paid full price for every AI subscription](/guides/i-paid-full-price-for-every-ai/)
- ssumnam.com series (Korean): [How the ssumnam test was made](https://ssumnam.com/guide/how-ssumnam-was-made/) · [Why I added saju compatibility to the ssumnam test](https://ssumnam.com/guide/why-saju-compatibility-on-ssum-test/)
- Another angle on this story: [When your crush's KakaoTalk message looks AI-written](https://ssumnam.com/guide/ssum-kakao-ai-reply/) (Korean)

## Sources

- The site operator's own account, fourth story in the series about building AI projects as a business major who can't code
- [OpenAI, New AI classifier for indicating AI-written text (2023)](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)
- [Liang et al., GPT detectors are biased against non-native English writers, Patterns (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)
- [Vanderbilt University, Guidance on AI Detection (2023)](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/)
- [AIforens website](https://aiforens.com/)
- [Official Google AI plans](https://one.google.com/about/google-ai-plans/)
- [Grok pricing](https://grok.com/pricing)

Prices and features can change. Check the official page and the final amount on the payment screen before paying.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "en",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I build a web app like an AI detector without knowing how to code?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "I am a business major who doesn't know how to code, and I built an AI detection web app using Gemini and Grok together. Before building, I recommend checking who will use the app and whether those people are actually looking for it."
      }
    },
    {
      "@type": "Question",
      "name": "Can an AI detector prove that a text was written by AI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. An AI detector estimates likelihood from patterns in the text. Human writing can be flagged as AI-written, so use the result only as a reference and consider the writing process and other evidence."
      }
    },
    {
      "@type": "Question",
      "name": "Can AI detection sites check short texts such as chat messages?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can try, but be more cautious with shorter texts. OpenAI said its former classifier was very unreliable on short texts."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need another subscription to build a web app with leftover AI usage?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Not if you can build it within your existing subscription limits. If you reach a limit or need a feature you don't have, compare the official prices of Gemini and Grok before deciding."
      }
    }
  ]
}
</script>
