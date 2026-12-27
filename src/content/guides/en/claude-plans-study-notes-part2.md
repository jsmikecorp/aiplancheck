---
title: "Is Pro Enough, or Do You Need Max? Claude Plan Notes on Choosing (Part 2)"
description: "Claude plan notes, Part 2. Which features each plan includes, security and cancellation, nonprofit pricing, API pay-as-you-go rates, and who should pick what, based on official sources."
locale: "en"
translationKey: "claude-plans-study-notes-part2"
publishedAt: "2026-12-27"
updatedAt: "2026-12-27"
lastVerified: "2026-12-24"
category: "pricing_billing"
isDraft: false
hasOriginalScreenshots: false
summaryPoints:
  - "Claude Code, Research, Claude in Chrome, and Microsoft 365 integration start at Pro. Claude Motion, Claude Tag, and Code Review are for Team and Enterprise only."
  - "Claude profiles (beta) are also listed as a Pro benefit in the Pro help article, so they aren't a Max or Ultra exclusive. In the plan comparison table, priority access at peak times is shown for Max and Ultra."
  - "Individual plans (Pro, Max, Ultra) have no standing discount pricing. Verified nonprofits can get discounted Team and Enterprise plans."
screenshotSlots: []
---

[Part 1](/guides/claude-plans-study-notes-part1/) covered Claude's prices and usage limits. Part 2 looks at which features each plan includes, and ends with recommendations by use case. Claude now puts documents, sheets, coding, and agent tasks inside one chat, so knowing where the paid features start is the first step in choosing a plan.

## Note 3. Features included by plan

Grouped according to the official plan comparison table (checked 2026-12-24).

**Available on Free:** basic chat, web search, file creation and code execution, memory, connectors, Artifacts, and Claude Design, Docs, Slides, Sheets, and Whiteboards. You can create up to 5 Projects. According to the help article on sharing artifacts, Free users can share docs, slides, and sheets by link or invitation.

**Starting at Pro:** more Projects, Research, Claude Code, Claude in Chrome, Microsoft 365 and Outlook integration, Google Workspace integration (beta), Claude Data, Claude Science, and Claude 3D Builds (beta). Handing off and scheduling tasks also starts at Pro. The help center says Claude Cowork is available on paid plans: Pro, Max, Ultra, Team, and Enterprise. Claude Duet, the proactive agent, is included from Pro up, but its availability depends on your billing country.

**Team and Enterprise only:** Claude Motion, which builds animations from code, Claude Tag in Slack, Code Review for automatic pull request reviews, enterprise search, and project sharing and collaboration.

**Max and Ultra benefits:** in the plan comparison table, priority access at high traffic times is marked for Max and Ultra only. Claude profiles (beta) were announced for Max and Ultra in a December 15 update, but the Pro help article also lists creating a profile as a Pro benefit. So profiles aren't a reason to upgrade to Max.

Note: Claude Motion doesn't use a video generation model, so it doesn't create realistic footage or people. If photo or realistic video generation is your main use, you'll want to look at other tools that offer it.

## Note 4. Security and cancellation

On individual plans (Free, Pro, Max, and Ultra), you can opt out of model training. Team and Enterprise don't train on your content by default. Enterprise adds audit logs, SCIM, IP allowlisting, role-based access, and a HIPAA-ready offering. That's the part corporate security teams usually look at.

You can cancel anytime, and your plan stays active until the end of the current billing period. To avoid the next charge, cancel at least 24 hours before your renewal date.

- If you signed up on the web or the desktop app, cancel under Settings > Billing.
- If you subscribed through the App Store or Google Play, cancel through that store account.

Payments are non-refundable except as provided in the terms, where required by law, or in cases of fraud. Refunds for App Store purchases have to be requested from Apple. Annual plans charge a full year up front, so be especially careful there.

On discounts: the Education plan is a university-wide plan for an institution's students, faculty, and staff. Verified nonprofits can use Team and Enterprise at nonprofit pricing after verification through Goodstack, and the official nonprofit page lists the nonprofit standard Team price as $8 per user per month. For individual plans, the help center says there is no standard discounted pricing.

## Note 5. What about API pay-as-you-go instead?

If you only use Claude heavily for a few days, it's worth comparing API rates. These are official prices per 1 million tokens.

| Model | Input | Output |
| --- | --- | --- |
| Fable 5.2 | $8 | $40 |
| Opus 5.6 | $4 | $20 |
| Sonnet 5.6 | $2 | $10 |
| Haiku 5.5 | $0.10 (prompts up to 100K tokens) | $0.50 (prompts up to 100K tokens) |

For Haiku 5.5, prompts over 100K tokens cost $0.50 input and $2.50 output. Also keep in mind that subscriptions don't include Claude Console API usage, though Max and Ultra come with the monthly API credits covered in Part 1.

## So which one should I pick?

- Light document cleanup and idea notes: Free
- Writing, Research, getting started with Claude Code: Pro (the only individual plan with annual billing)
- Running Claude Code all day and using Fable often: Max
- Hating when the 5-hour limit breaks your flow: Ultra (for verified accounts)
- An organization that needs no training by default, SSO, and Slack integration: Team (2 to 150 seats)
- Audit logs, SCIM, or a HIPAA-ready offering required: Enterprise (20 seat minimum)

A few cautions. The Personal Finance beta is for Pro, Max, and Ultra in the US, so it isn't available in Korea. Enterprise seat prices look low, but usage is billed separately at API rates, so bills can grow if many people are heavy users. And Claude Code uses an API key set in the ANTHROPIC_API_KEY environment variable ahead of your subscription, which means pay-as-you-go API charges. To use your subscription, leave that variable unset and check your current authentication method with /status.

Whether Max or Ultra is worth the money comes down to how you use Claude. For occasional questions it may be more than you need. If coding or long-document work saves you real time, a flat subscription can cost less than pay-as-you-go API usage.

## Related guides

- Price and limit comparison: [Claude plan notes, Part 1](/guides/claude-plans-study-notes-part1/)
- Compare plans, prices, and limits of 7 major AI tools: [AI plan comparison](/compare/)
- Which plans include Claude Cowork: [AI agent comparison](/agents/)
- Verified discounts: [AI discounts](/discounts/)

## Sources (checked 2026-12-24)

- [Claude pricing](https://claude.com/pricing)
- [What is the Pro plan? (Claude Help Center)](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan)
- [Use Claude Cowork on web, desktop, and mobile (Claude Help Center)](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile)
- [Claude profiles now available on Max plans](https://claude.com/changelog/claude-profiles-on-max-plans)
- [Share artifacts (Claude Help Center)](https://support.claude.com/en/articles/9547008-discovering-publishing-customizing-and-sharing-artifacts)
- [Get started with Claude Motion (Claude Help Center)](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion)
- [What is Claude Tag? (Claude Help Center)](https://support.claude.com/en/articles/15594475-what-is-claude-tag)
- [Code Review is now generally available](https://claude.com/resources/articles/code-review-is-now-generally-available)
- [Request a refund for a paid Claude plan (Claude Help Center)](https://support.claude.com/en/articles/12386328-request-a-refund-for-a-paid-claude-plan)
- [Claude for Nonprofits](https://claude.com/solutions/nonprofits)
- [Personal Finance in Claude, in beta](https://claude.com/changelog/personal-finance-beta)
- [Manage API key environment variables in Claude Code (Claude Help Center)](https://support.claude.com/en/articles/12304248-manage-api-key-environment-variables-in-claude-code)

Prices, features, and country availability can change at any time. Check the official pages and the final amount on the checkout screen before you pay.
