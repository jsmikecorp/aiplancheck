---
title: "Paying for Claude in the App Could Cost Over ₩1.8M Extra a Year: Price and Limit Notes (Part 1)"
description: "Claude Free, Pro, Max, Ultra, Team, and Enterprise plans, laid out like study notes. Part 1 covers web dollar prices vs Korean App Store prices, the 5-hour and weekly usage limits, and the conditions on Fable and API credits."
locale: "en"
translationKey: "claude-plans-study-notes-part1"
publishedAt: "2026-12-26"
updatedAt: "2026-12-26"
lastVerified: "2026-12-24"
category: "pricing_billing"
isDraft: false
hasOriginalScreenshots: false
summaryPoints:
  - "Claude web prices are in US dollars before tax, while the Korean App Store has its own won prices. Ultra is $200 on the web and ₩449,000 a month on the Korean App Store."
  - "Adding 10% VAT to the web dollar price and converting at the site rate ($1 = ₩1,338.7, 2026-12-23), paying for Ultra in the app works out to about ₩1.85M more per year (estimate)."
  - "Max has 5x Pro's 5-hour and weekly limits. Ultra has no 5-hour limit for verified accounts, and 10x Pro's weekly limit."
screenshotSlots: []
---

It's easy to overpay for Claude if you pick a plan by its name alone. So I put the official pricing page, the help center, and Korean App Store prices side by side and wrote them down like study notes. Everything here is as of December 24, 2026.

Here's the big picture first. Free is for trying things out, Pro is for everyday work and getting into coding, Max is for all-day work, and Ultra is for heavy users who don't want the 5-hour limit cutting into a task. Team and Enterprise are for organizations. But the plan name isn't the only thing that decides what you pay. Where you pay matters quite a bit too.

This is Part 1, covering prices and usage limits. [Part 2](/guides/claude-plans-study-notes-part2/) covers which features each plan includes, security and cancellation, and which plan fits which kind of user.

## Note 1. The price table and where you pay

Claude's pricing page says the prices shown don't include applicable tax. Web subscriptions are billed in dollars, and the Korean App Store lists its own won prices. The same plan costs more in the app.

The "Korea web estimate" column below is not an official won price. It adds 10% VAT to the web dollar price and converts it at the site rate ($1 = ₩1,338.7, as of 2026-12-23). Our site data doesn't record a confirmed Korean web price in won for Claude, and card foreign-transaction fees aren't included, so check the final amount on the checkout screen.

| Plan | Web (before tax) | Korea web estimate (10% VAT included, converted) | Korean App Store | App vs web estimate |
| --- | --- | --- | --- | --- |
| Free | $0 | ₩0 | ₩0 | - |
| Pro monthly | $20 | about ₩29,451 | ₩33,000 | App about ₩3,549/mo more |
| Pro annual | $200/yr | about ₩294,514 | ₩349,000/yr | App about ₩54,486/yr more |
| Max | $100 | about ₩147,257 | ₩199,000 | App about ₩51,743/mo more |
| Ultra | $200 | about ₩294,514 | ₩449,000 | App about ₩154,486/mo more |
| Team Standard | $20/seat/mo billed annually, $25 billed monthly | Before tax | Web only | - |
| Team Premium | $100/seat/mo billed annually, $125 billed monthly | Before tax | Web only | - |
| Enterprise | $20/seat/mo billed annually + usage at API rates, 20 seat minimum | Before tax | Contract only | - |

A few details to keep in mind. Among individual plans, only Pro has annual billing; Max and Ultra are monthly only. And the plan previously called Max 20x was renamed Ultra on October 30, 2026, with no price change.

This is where the ₩1.8M in the title comes from. On the estimate above, paying for Ultra in the app costs about ₩154,486 more per month, or about ₩1.85M over a year. If no VAT were added on the web, the gap would be even bigger. On price alone, paying on the web is the better deal.

## Note 2. Limits are multipliers, not message counts

Anthropic doesn't publish exact message counts. It says how quickly you reach a limit depends on the model you use, how long your chats are, and how large your files are. Paid plans have a session limit that resets every five hours and a weekly limit that resets once a week.

| | Free | Pro | Max | Ultra |
| --- | --- | --- | --- | --- |
| 5-hour limit | Limited | 1x (baseline) | 5x Pro | No 5-hour limit for verified accounts |
| Weekly limit | Limited | 1x (baseline) | 5x Pro | 10x Pro |
| Fable | Not available | Paid with usage credits | Included, up to 50% of weekly limit | Included, up to 50% of weekly limit |
| Opus | Not available | Available | Available | Available |
| Sonnet and Haiku | Available | Available | Available | Available |

Ultra's "no 5-hour limit" comes with a condition. The official announcement says it applies to verified accounts, and that a temporary limit applies if your account isn't verified yet.

On models: according to the official model list, the current models are Fable 5.2, Opus 5.6, Sonnet 5.6, and Haiku 5.5. Free can't use Opus or Fable, and on Pro, Fable runs on usage credits.

Max includes $100 a month and Ultra $200 a month in Claude Platform API credits. There are conditions.

- You can claim them yourself once you've been on the plan for seven days.
- Unused credits expire at the end of each billing cycle and don't roll over.
- They work with the Claude API, the Console Playground, Claude Managed Agents, and the Claude Agent SDK. They don't apply to interactive Claude Code in the terminal, IDE, desktop, or web, or to extra usage in Claude or Claude Cowork.

One important note. The help center says usage across claude.ai, Claude Code, Claude Desktop, and Claude Duet all counts toward the same usage limit. If you run coding tasks all morning, there's less room left for chatting in the afternoon. You can see your usage under Settings > Usage.

Also, on Opus 5.6 and Sonnet 5.6, thinking is always on at every effort level. For light tasks, choosing a lower effort level is how you stretch your limit. Note that Haiku 5.5 also can't have thinking turned off in the Claude app.

## Part 2

[Part 2](/guides/claude-plans-study-notes-part2/) covers which features each plan includes, security and cancellation, API pay-as-you-go rates, and which plan fits which kind of user.

## Related guides

- Compare plans, prices, and limits of 7 major AI tools: [AI plan comparison](/compare/)
- Web vs app store prices: [How to Check Hidden AI Usage Limits & Web vs App Store Fees](/guides/check-hidden-ai-usage-limits-web-vs-app-store/)
- Why prices differ by country: [Why AI subscription prices differ by country](/guides/why-ai-subscription-prices-differ-by-country/)
- Which plans include Claude Cowork: [AI agent comparison](/agents/)

## Sources (checked 2026-12-24)

- [Claude pricing](https://claude.com/pricing)
- [Claude on the Korean App Store](https://apps.apple.com/kr/app/claude-by-anthropic/id6473753684)
- [The Max 20x plan is now called Ultra](https://claude.com/changelog/ultra-plan)
- [How do usage and length limits work? (Claude Help Center)](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
- [Monthly API credits for Max, Ultra, and Team plans (Claude Help Center)](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)
- [Claude Fable models on your plan (Claude Help Center)](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- [Change the model, effort, and thinking settings (Claude Help Center)](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings)

Prices, limits, and exchange rates can change at any time. Check the official pages and the final amount on the checkout screen before you pay.
