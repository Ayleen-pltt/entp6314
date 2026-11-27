# VendeAI: 8-minute investor pitch plan

**Structure:** Sequoia's template, ten sections, one idea each.
**Format:** 10 slides, about 45 seconds each (7 min 30 s), which leaves 30 seconds of buffer.
**Rule:** every fact and number below appears in one of our files, which is named. **GAP:** marks evidence we don't have yet. Nothing here is invented.

**Files used:**
- `Vende AI/`: `prd.md`, `CLAUDE.md`, `design.md`, `strategy/moat-ranking.md`, `strategy/spec-audit.md`.
- `research/`: the six `*-vendeai.md` files (including `unit-economics-gemini-vendeai.md`), plus `opportunity-scan-informal-revenue.md` for one regional figure.
- `pitch/`: all files, including `market-size.md` (published at https://claude.ai/artifact/KdX7pHPYtnciN6JBwbpG8z).

The other files in `research/` belong to other projects (business-card organizer, trade-fair segments, Peru website builder). They are not used here.

| # | Sequoia section | The question it answers | Time | Running total |
|---|---|---|---|---|
| 1 | Company purpose | Define the company in one declarative sentence | 0:45 | 0:45 |
| 2 | Problem | The customer's pain; how it's handled today; what falls short | 0:45 | 1:30 |
| 3 | Solution | The eureka moment; why it's unique; why it will endure | 0:45* | 2:15 |
| 4 | Why now? | Why hasn't this been built before now? | 0:45 | 3:00 |
| 5 | Market potential | Who the customer is, and how big the market is | 0:45 | 3:45 |
| 6 | Competition / alternatives | Direct and indirect competitors; the plan to win | 0:45 | 4:30 |
| 7 | Business model | How we intend to thrive | 0:45 | 5:15 |
| 8 | Team | The story of the founders and key team | 0:45 | 6:00 |
| 9 | Financials | What we have so far | 0:45 | 6:45 |
| 10 | Vision | If all goes well, what we'll have built in five years (closes with the ask) | 0:45 | 7:30 |

\*The Solution slide plays the backup demo recording, cut to about 30 seconds, not a live run.

**What changed from the previous plan:**
- The product demo is now inside Solution.
- Financials and Vision are new.
- The ask closes the Vision slide.
- Market potential uses the new count in `pitch/market-size.md` (business owners from official labour surveys) instead of direct sellers.

---

## 1. Company purpose

**Message (one declarative sentence):** VendeAI is the business partner that every small seller in Latin America, formal or informal, can have: it sees every sale, customer and product, and each morning tells them who to collect from, what to restock and what to charge. When they sell on credit, it tracks every installment until they are paid.

**Order:** bottom-up, like the market size: one seller → Peru → Latin America. Within the first 30 seconds the room knows what it is (their business partner), who buys it (the seller) and why (it gets them paid and prices right).

**Evidence**
- `Vende AI/prd.md`: "a phone-first app that brings everything a seller sells into one place (every channel, every customer, every product) and uses that full picture to tell them what to do next."
- `Vende AI/prd.md` (USER): "a catalog seller, a reseller, or anyone selling through WhatsApp, social media, or in person."
- `Vende AI/prd.md`, "What makes it different": "Each feature on its own already exists in other apps. VendeAI's value is the bundle."
- `Vende AI/prd.md`, core user story: every morning it tells them, in plain words, who to remind, what to restock and what to change, with the action ready in one tap.
- `Vende AI/prd.md`, "Plans": recording is free forever; paid plans from $5.99 a month.
- `pitch/interview-logs.md`: 7 of 7 sellers get orders on WhatsApp and keep sales in Excel; 4 of 7 also use a notebook.
- `pitch/market-size.md`: 1,719,339 business owners in trade in Peru; 19,637,802 across 15 Latin American countries (ILOSTAT, 2025).

**Say out loud (about 45 s)**
> Picture one seller. They sell on WhatsApp, Instagram and in person, and keep it all in Excel and a notebook. VendeAI turns their WhatsApp chaos into a clear morning plan: what they earned, who owes them, and what to do today, in one tap. If they sell on credit, it tracks every installment until they're paid. Apps exist for stock, debts, prices and promotions, one at a time. VendeAI puts all four together, so it can tell the seller what to do next. It's the business partner they never had. Recording is free; they pay from $5.99 a month for the tools that get them paid. In Peru, 1.7 million people own a business like theirs, formal or informal. Across Latin America, 19.6 million.

---

## 2. Problem

**Message:** Sellers keep their business in Excel, notebooks and memory, so collecting what they're owed and knowing what they earn is manual work that loses them money, and the apps built for them either charge to record a sale or get the numbers wrong.

**Evidence**
- `pitch/interview-logs.md` (7 real sellers):
  - 7 of 7 keep sales in Excel, and 4 of 7 also use a paper notebook.
  - 5 of 7 estimate losing about 10–20% a year to cancellations, stock and follow-up.
  - All 5 who answered have sold something and later found they made no profit.
  - 3 of 7 have sold something that was out of stock.
  - 4 of 7 price at "market price" rather than from their own cost.
  - They already pay to fix pieces of this: 3 of 7 pay for sales software (Automotive S/25, Beauty S/49, Services S/89 a month), and 6 of 7 pay a 3.99% digital wallet fee.
- `pitch/interview-logs.md`, how they collect ("¿Cómo sabes quién te debe?" and "¿Cómo les cobras?"):
  - 5 of 7 track who owes them by hand: "Manually" (Security, Fashion), a secretary (Automotive), Excel plus phone, WhatsApp and email (Services), Excel plus WhatsApp (Beauty). Only the 2 resellers use software.
  - All 7 collect through bank transfers; 4 also use digital wallets or payment software. The money comes in through several channels and has to be matched to each customer by hand.
  - 3 of 7 changed how they sell to avoid collection problems: deposits (Security), "se pide el 50%" (Fashion), and dropping cash on delivery (Beauty).
  - Services estimates losing about 10% "por faltas en el seguimiento" (missed follow-up). Security loses 1–2 contracts a month "por no responder a tiempo" (not replying in time).
- `pitch/market-size.md` (ILOSTAT, 2025): 84.8% of Peru's business owners are informal (5,997,707 of 7,071,872).
- `research/complaints-vendeai.md` (264 negative reviews of the 6 closest apps):
  - 28% are about basics moved behind a paywall.
  - 28% are about crashes, freezes and login loops.
  - 23% are about missing features: sizes and colors, installments, wholesale prices.
  - 26% of Kyte's negative reviews say stock or profit numbers are wrong.
- `research/complaints-vendeai.md`, Theme 1: about 70 of Treinta's 117 negative reviews followed its removal of the free tier in 2026.
- `research/opportunity-scan-vendeai.md`, quote 3: "10$ cada mes me parece exagerado" ("$10 a month seems excessive to me").

**Say out loud (about 45 s)**
> We interviewed seven real sellers, from beauty to automotive. All seven keep their sales in Excel. Collecting is manual: five of them track who owes them by hand, in Excel or in WhatsApp chats, and the money arrives through transfers and wallets that they match by hand. Three changed how they sell just to avoid chasing payments: deposits, 50% up front, no more cash on delivery. Five estimate they lose 10 to 20% a year to missed follow-up, stock-outs and cancellations. They already pay to fix pieces of this: three pay 25 to 89 soles a month for software. And the apps still fail them: 28% of 264 bad reviews are about paywalls.

**Say it precisely:** the problem is *how* sellers collect (manual tracking, follow-up, several payment channels), not customers refusing to pay. 5 of 7 say no customer has failed to pay them, and Security avoids it with deposits. The 2 who weren't paid changed their terms: Fashion now asks 50% up front, and Beauty dropped cash on delivery (`pitch/interview-logs.md`). If an investor asks "do customers not pay?", answer with that.

---

## 3. Solution

**Message:** One sentence in, one card out: the seller types or says a sale, checks one card and taps once, and VendeAI updates sales, stock and debts. The app, not the AI, does every calculation, and each sale she records makes it more useful and harder to leave.

Sequoia's three questions:
- **Eureka moment:** a voice note like "two red lipsticks to María, half now, the rest Friday" becomes a sale, a stock change and a debt in one tap.
- **Why it's unique:** the bundle. Sales, stock, costs and debts live together, so the app can say "Carla owes you 22, it's been 12 days, here's a polite message." A single-purpose app can't, because it only sees one piece (`Vende AI/prd.md`, "What makes it different").
- **Why it will endure:** switching costs. Every sale, debt and customer a seller records is history she would lose by leaving (`Vende AI/strategy/moat-ranking.md`, ranked #1).

**Evidence**
- `Vende AI/prd.md`, "The three screens":
  - **Anotar una venta:** a message becomes a confirm card.
  - **Todo en un lugar:** what you earned, who owes you, stock, best sellers, sales by channel.
  - **Lo que te toca hoy:** nudges to collect, restock, fix a price or promote, each with a ready action.
- `Vende AI/prd.md`, "Rules for the AI": "The app does all the math and picks which nudges to show. The AI only reads sale messages and writes text." "Nothing is saved until the seller confirms the card."
- `Vende AI/prd.md`, "Keeping the numbers right": never guess, show the effect ("Stock: 10 → 8"), undo for 24 hours, weekly stock check, change history.
- `Vende AI/prd.md`, test case: three messages produce sales of 49.00, direct costs of 24.00, "lo que ganaste" 25.00 and "te deben" 28.00 (María 6.00, Carla 22.00). The Portuguese messages give the same results.
- `Vende AI/CLAUDE.md` (built and live at vendeai-pi.vercel.app):
  - voice notes;
  - Excel import;
  - a WhatsApp reminder for each customer who owes;
  - sales synced to the seller's account (needs `0004_seller_data.sql` run, `pitch/analytics.md`);
  - Spanish, Portuguese and English.
- `Vende AI/design.md`, "What this means for the design" (use if asked why the app looks this way):

  | Design choice | Why |
  |---|---|
  | No forms first | Sellers quit apps full of forms and terms like SKU and COGS |
  | Nothing saved without her tap | One wrong number loses the user (26% of Kyte's bad reviews) |
  | "Quién te debe", not "cuentas por cobrar" | Plain words |
  | Recording always free | 28% of reviews are about paywalls |
  | Never logged out on a weak signal | A top Treinta complaint |
  | Lead with the result, not with "AI" | "None of them asked for AI" |

- `pitch/panel-feedback.md`, from the MVP demo: "You didn't discuss the reasoning behind your design choices." The table above answers it.

**Say out loud (about 45 s, over the recording)**
> Watch one sale. She types "two red lipsticks to María, half now, the rest Friday." One card, one tap: stock goes from 10 to 8, and María owes 6. After three sales, her home screen says she earned 25 and is owed 28. One tap opens WhatsApp with a polite reminder to María, which she sends herself. What makes it unique is that everything lives together, so VendeAI can tell her what to do next. One rule protects trust: the AI only reads the message, the app does every calculation, and nothing is saved until she confirms. And every sale she records is history she won't want to lose.

**GAP:**
- **Demo recording link** is not in `pitch/analytics.md` yet.
- **User tests:** `pitch/user-tests.md` is an empty template, so the slide can't quote test results or task success rates.
- **Pages not split yet:** "All in one place" still shows every panel at once (`pitch/panel-feedback.md`). Show the split version if it's ready; otherwise don't claim it.
- **Uploads:** "Your files" won't work until `0003_storage.sql` is run in Supabase (`pitch/analytics.md`). Keep it out of the demo.

---

## 4. Why now?

**Message:** It couldn't be built well before 2024: until then, AI couldn't reliably turn messy chat and voice into correct records at a cost low enough for a free plan. And in 2026 the market leader pushed its free users away.

**Evidence**
- `research/opportunity-scan-vendeai.md`, section 4:
  - Anthropic tool use became generally available on May 30, 2024.
  - OpenAI Structured Outputs launched in August 2024.
  - GPT-4o mini launched at $0.15 per million input tokens on July 18, 2024.
  - gpt-4o-transcribe, released March 20, 2025, beat Whisper across 100+ languages, including in noisy settings.
- `research/unit-economics-gemini-vendeai.md`: today, on Gemini 3.5 Flash-Lite, AI and hosting cost about $0.14 per active seller a month.
- `research/ai-claim-test-vendeai.md`, verdict: the one genuinely new part is "turning messy chat or voice into correct business records, with the seller confirming each one."
- `research/complaints-vendeai.md`: Treinta removed its free tier around June–September 2026; about 70 of its 117 negative reviews are about that change.
- `pitch/discovery-report.md`, "Why now": the same three points.

**Say out loud (about 45 s)**
> Why hasn't this been built before? Because until recently it couldn't be done well. Since mid-2024, AI models can reliably turn free text into structured data, so "she pays half on Friday" becomes a correct record, not a guess. Since March 2025, voice transcription works across accents and background noise, in Spanish and Portuguese. And the cost fell: on Google's Flash-Lite model, AI and hosting cost about 14 cents per seller a month, which makes a free plan possible. The market also just opened up: in 2026, Treinta, the best-funded app in the region, removed its free plan, and about 70 of its 117 negative reviews are about that change.

**Be honest if asked:** our own test (`research/ai-claim-test-vendeai.md`) found that prediction is "mostly no" (simple rules work as well), advice is "possible, but unproven", and answering customers on WhatsApp is now free from Meta. We dropped those claims. Only the input side is new.

---

## 5. Market potential

**Message:** One customer is worth $71.88 a year. Peru, our first market, has 1,719,339 of them, and Latin America has 19.6 million. Built from the bottom up, our base case reaches about 2,300 paying sellers in year 3 (Peru), 10,000 in year 5 (Spanish-speaking Latin America) and 37,000 in year 10 (all of Latin America).

**Evidence**
- `pitch/market-size.md`, the market (formula: customers × $5.99 × 12 months; no percentage of a large market):
  - **Customer:** employers and own-account workers whose main job is running their own business, in wholesale and retail trade. Source: ILOSTAT, from each country's official labour survey, 2025.
  - **Step 1, one customer:** $5.99 × 12 = **$71.88 a year** (Standard plan). 3 of 7 interviewees already pay S/25–S/89 a month for software.
  - **Step 2, Peru:** 1,719,339 owners in trade × $71.88 = **$123,586,087.32 a year**. Wider (all non-farm owners): 5,030,718 → $361,608,009.84.
  - **Peru informality:** 84.8% of Peru's business owners are informal (5,997,707 of 7,071,872). Cross-check: ComexPerú counts about 6 million micro and small businesses, 86.8% informal.
  - **Step 3, Latin America, 15 countries:** 19,637,802 × $71.88 = **$1,411,565,207.76 a year**. Spanish-speaking only (no Brazil): $958,762,323.12.
  - **Regional informality:** 77.7% of business owners in 15 countries are informal (65,486,653 of 84,229,135).
- `pitch/market-size.md`, section 5, the projection. Each month: paying sellers = last month's × (1 − 8% churn) + new free sign-ups × conversion; revenue = paying sellers × $5.99.

  | | Markets live | Ceiling a year | Conservative | **Base** | Optimistic |
  |---|---|---|---|---|---|
  | **Year 3** | Peru | $123.6M | 572 payers, $32,836 | **2,288 payers, $131,344** | 9,154 payers, $525,374 |
  | **Year 5** | + Spanish-speaking countries | $958.8M | 2,489 payers, $149,312 | **9,957 payers, $597,246** | 39,829 payers, $2,388,985 |
  | **Year 10** | + Brazil | $1.41B | 9,270 payers, $632,269 | **37,078 payers, $2,529,075** | 148,314 payers, $10,116,301 |

  - Base sign-ups a month: 1,000 / 3,000 / 6,000 (years 1–3, Peru); 15,000 / 25,000 (years 4–5); 40,000 rising to 80,000 (years 6–10). Conservative is half, optimistic double.
  - Conversion: 2% / 4% / 8% (freemium benchmarks). Churn: 8% a month (Discovery Report).
  - Check: by year 10, base-case sign-ups add up to 4,200,000, or 21.4% of the region's owners in trade.
- Comparables (`research/competitors-vendeai.md`): Kyte had about 22,000 paying subscribers within about 3 years; Treinta claims more than 7 million businesses after about 6 years.

**Say out loud (about 45 s)**
> We built this from the bottom up, one seller at a time. One customer owns a small business that sells goods and pays us $5.99 a month: $71.88 a year. We start in Peru, where the official employment survey counts 1.7 million business owners in trade, and 85% of business owners are informal. Then the rest of Spanish-speaking Latin America, then Brazil: 19.6 million owners. Our base case: about 2,300 paying sellers in Peru by year three, 10,000 by year five, and 37,000 across Latin America by year ten, with $2.5 million in revenue. The optimistic case reaches 148,000 paying sellers and $10 million a year.

**Say it precisely:**
- **The ceilings assume every owner pays all year.** $123.6 million and $1.41 billion are the size of the market, not a forecast.
- **The projection subtracts churn.** It replaces the Discovery Report's 12,981 payers in year 5, which did not, and the base year 5 is now 9,957.
- **The ILO counts run high.** In Peru, ComexPerú's ~6 million is close to the ILO's 7.07 million owners (`pitch/market-size.md`).

**GAP:**
- **Sign-ups per month are our assumption.** No data yet. The Peru pilot measures them first, and they drive the whole projection.
- **Churn is not measured.** 8% a month is the Discovery Report's assumption.
- **Plan mix not modeled:** everyone pays $5.99. Medium ($9.99) and Business ($19.99) payers would add revenue.
- **Progressive fee not modeled.** No free threshold, % rate or revenue estimate.
- **No average sale value.** The interviews give weekly sales counts (3 to 300+), but no amounts.
- **Peru records and phone use:** no Peruvian source in our files measures how many owners keep no records or use a phone for the business.
- **Countries missing:** Venezuela (data from 2017–2020), Cuba and Nicaragua (no data); Paraguay has no trade split; Argentina's survey is urban only.

---

## 6. Competition / alternatives

**Message:** Sellers have options: Treinta, Kyte, Loyverse, Square POS, Sortly, and Meta's free tools. Each does one or two things; none combines free recording, chat and voice entry, credit and installments, and daily advice. Our plan to win: free where Treinta charges, every number confirmed by the seller where Kyte's are often wrong, and switching costs from each seller's history. Our real risk is Meta.

**Evidence**
- **Indirect alternatives** (`pitch/interview-logs.md`): Excel (7 of 7), paper notebooks (4 of 7), WhatsApp (7 of 7), a secretary (Automotive).
- **Similar apps** (`pitch/discovery-report.md`, competitor table; details in `research/competitors-vendeai.md`):

  | | Treinta | Kyte | Loyverse | Square POS | Sortly | **VendeAI** |
  |---|---|---|---|---|---|---|
  | Free to record sales | No | Limited (inventory from $13.99) | Yes | Yes, plus card fee | Up to 100 items | **Yes, always** |
  | Paid price | COP 39,900–79,900 a month (Colombia) | $9.99–$19.99 | $5–$25 add-ons | $49–$149 | $29–$299 | **$5.99, $9.99, $19.99** |
  | Chat or voice entry | No | AI entry in the top tier | No | No | No | **Yes** |
  | Credit, installments, sizes, wholesale | Weak | Weak | No | No | No | **Yes** |
  | AI advice from the seller's data | No | Smart assistant at $19.99 | No | No | No | **Yes** |
  | Built for | Latin American micro businesses | Social sellers, 140+ countries | Counter retail | Card-taking shops | Inventory teams | **Latin American independent sellers** |
  | Funding | $46M Series A (2022) | R$5.5M seed (2021) | Bootstrapped | Block, Inc. | Undisclosed | — |
  | Negative App Store reviews in our window | 117 | 104 | 6 | 105 | 15 | — |

- **Meta** (`pitch/discovery-report.md`, `research/ai-claim-test-vendeai.md`): its free Seller app writes listings with AI and suggests a price, but tracks no costs, profits or stock. Meta's Business Agent answers customers on WhatsApp for free and went global in June 2026.
- **What reviews say about them** (`research/complaints-vendeai.md`): 28% of 264 negative reviews are about paywalls; 26% of Kyte's say stock or profit numbers are wrong; about 70 of Treinta's 117 followed its removal of the free tier in 2026.
- `Vende AI/strategy/moat-ranking.md`:
  - Switching costs rank #1, and we can start building them now (each seller's history).
  - Network effects are "irrelevant to this business as specified."
  - The gap: scale economies matter #2, but we can't build them yet.

**Say out loud (about 45 s)**
> Today our sellers use Excel, notebooks and WhatsApp. There are apps, and each falls short. Treinta raised $46 million and then started charging to record a sale. Kyte is the closest: it takes WhatsApp orders, but its AI is only in the $19.99 plan, and 26% of its bad reviews say the numbers are wrong. Loyverse and Square are built for a shop counter, and Sortly for warehouses. None combines free recording, voice entry, credit and installments, and daily advice. Our plan to win: free where Treinta charges, every number confirmed by the seller, and a history she won't want to lose. Our real threat is Meta, which gives AI tools away. It can copy features, but not her history.

**GAP:**
- **No switching-costs benchmark.** The panel asked for a benchmark of how small-business finance apps build switching costs from transaction history. We don't have it.
- **Platform idea is only an idea.** The network-effects idea from the panel (an "eBay for the informal economy" with payments and payment terms) is in no file beyond the feedback. `moat-ranking.md` still lists network effects as not available.
- **Competitor AI untested.** We haven't tested Kyte's AI or Meta's Seller app (`research/competitors-vendeai.md`, flags).
- **Peru prices:** Treinta's prices are Colombia's; we have no Peru price for Treinta or Kyte.

---

## 7. Business model

**Message:** Recording is free forever. Sellers pay $5.99–$19.99 a month only for tools that make or recover money, and on Gemini Flash-Lite each payer covers about 25 free users and still leaves about $2 a month.

**Evidence**
- `Vende AI/prd.md`, "Plans":

  | Plan | Price a month | Adds |
  |---|---|---|
  | Freedom | $0 | Everything in "Free forever" |
  | Standard | $5.99 | Price suggestions |
  | Medium | $9.99 | Ready-to-send payment reminders |
  | Business | $19.99 | Promo messages and restock advice before catalog campaigns |

  No more than three paid tiers, and nothing free is ever moved into a paid tier.
- `research/unit-economics-gemini-vendeai.md` (re-estimated with Gemini prices; same usage as the Discovery Report):
  - Cost per active seller per month:
    - Gemini Flash: $0.44 at the 2027 price ($1.50 input / $7.50 output per million tokens).
    - Gemini 3.5 Flash-Lite: $0.14.
    - Discovery Report (old Claude/OpenAI prices): ~$0.07.
  - Contribution per payer at 4% conversion, Standard $5.99:
    - Flash-Lite: $2.13 (36%) for text only, $2.01 (34%) with voice. At 8% conversion: $3.91 (65%).
    - Flash at the 2027 price: −$5.32. The free plan loses money unless conversion is about 8% or more.
  - Voice is no longer the main cost. Gemini takes audio directly, and 10 voice notes cost a free seller less than 1 cent.
- `Vende AI/design.md`, Decisions: the free plan has 10 voice notes a month.
- `pitch/interview-logs.md`: sellers already pay for tools that move money.
  - 6 of 7 pay a 3.99% digital-wallet fee.
  - 4 of 7 pay a 20% marketplace fee.
  - 3 of 7 pay for software (S/25, S/49, S/89 a month).
- `research/complaints-vendeai.md`: "$10 a month seems excessive" for basic recording.

**Say out loud (about 45 s)**
> Recording a sale is free, forever. We charge only for tools that make or recover money: price suggestions at $5.99, ready-to-send payment reminders at $9.99, and promotions at $19.99. We run on Google's Gemini. On its Flash-Lite model, AI and hosting cost about 14 cents per seller a month. At 4% conversion, one paying seller covers about 25 free ones and still contributes about $2 a month, and $3.90 at 8%. Every seller who picks reminders or promotions adds $4 to $14 more. Our interviews also show sellers already accept fees that follow their sales: six of seven pay a wallet fee per transaction. That supports the progressive fee the panel suggested.

**GAP:**
- **Progressive fee not designed or modeled:** no free threshold, no % rate, and no revenue estimate.
- **Exact model price unconfirmed.** The app calls `gemini-3.5-flash`, which isn't on Google's pricing page, so the Flash numbers use the listed 3.6/3.8 Flash price. Confirm the price in Google AI Studio billing. The good numbers on this slide assume the app moves to Flash-Lite and passes the 200-message accuracy test first (`research/unit-economics-gemini-vendeai.md`).
- **Token split assumed.** The 80% input / 20% output split is an assumption, and Gemini thinking tokens aren't counted.
- **Prices:** use $5.99 / $9.99 / $19.99 everywhere. The Discovery Report's $5 / $10 / $20 is out of date.

---

## 8. Team

**Message:** The founder has lived this problem as a seller and as a coach to the same businesses, and has already built a working product.

**Evidence**
- `pitch/discovery-report.md`, Customer research: "Six years of selling through social media and online platforms, and coaching business owners in the small, medium, and informal economy."
- `Vende AI/CLAUDE.md`: the working product (live app, accounts, payments in test mode, three languages) was built for this course.

**Say out loud (about 45 s)**
> [Name] has spent six years selling through social media and online platforms, and coaching owners of small, medium and informal businesses: the same people VendeAI serves. That's where this problem comes from. We've already built a working product. It's live, with accounts, voice entry, Excel import, WhatsApp reminders, and Spanish, Portuguese and English. [Add: who else is on the team and their roles. Add: what we need to hire next, for example engineering or growth in Latin America.]

**GAP:**
- **Names and roles:** no file names the founder or any other team member, or gives roles.
- **No hiring plan or advisors** in any file.

---

## 9. Financials

**Message:** No revenue yet, since payments are in test mode. The unit economics work on Flash-Lite, and the base case grows to $131,344 of revenue in year 3, $597,246 in year 5 and $2,529,075 in year 10.

**Evidence**
- `Vende AI/CLAUDE.md`: Stripe runs in sandbox only (test keys), so no real payments have been taken.
- `pitch/analytics.md`: visitors, accounts and paid plans are not filled in yet.
- `research/unit-economics-gemini-vendeai.md`:
  - Cost per active seller per month: $0.14 on Flash-Lite, $0.44 on Flash at the 2027 price.
  - Contribution per payer per month, Standard $5.99, 4% conversion: $2.13 (36%) on Flash-Lite, text only; $2.01 (34%) with voice. At 8%: $3.91 (65%).
  - Lifetime value at 8% churn per month: $26.60 per payer, which allows $1.06 to win each free sign-up.
- `pitch/market-size.md`, section 5, revenue projection:

  | | Conservative | **Base** | Optimistic |
  |---|---|---|---|
  | Year 3 (Peru) | $32,836 | **$131,344** | $525,374 |
  | Year 5 (Spanish-speaking) | $149,312 | **$597,246** | $2,388,985 |
  | Year 10 (Latin America) | $632,269 | **$2,529,075** | $10,116,301 |

**Say out loud (about 45 s)**
> We don't have revenue yet. Payments run in test mode until the pilot. What we do have is the cost structure. On Gemini Flash-Lite, AI and hosting cost about 14 cents per active seller a month. At 4% conversion, each paying seller on Standard contributes about $2 a month after covering 24 free sellers and payment fees. A payer is worth about $27 over their lifetime, so we can spend about a dollar to win each free sign-up. Our base case grows revenue from $131,000 in year three, in Peru, to $600,000 in year five and $2.5 million in year ten.

**GAP:**
- **Only AI, hosting and payment fees are costed.** No salaries, marketing, legal or other costs, so there is no profit and loss, burn rate or break-even point.
- **Customer acquisition cost unknown.** The projection needs 1,000–80,000 sign-ups a month, but we don't know what a sign-up costs. The lifetime value allows about $1.06.
- **Churn is an assumption.** 8% per month is the Discovery Report's own figure; there is no measured benchmark (`research/unit-economics-gemini-vendeai.md`, section 5). The report's wording "(per year)" is a typo.
- **No traction numbers** to show (`pitch/analytics.md`).

---

## 10. Vision

**Message:** If all goes well, every informal seller in Latin America runs her business from one free record she owns, one that tells her what she earned, who owes her and what to do next. We get there the way we sized it: one seller, then Peru, then Latin America.

**The path (base case, `pitch/market-size.md`, section 5):**

| | Where | Sellers who have tried VendeAI | Paying sellers | Revenue that year |
|---|---|---|---|---|
| Now | 100-seller pilot in Peru | 100 | — | — |
| Year 3 | Peru | 120,000 | 2,288 | $131,344 |
| Year 5 | Spanish-speaking Latin America | 600,000 | 9,957 | $597,246 |
| Year 10 | All of Latin America, in Spanish and Portuguese | 4,200,000 | 37,078 (optimistic 148,314) | $2,529,075 (optimistic $10,116,301) |

**Evidence**
- `Vende AI/prd.md`: "brings everything a seller sells into one place (every channel, every customer, every product) and uses that full picture to tell them what to do next."
- `Vende AI/prd.md`, "Plans": recording is free forever, and nothing free is ever moved into a paid tier.
- `Vende AI/prd.md`, "Launch order": Spanish first; Portuguese, and with it Brazil and Pix, once the Portuguese legal documents are reviewed by a Brazilian lawyer.
- `Vende AI/strategy/moat-ranking.md`: switching costs from each seller's history are the #1 moat.
- `pitch/market-size.md`: 77.7% of business owners in 15 countries are informal; 84.8% in Peru.
- **The ask**, from `research/market-sizing-vendeai.md`, `Vende AI/prd.md` and `research/ai-claim-test-vendeai.md`:
  - The 100-seller pilot in Peru measures the inputs the projection depends on most: sign-ups, conversion and churn.
  - Accuracy target: across 200 real seller messages, sellers fix fewer than 1 card in 10.
  - It also measures whether sellers change a price or reorder because of a nudge.
- `Vende AI/probes/README.md`: three landing pages (collect, free record, daily assistant) test which promise makes sellers act.

**Say out loud (about 45 s)**
> Most business owners in Latin America are informal: 85% in Peru. They run real businesses from Excel, notebooks and WhatsApp. Our vision is that each of them runs it from one free record she owns, one that tells her what she earned, who owes her and what to do next. We'll get there the way we sized it: one seller, then Peru, then Latin America. By year five, 600,000 sellers have tried VendeAI. By year ten, 4.2 million, in Spanish and Portuguese, with 37,000 paying in our base case. It starts with 100 sellers in Peru. We're raising [amount] to prove sign-ups, conversion and accuracy. If you know sellers in Peru, we'd love an introduction.

**GAP:**
- **Amount:** no file gives an amount, how it would be used, or how long it would last.
- **Pilot details:** the pilot country is Peru (team decision, 2026-11-17). No start date or city yet.
- **Probe results are empty** (`Vende AI/probes/README.md`, `pitch/analytics.md`).
- **Platform vision not decided.** The panel's "eBay for the informal economy" idea is not in the PRD. Don't put it in the vision unless the team adopts it.

---

## Gaps to close before the pitch, by section

| Section | What's missing | Where to get it |
|---|---|---|
| 3 | Demo recording link; 3 user tests | `pitch/analytics.md`, `pitch/user-tests.md` |
| 3 | Pages split up, per the demo feedback | App change |
| 5, 9, 10 | Real sign-ups a month, conversion and churn (they drive the projection) | The Peru pilot |
| 6 | Treinta and Kyte prices in Peru | Their Peru pricing pages |
| 5, 7 | Progressive-fee model: free threshold, % rate, revenue | Rerun the revenue model with sale values from new interviews |
| 5, 7 | Average sale value per seller | Ask in the next interviews (only counts were asked) |
| 6 | Switching-costs benchmark from small-business finance apps | New research |
| 6, 10 | Platform / network-effects idea | Decide whether to pitch it as a later step; it is not in the PRD |
| 7 | Exact `gemini-3.5-flash` price; move to Flash-Lite after the accuracy test | Google AI Studio billing (`research/unit-economics-gemini-vendeai.md`) |
| 8 | Names and roles | Team |
| 9 | Full costs (salaries, marketing), burn rate, cost per sign-up | Team; the pilot |
| 9, 10 | Traction numbers | Vercel, Supabase, Stripe (`pitch/analytics.md`) |
| 5 | Peru data on records kept and phone use | INEI (ENAHO or its informal-sector reports) |
| 10 | Amount, use of funds, pilot start date and city in Peru | Team |
| All | Persona "Mariana" in `design.md` is a design persona, not a real customer | Don't present her as one |
