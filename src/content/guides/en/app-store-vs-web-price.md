---
title: "ChatGPT, Claude & Gemini: App Store vs Web Pricing (2027)"
description: "Compare App Store vs web prices for Claude, ChatGPT, and Google AI in Korea, with official KRW rates, FX estimates, and how to switch without double billing."
locale: "en"
translationKey: "app-store-vs-web-price"
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-24"
category: "pricing_billing"
isDraft: false
hasOriginalScreenshots: false
summaryPoints:
  - "App Store billing is not always more expensive. In Korea, the official web and App Store prices for Google AI Plus, Pro, and Ultra 20x are identical, and ChatGPT Plus costs slightly less in the app than the exchange-rate estimate for web billing."
  - "Claude shows the largest gap. Adding 10% VAT to the web dollar price and converting at the site rate ($1 = KRW 1,334.75, 2026-12-24), paying for Ultra in the app works out to about KRW 155,355 more per month, or about KRW 1.86 million more per year (estimate)."
  - "If you already pay through the app, schedule the cancellation, note the expiry date, and re-subscribe on the web after it expires to avoid double billing. Amounts already paid are generally non-refundable, so time an annual plan around its renewal."
screenshotSlots: []
---

Where you pay for an AI subscription can matter almost as much as which plan you choose. The same plan with the same features can cost a different amount when you subscribe inside the app. Still, "the app is always more expensive" is not true for every service. So this guide puts the official prices and our site data side by side and works through the actual gap, service by service.

Prices come from the official figures recorded in our site data (tools.json and fx.json). Won conversions use the site rate of $1 = KRW 1,334.75 (as of 2026-12-24). Converted figures are estimates, not official won prices, and they exclude card foreign-transaction fees, so check the final amount on the checkout screen. For a deeper look at Claude plans alone, see [Claude plan notes, Part 1](/guides/claude-plans-study-notes-part1/). This guide is the cross-service playbook for choosing where to pay.

## Note 1. The comparison, service by service

Before comparing, separate three things.

- **Official local price:** a price the service or the store lists directly in won.
- **Exchange-rate estimate:** used when no official Korean web price in won is recorded. It adds 10% VAT to the dollar price and converts it at the site rate.
- **VAT status:** the Korean App Store prices and the Korean Google AI web prices below are all recorded as VAT included. Web dollar prices are listed before tax.

### Comparing official won prices: Google AI

Google AI has official won prices for both Korean web billing and the Korean App Store, so no exchange rate is needed.

| Plan | Korean web (official, VAT incl.) | Korean App Store (official, VAT incl.) | Difference |
| --- | --- | --- | --- |
| Google AI Plus monthly | KRW 7,500 | KRW 7,500 | Same |
| Google AI Pro monthly | KRW 29,000 | KRW 29,000 | Same |
| Google AI Ultra 20x monthly | KRW 300,000 | KRW 300,000 | Same |

Google AI Ultra 5x has a recorded Korean web price (KRW 119,000) but no recorded App Store price, so it is left out of the comparison.

### When no Korean web price in won is recorded: Claude and ChatGPT

For Claude and ChatGPT, the Korean App Store price in won is recorded, but no confirmed Korean web price in won is. The "Korea web estimate" column therefore adds 10% VAT to the web dollar price (before tax) and converts it at $1 = KRW 1,334.75. The difference is the app price minus that estimate, rounded to the nearest won.

| Plan | Web (before tax) | Korea web estimate (10% VAT incl., converted) | Korean App Store (VAT incl.) | Difference (estimate) | Difference per year (estimate) |
| --- | --- | --- | --- | --- | --- |
| Claude Pro monthly | $20 | approx. KRW 29,365 | KRW 33,000 | App costs about KRW 3,636 more per month | about KRW 43,626 |
| Claude Pro annual | $200/yr | approx. KRW 293,645 | KRW 349,000/yr | App costs about KRW 55,355 more per year | about KRW 55,355 |
| Claude Max monthly | $100 | approx. KRW 146,823 | KRW 199,000 | App costs about KRW 52,178 more per month | about KRW 626,130 |
| Claude Ultra monthly | $200 | approx. KRW 293,645 | KRW 449,000 | App costs about KRW 155,355 more per month | about KRW 1,864,260 |
| ChatGPT Go monthly | $8 | approx. KRW 11,746 | KRW 13,000 | App costs about KRW 1,254 more per month | about KRW 15,050 |
| ChatGPT Plus monthly | $20 | approx. KRW 29,365 | KRW 29,000 | App costs about KRW 365 less per month | about KRW 4,374 less |
| ChatGPT Pro 100 monthly | $100 | approx. KRW 146,823 | KRW 159,000 | App costs about KRW 12,178 more per month | about KRW 146,130 |
| ChatGPT Pro 200 monthly | $200 | approx. KRW 293,645 | KRW 299,000 | App costs about KRW 5,355 more per month | about KRW 64,260 |
| ChatGPT Pro 500 monthly | $500 | approx. KRW 734,113 | KRW 790,000 | App costs about KRW 55,888 more per month | about KRW 670,650 |

A few notes worth keeping.

- On Claude, the app costs more for all four entries, and the percentage gap grows on the pricier tiers. Ultra in the app is about 53% above the estimated web price.
- ChatGPT varies by plan. Plus costs slightly less in the app than the estimate, and the Pro 200 gap is small, about 2%. Because this comparison rests on estimates, the conclusion can change with the actual web charge.
- Among Claude individual plans, only Pro offers annual billing. Max and Ultra are monthly only.
- Estimates move with the exchange rate. At the previous site rate ($1 = KRW 1,338.7, 2026-12-23), the yearly Claude Ultra gap was about KRW 1.85 million. When the won strengthens, the won value of a dollar web price falls, so the gap with the app actually grows.

Google Play (Android) prices are not recorded in our site data, so they are not included. Do not assume they match iOS; check the payment screen separately.

## Note 2. Why app prices can differ

When you pay through an app store, the platform keeps a commission. Some providers set a separate app price that reflects this cost. As the tables show, though, not every service raises its app price.

- **Web billing:** you pay the provider directly. Some services, like Claude, list prices in dollars and add tax at checkout. Others, like Google AI in Korea, list a won price with VAT included.
- **App Store billing:** the platform processes the payment, and in Korea a won price list with VAT included applies.
- **How prices move:** a web price billed in dollars changes in won terms with the exchange rate. App Store prices set in won, and Korean Google AI web prices, do not follow exchange-rate changes right away.

So before paying, compare the web price, the app price, and the VAT status for that specific service. For US App Store prices and usage-limit checks, see the [checklist for hidden AI usage limits and web vs App Store fees](/guides/check-hidden-ai-usage-limits-web-vs-app-store/).

## Note 3. Already paying through the app?

- **Do not rush to cancel.** Claude says a plan stays active until the end of the current billing period after cancellation. Other services may differ, so read the cancellation screen first.
- **Follow this order.** Schedule the app subscription to cancel, note the expiry date, then re-subscribe on the web after it expires. This avoids paying through the app and the web at the same time.
- **Cancel where you subscribed.** If you subscribed through the App Store, cancel from the subscriptions list in your Apple account, not in the service settings.
- **Check the timing.** Claude says to cancel at least 24 hours before the renewal date to stop the next charge. Amounts already paid are generally non-refundable except where the terms or the law require it, and refunds for App Store purchases must be requested from Apple.
- **Annual plans are harder to move mid-term.** If the year you already paid for is not refunded, it is safer to use the remaining term and switch to the web at renewal. For Claude Pro annual, the gap between the app price and the web estimate is about KRW 55,355 per year.

## Note 4. Checklist before you pay

1. Did you check both the web price and the app price for the same plan?
2. Do both prices treat VAT the same way? If not, align the tax before comparing.
3. If the web price is in dollars, did you convert it at today's rate? Check card foreign-transaction fees separately.
4. Is this one of the services where the app price is the same or lower? The tables show exceptions such as Google AI and ChatGPT Plus.
5. Did you check the official conditions and sign-up route for any discount or student offer you plan to use?
6. If you already subscribe through the app, did you check the expiry date and where to cancel?

## Summary

- App Store billing is not always more expensive. Check each service and plan.
- The largest gaps are on Claude, especially Max and Ultra.
- Before paying, check the web price, the app price, and the VAT status together.
- When moving from the app to the web, schedule the cancellation, note the expiry date, and re-subscribe after expiry.

## Related guides

- Claude plan prices and usage limits: [Claude plan notes, Part 1](/guides/claude-plans-study-notes-part1/)
- Claude cancellation, refunds, and choosing a plan: [Claude plan notes, Part 2](/guides/claude-plans-study-notes-part2/)
- US App Store comparison and usage limits: [Checklist for hidden AI usage limits and web vs App Store fees](/guides/check-hidden-ai-usage-limits-web-vs-app-store/)
- Plans, prices, and limits across 7 major AI services: [AI pricing comparison](/compare/)
- Verified discounts and student offers: [AI discounts](/discounts/)
- Prices by service: [Claude](/tools/claude/), [ChatGPT](/tools/chatgpt/), [Google Gemini](/tools/gemini/)
- Why prices differ by country: [Why AI subscription prices differ by country](/guides/why-ai-subscription-prices-differ-by-country/)

## Sources

- [Claude pricing](https://claude.com/pricing)
- [Claude on the Korean App Store](https://apps.apple.com/kr/app/claude-by-anthropic/id6473753684)
- [ChatGPT pricing](https://chatgpt.com/pricing)
- [ChatGPT on the Korean App Store](https://apps.apple.com/kr/app/chatgpt/id6448311069)
- [Google AI plans (Korea)](https://one.google.com/intl/ko_kr/about/google-ai-plans/)
- [Google Gemini on the Korean App Store](https://apps.apple.com/kr/app/google-gemini/id6477489729)

Prices, exchange rates, and cancellation terms can change at any time. Check the official page and the final amount on the checkout screen before paying.
