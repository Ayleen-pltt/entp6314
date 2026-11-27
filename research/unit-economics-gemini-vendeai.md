# Unit economics with Gemini: VendeAI

**Compiled:** 2026-11-17. Replaces the AI cost lines in the Discovery Report (`pitch/discovery-report.md`), which used Claude and OpenAI prices ($0.15 / $0.60 per million tokens). The app calls Gemini (`api/ai.js`, model `gemini-3.5-flash`).
**Prices:** the paid plans now end in .99: Standard $5.99, Medium $9.99, Business $19.99 (`Vende AI/prd.md`).

## 1. Gemini prices (paid tier, USD per 1 million tokens)

Source: https://aistudio.google.com/docs/pricing (redirected from ai.google.dev), read 2026-11-17.

| Model | Input | Output | Notes |
|---|---|---|---|
| Gemini 3.6 Flash / 3.8 Flash | $0.75 until Dec 31, 2026; **$1.50 from Jan 1, 2027** | $3.75 until Dec 31, 2026; **$7.50 from Jan 1, 2027** | One input price for text, image, video and audio |
| Gemini 3.5 Flash-Lite | $0.30 (text, image, video, audio) | $2.50 | |

Audio: "32 tokens per second of audio (1 minute = 1,920 tokens)" (https://aistudio.google.com/docs/audio).

**Flags**
- **`gemini-3.5-flash` (the model the app uses) is not on the pricing page.** The page was cut off after about 40k of 112k characters, so it may be listed further down. The 3.6/3.8 Flash price is used here as the closest listed Flash price. **Check the price of the exact model in the Google AI Studio billing page.**
- The page shows no "last updated" date.
- Thinking tokens are billed as output on Gemini models. The usage below assumes no thinking. If thinking is on, output cost goes up.

## 2. Usage per active seller per month

Same usage as the Discovery Report, so the results compare. The input/output split (80% / 20%) is my assumption; the report gave totals only.

| Task | Usage (Discovery Report) | Input tokens | Output tokens |
|---|---|---|---|
| Reading sale messages | 80 sales × ~1,000 tokens | 64,000 | 16,000 |
| Writing daily nudges and messages | 30 days × ~2,400 tokens | 57,600 | 14,400 |
| **Text total** | | **121,600** | **30,400** |
| Voice notes, paying seller | 40 notes × 30 s × 32 tokens/s | 38,400 | ~2,000 (≈50 words of text per note) |
| Voice notes, free seller | 10 notes a month (free-plan limit, `Vende AI/design.md`) | 9,600 | ~500 |
| Hosting and storage | — | ~$0.03 (Discovery Report) | |

With Gemini, a voice note goes straight to the model as audio. There is no separate transcription service, so the $0.006 per minute from the report no longer applies.

## 3. Cost per active seller per month

| | Flash, 2026 price | **Flash, 2027 price** | **Flash-Lite** | Discovery Report (old) |
|---|---|---|---|---|
| Text AI | $0.21 | $0.41 | $0.11 | ~$0.04 |
| + hosting | $0.24 | **$0.44** | **$0.14** | ~$0.07 |
| Voice, paying seller (40 notes) | +$0.04 | +$0.07 | +$0.02 | +$0.12 |
| Voice, free seller (10 notes) | +$0.01 | +$0.02 | +$0.004 | — |

**What changed:** voice is no longer the main cost; text output is. Gemini Flash costs about 6× the old estimate for text. Flash-Lite costs about 2×.

## 4. Contribution per paying seller per month

Revenue: one payer on Standard ($5.99), minus ~5% payment fees ($0.30). At 4% conversion, each payer carries 25 active sellers (1 payer + 24 free). At 8%, 12.5.

| Case | Cost of the active sellers | Contribution per payer | Margin |
|---|---|---|---|
| Flash 2027, text, 4% | −$11.01 | **−$5.32** | negative |
| Flash 2027, text, 8% | −$5.51 | **$0.19** | 3% |
| Flash 2026, text, 4% | −$5.88 | **−$0.19** | negative |
| **Flash-Lite, text, 4%** | −$3.56 | **$2.13** | 36% |
| **Flash-Lite, with voice, 4%** | −$3.68 | **$2.01** | 34% |
| **Flash-Lite, text, 8%** | −$1.78 | **$3.91** | 65% |

Discovery Report, for comparison: $3.95 (66%) for text only and $0.95 (16%) with voice, at 4%.

**What this means:**
- **On Gemini Flash at the 2027 price, the free plan loses money:** each paying seller costs more than they bring in, unless conversion is about 8% or more.
- **On Flash-Lite, the model works:** about $2 contribution per payer at 4%, and about $3.90 at 8%.
- Every payer on Medium ($9.99) or Business ($19.99) instead of Standard adds $4–14 a month on top.
- **Ways to lower cost:**
  - **Move the sale and advice tasks to Flash-Lite.** Before switching, run the PRD accuracy test: 200 real messages, under 1 fix in 10 cards.
  - **Use the app's own wording for free sellers' nudges, not the AI.** The app already writes every nudge with its rules (`Vende AI/CLAUDE.md`), and the AI only rewrites it. That removes about half the text cost of each free seller.
  - **Read simple sales with the built-in rules first,** and call the AI only when they fail.

## 5. Lifetime value and churn

The Discovery Report says "8% cancellation rate for monthly subscriptions (per year)." Its own math uses **8% per month**: $3.95 ÷ 0.08 = $49 (text) and $0.95 ÷ 0.08 = $12 (voice), which are the report's figures.

| Churn | Average paying life | LTV, Flash-Lite text, 4% | Allowed cost per free sign-up |
|---|---|---|---|
| **8% per month (recommended)** | 12.5 months | $26.60 | $1.06 |
| 8% per year | 150 months (12.5 years) | $320 | $12.80 |

**Recommendation: keep 8% per month and fix the wording in the report.**
- 8% a year means the average payer stays 12.5 years. That is longer than the 5-year horizon of our market sizing, and longer than Treinta or Kyte have existed.
- Our own reviews show users leave over price hikes and billing problems (`research/complaints-vendeai.md`, themes 6 and 7).
- Micro-sellers' businesses start and stop; 7 of 10 new mypes in Peru start out of necessity (`research/opportunity-scan-peru-mype-digitization.md`).
- Yearly churn can be shown later, once real data from the pilot exists.

**GAP:** no file has a measured churn benchmark for small-business subscription apps. 8% is the report's own assumption.
