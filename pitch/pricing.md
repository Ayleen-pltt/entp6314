# VendeAI: pricing model (Peru first)

Team decision, 2026-11-25. Replaces the "recording is free forever" rule in `Vende AI/prd.md` and `Vende AI/design.md` (not yet updated there, see "What must change").

## The model in one line

A 14-day trial with everything open, then a small free plan, then three paid plans in soles, where the middle plan (Medium, "get paid") is the one we steer sellers to.

## 1. Plans and prices

| Plan | A month | Weekly pass (to test) | Share of features | Its job |
|---|---|---|---|---|
| **Trial, days 1–14** | S/0 | — | 100% | Show the full value with their own data |
| **Free** | S/0 | — | ~20% | Record and look back |
| **Standard** | S/19.90 | S/5.90 | ~50% | No limits, real profit, restock |
| **Medium (Recomendado)** | **S/34.90** | **S/9.90** | **~85%** | **Get paid: who owes, reminders, credit** |
| **Business** | S/69.90 | S/19.90 | 100% | Grow: promotions, campaigns, scale |

- **Exchange rate:** S/3.4–3.6 per US dollar (team estimate). At S/3.5: S/19.90 ≈ $5.69, S/34.90 ≈ $9.97, S/69.90 ≈ $19.97.
- **Prices end in .90** and stay fixed in soles; they don't move with the dollar.

**Other countries (built, 0.15.2).** Each seller pays in their own currency: the Peruvian prices converted and rounded to a local-looking price. Fixed in that currency; they don't move with the day's rate. Re-check them every few months, mainly Argentina (high inflation).

| Country | Standard | Medium | Business | Stripe currency |
|---|---|---|---|---|
| Peru | S/ 19.90 | S/ 34.90 | S/ 69.90 | PEN |
| Mexico | MX$ 109 | MX$ 199 | MX$ 399 | MXN |
| Colombia | COP 20.900 | COP 35.900 | COP 71.900 | COP |
| Chile | CLP 5.990 | CLP 10.490 | CLP 20.990 | CLP (no decimals) |
| Brazil | R$ 32,90 | R$ 57,90 | R$ 115,90 | BRL |
| Argentina | ARS 8.990 | ARS 15.990 | ARS 31.990 | ARS |
| App in English, or any other country | US$ 5.99 | US$ 9.99 | US$ 19.99 | USD |
- **Weekly pass** = about 20% more than a quarter of the monthly price, so the monthly plan stays the better deal.
- **Business is 2× Medium** (decoy): it makes Medium look like the best value and is still a real plan for big sellers.

## 2. Features in each plan

Each plan includes everything in the one below. **(built)** = in the app (version 0.14.1, not deployed yet). Everything else is roadmap: don't show it as live.

**Free (~20%)**
- Record sales: **90 a month**, typed, pasted or spoken (built). Imported history doesn't count.
- Voice notes: **10 a month**, part of the 90 (built)
- "Pregúntale a VendeAI": **5 questions a month** (built, 0.15.1)
- Home: what they sold and earned this month, totals only (built)
- Excel import (built)
- History: view and export, never locked
- Basic offline: sales saved on the phone, never logged out (built)
- Referral rewards: invite a seller, get extra sales that month
- **Show the number, lock the action:** free sees "3 customers owe you S/50" or "2 products are running out"; tapping it opens the plan that unlocks it.

**Standard (~50%): no limits, real profit**
- Unlimited sales (built)
- **100 voice notes a month** (built). Voice is never unlimited on any plan.
- **30 questions a month** to VendeAI (built)
- Profit per sale, "Explain this number"
- Price helper and price alerts (built: Precio nudges)
- Morning card: what to restock (built: Reponer nudge)
- Sizes, colors and wholesale prices
- Notebook photo → sales
- Full offline sync across phones

**Medium (~85%): get paid. The plan we steer sellers to**
- **300 voice notes a month** (built)
- **90 questions a month** to VendeAI (built)
- "Who owes me" list with names and amounts (built)
- Morning card: who to collect from (built: Cobrar nudge)
- One-tap WhatsApp reminders (built)
- Credit and installment tracking until paid (built)
- Reminder tone: gentle, friendly or firm
- Customer notebook: what each customer buys and when
- Payment link (Yape and others), later

**Business (100%): grow**
- **1,000 voice notes a month** (built)
- **150 questions a month** to VendeAI (built)
- Promotion messages (built: Promocionar nudge)
- Catalog-campaign planner and restock before a campaign
- Bundle builder; one stock count across all platforms
- Group mode for catalog leaders; weekly voice summary on WhatsApp
- Human help on WhatsApp; lost-sale log

**Proportion rules**
- Free gives a taste, not the meal: enough to record and look back, never enough to run a growing business.
- Medium holds everything a typical seller needs and solves the main pain (collecting), so it's the obvious pick.
- Business is the last ~15%, only for big sellers.
- Never lock a seller's data: viewing and exporting history stays free (trust and switching costs).
- Voice has a cap on every plan, because each note is an AI call. Typing stays unlimited on paid plans.

**Voice caps vs. cost and use** (`research/unit-economics-gemini-vendeai.md`: a 30-second note is ~960 audio tokens):

| Plan | Voice notes a month | AI cost at the cap, Flash-Lite | At the cap, Flash from Jan 2027 | Who it fits (interviews, sales a week) |
|---|---|---|---|---|
| Free | 10 | under $0.01 | ~$0.02 | tasters |
| Standard | 100 | ~$0.04 | ~$0.18 | 3–14 a week (~13–60 a month) |
| Medium | 300 | ~$0.12 | ~$0.54 | up to ~70 a week, all by voice (the ~79-a-week seller types some) |
| Business | 1,000 | ~$0.41 | ~$1.82 | 120–300+ a week (types the rest) |

Per note, voice costs more than a typed sale, but even a full Business cap stays under 10% of its price. The caps are a first guess; the pilot checks them.

## 3. Why this model

| Evidence | Source | What it means |
|---|---|---|
| Cost: about $0.14 per active seller a month on Flash-Lite, +$0.02 with voice | `research/unit-economics-gemini-vendeai.md` | A 14-day trial and a free plan cost almost nothing |
| Sales a week: 3, ~3, 7, 14, ~79, 120, 300+ | `pitch/interview-logs.md` | One flat price doesn't fit; 3 of 7 pass 90 sales a month and must pay to keep recording |
| 3 of 7 pay S/25, S/49, S/89 a month for software (~$7, $14, $25) | `pitch/interview-logs.md` | S/19.90–69.90 sits inside what they already pay |
| 6 of 7 pay a 3.99% wallet fee; 4 of 7 a 20% marketplace fee | `pitch/interview-logs.md` | A share of collected payments is a later option |
| Anger is about paying just to record and not being able to try first | `research/complaints-vendeai.md` | Hence the 14-day trial and a free quota, not a paywall from day 1 |
| "10$ cada mes me parece exagerado" | `research/opportunity-scan-vendeai.md` | Price in soles, under $10 for the target plan |
| Panel: "try other pricing, not a lower price" | `pitch/panel-feedback.md` | Revenue grows with usage (sales limit) and with the Medium push, not from a lower price |

**Why 90 a month, not 3 a day:** it's the same amount, but sellers sell in bursts (weekends, catalog campaigns). A daily cap punishes their best days.

## 4. Later: a share of payments

Once customers pay through VendeAI (payment link), take a small % of each collected payment, as wallets do (3.99%). This is the panel's progressive-fee idea and the first step toward the platform. Needs payments inside the app.

## 5. Risk

Treinta started charging to record a sale, and about 70 of its 117 negative reviews followed (`research/complaints-vendeai.md`). Our difference: a 14-day trial, a free quota, and history that's never locked. Watch reviews and churn in the pilot.

## 6. What the Peru pilot tests

- Trial → paid conversion, and which plan they pick (is Medium really chosen most?)
- Weekly pass vs monthly: which sells more, and which keeps sellers longer
- How many free sellers hit 90 sales a month
- Only call Medium "Más elegido" once the pilot shows it; until then, "Recomendado"

## 7. What must change to match this model

Not changed yet; needs a go-ahead:
- **App:** done (0.14.1 soles prices, 90 sales a month on Free, voice caps per plan; 0.15.1 question caps, deployed; 0.15.2 local currency per country, not deployed yet). The 14-day trial and weekly passes are not built.
- **`pitch/pitch-plan.md`:** slide 1 script ("Recording is free; they pay from $5.99"), slide 7 (Business model) and slide 9 (Financials).
- **`pitch/market-size.md`:** uses $5.99 × 12 = $71.88 a year per customer. At S/19.90 and S/3.5 that is about $68.23 a year; the plan mix (more Medium) would raise it.
