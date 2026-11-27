# Testing the "Newly Possible" Claim

**Compiled:** 2026-09-25. Evidence window: roughly the last 18 months (Mar 2025 → Sep 2026), with older items where the counterargument needs them.

**The claim, with the prompt's blanks filled in:**
> *A multilingual supplier-card organizer is newly possible because **vision-language models** can now read a photographed card in any script, including handwritten margin notes, and turn it into **structured supplier fields** (MOQ, certifications, packaging), cheaply enough and offline enough to use on a trade-show floor.*

(A vision-language model is an AI model that takes an image and answers in text.)

**Target:** business owners and company employees who attend international fairs to find suppliers, worldwide.

The claim bundles **four separate sub-claims.** They don't stand or fall together:

| | Sub-claim | Short name |
|---|---|---|
| C1 | Reads **printed** text in non-Latin scripts (Chinese, Japanese, Korean, Arabic…) reliably | Scripts |
| C2 | Reads **handwritten** notes in the margins, often in mixed languages | Handwriting |
| C3 | Turns messy text into **meaningful supplier fields**: knows "MOQ 500pcs" is an MOQ, and knows a factory from a trading company | Structuring |
| C4 | Is **cheap and fast** at trade-show volume, ideally **offline** | Cost and offline |

---

## Evidence FOR (Mar 2025 → Sep 2026)

| Date | Event | Supports | Source |
|---|---|---|---|
| Jan 28, 2025 | **Qwen2.5-VL** (open weights): OCR expanded from 10 to **32 languages**; robust to blur, tilt, and low light | C1, C4 | [Analytics Vidhya](https://www.analyticsvidhya.com/blog/2025/01/qwen2-5-vl-vision-model/) |
| Mar 6, 2025 | **Mistral OCR** at ~$1 per 1,000 pages | C4 | [Mistral](https://mistral.ai/news/mistral-ocr/) |
| Sep 2025 | **Apple Foundation Models framework** (iOS 26): on-device model, "AI inference that is free of cost" and "available offline"; accepts image input | C3, C4 | [Apple Newsroom](https://www.apple.com/newsroom/2025/09/apples-foundation-models-framework-unlocks-new-intelligent-app-experiences/); [Apple ML Research](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates) |
| Oct 2025 | **PaddleOCR-VL**: a **0.9B-parameter** model, **109 languages**, Apache-2.0 license. Small enough to consider running on a phone. | C1, C4 | [Hugging Face](https://huggingface.co/PaddlePaddle/PaddleOCR-VL); [arXiv 2510.14528](https://arxiv.org/abs/2510.14528) |
| Oct 2025 | Six open OCR models released in one month (DeepSeek-OCR, PaddleOCR-VL, olmOCR-2, Chandra, Nanonets OCR2, LightOnOCR), so reading capability is now widely available | C1, C4 | [E2E Networks roundup](https://www.e2enetworks.com/blog/complete-guide-open-source-ocr-models-2025) [UNVERIFIED: secondary roundup] |
| Jan 2025 → Sep 2026 | **OCRBench v2** (a hard 10,000-question OCR benchmark): at launch, "most LMMs score below 50" out of 100. By Sep 2026, the top model scores **74.2%**. | C1, C2 (trend) | [arXiv 2501.00321](https://arxiv.org/abs/2501.00321); [BenchLM leaderboard, updated 2026-09-24](https://benchlm.ai/benchmarks/ocrbenchv2) |
| Jun 23, 2026 | **Mistral OCR 4**: **170 languages**, **$2–4 per 1,000 pages**, 72% average win rate in human preference tests | C1, C4 | [Mistral OCR 4](https://mistral.ai/news/ocr-4/) |
| 2025–2026 | **Adoption:** incumbents rebrand around AI. CamCard is now "CamCard AI Business Assistant"; Popl sells an "AI-native Universal Badge Scanner"; Blinq bundles an "AI Notetaker" and "AI Contact Enrichment" | C3 (market signal) | [CamCard App Store](https://apps.apple.com/us/app/camcard-ai-business-assistant/id349447615); [Popl](https://popl.co/pages/pricing); [Blinq](https://www.blinq.me/pricing) |
| Feb 2026 | **Adoption from users:** a paying CamCard user switched to a general-purpose AI model: "I just started using ChatGPT and it will create contact files and is way more accurate." | C1, C3 | [App Store review, Misc Go, 2026-02-12](https://apps.apple.com/us/app/id349447615?see-all=reviews) |

**Cost check for C4:** at Mistral OCR 4's $2–4 per 1,000 pages, a 300-card trip (both sides = 600 pages) costs **$1.20–$2.40**. Paying humans to type the same cards costs **$60–$75** at ScanBizCards' 20–25¢ per card ([pricing](https://www.scanbizcards.com/pricing/)). That is a ~30–60× cost drop. The C4 cost claim is well supported.

---

## Evidence AGAINST

| Date | Event | Undercuts | Source |
|---|---|---|---|
| Jan 2025 | OCRBench v2 authors: models struggle with "less frequently encountered text," "fine-grained perception," and "layout perception," and "handwritten content extraction" is "underexplored." | C1, C2 | [arXiv 2501.00321](https://arxiv.org/abs/2501.00321) |
| Jun 2025 (NeurIPS 2025) | **KIE-HVQA**, the first benchmark for OCR *hallucination* in degraded documents (the model inventing plausible text it can't actually see). Under blur and low contrast, models show "overreliance on linguistic priors" (they guess what text is likely), "resulting in the generation of hallucinatory content." | C1, C2, C3 | [arXiv 2506.20168](https://arxiv.org/abs/2506.20168) |
| Nov 2025 | "Existing MLLMs perform worse on vertically written Japanese text than on horizontally written Japanese text." Some Japanese cards are printed vertically. | C1 | [arXiv 2511.15059](https://arxiv.org/abs/2511.15059) |
| 2026 | **METATR** (29 languages): "substantial variability persists across scripts and layouts"; models "are often evaluated on… modern, printed texts mostly written in English." | C1, C2 | [arXiv 2605.26712](https://arxiv.org/abs/2605.26712) |
| Sep 2026 | Even the **best** OCRBench v2 score is 74.2%. **Only 3 models exceed 57%**, and the best small, phone-sized model listed (LFM2.5-VL-3B) scores **47.5%**. | C2, C4 (offline) | [BenchLM](https://benchlm.ai/benchmarks/ocrbenchv2) |
| 2025–2026 | **User evidence that AI upgrades made scanners worse:** "They updated it with AI and it lost every single one of its previous benefits" (CamCard, 2026-09-14). "Most cards required editing information even with the enhanced AI 'smart' feature enabled" (CamCard, 2026-06-12). Popl's scanner "is just using ai to guess the email and contact. It does not give real info" (2026-04-16). | C1, C3 | [CamCard reviews](https://apps.apple.com/us/app/id349447615?see-all=reviews); [Popl reviews](https://apps.apple.com/us/app/id1503939262?see-all=reviews) |
| 2025–2026 | **Scan accuracy is still the #1 complaint:** 40% of negative scanner reviews in the window ([complaints.md](complaints.md)) | C1 | App Store review coding |
| — | **No public business-card benchmark exists** for vision-language models. I found evaluations of documents, receipts, invoices, and IDs, but none of multilingual business cards, let alone handwritten supplier notes. | All | Search across arXiv and benchmark sites; see flags |

---

## Counterargument 1: "This was already possible five years ago"

**The strongest version:**

> Every reading capability you're counting on existed by 2021, and the one piece that didn't (turning notes into fields) was cheap to do with people.
>
> - **Printed multilingual cards (C1) were solved enough to sell.** In **Sept 2021**, Apple's **Live Text** read **Chinese, English, French, German, Italian, Portuguese, and Spanish** on-device, offline, for free, on every iPhone from the XS on ([TechPP](https://techpp.com/2021/10/11/live-text-on-iphone-guide/)). CamCard's strength in CJK batch scanning predates the current AI wave, and it built a business with **90,000+ App Store ratings** on it. **Sansan** has sold business-card digitization since 2007 and went public in 2019 ([Sansan](https://www.corp-sansan.com/news/2019/0619_ipo_3.html)).
> - **Structured card extraction was a commodity cloud API.** Microsoft shipped a **prebuilt business-card model** in Form Recognizer. It returned structured JSON (names, companies, job titles, emails, phones, addresses) ([Microsoft Learn](https://learn.microsoft.com/en-us/azure/applied-ai-services/form-recognizer/concept-business-card)). Microsoft has since **deprecated it** in v4.0. Read that as "the category didn't need a special model," not "the task was impossible."
> - **Turning handwriting into fields (C2, C3) was already solved with people.** ScanBizCards has sold *human* transcription for years, now at 20–25¢ a card ([pricing](https://www.scanbizcards.com/pricing/)). Sansan's corporate product reportedly uses human checkers. A virtual assistant can read "MOQ 500, BSCI cert, OEM ok" off a card and type it into a spreadsheet for less than the cost of the flight to Guangzhou.
> - **General vision-language models are three years old, not new.** GPT-4V shipped **Sept 25, 2023** ([OpenAI system card](https://cdn.openai.com/papers/GPTV_System_Card.pdf)).
> - **So AI capability was never what was missing.** If this product only needed AI, someone with Sansan's money or CamCard's user base would have built it for buyers. They built for sales teams because that's where the budgets are. Our own bottom-up sizing gives **$5.25M base-case ARR worldwide** from four fairs, spread across buyers from 220 countries, 69% of them from Belt and Road countries ([market-sizing.md](market-sizing.md)). The real obstacles are a **fragmented, international, hard-to-reach segment** and **distribution**, and new AI models don't change either.

**How much of this holds up:** most of it. **C1 isn't new.** Printed Chinese on a clean card was readable in 2021. And C3 was *possible* with human labor; what changed is the cost. The part it can't dismiss is **C4**: turning 300 cards *plus handwritten notes* into structured supplier records for ~$2 in minutes, with no human queue. The competitor evidence supports that this is new: BizConnect users wait **3 to 24+ hours** for "verification" ([competitors.md](competitors.md)), which suggests people still sit in the pipeline.

---

## Counterargument 2: "This still isn't possible"

**The strongest version:**

> Benchmarks and user reviews both say reliable, unsupervised extraction from real trade-show cards isn't here yet, and the way it fails is worse than the old OCR.
>
> - **The accuracy bar is per card, not per character.** A card has roughly 8 fields. At **95% per-field accuracy**, only 0.95^8 ≈ **66%** of cards come out fully correct, so **one card in three needs fixing.** That's the same "correct every card" experience users hate today ([complaints.md](complaints.md), Theme 1). Nothing published shows 99%+ per-field accuracy on multilingual cards photographed under show-floor conditions.
> - **Hard text is still hard.** The best OCRBench v2 score is **74.2%**, and only three models clear 57% ([BenchLM](https://benchlm.ai/benchmarks/ocrbenchv2)). The benchmark's own authors flag handwriting and uncommon text as weak spots ([arXiv 2501.00321](https://arxiv.org/abs/2501.00321)). METATR finds "substantial variability" across scripts ([arXiv 2605.26712](https://arxiv.org/abs/2605.26712)). Vertical Japanese is measurably worse ([arXiv 2511.15059](https://arxiv.org/abs/2511.15059)). Supplier notes are exactly this kind of text: handwritten, mixed-language, abbreviated ("MOQ 3k/色", "交期 25d").
> - **The new failure mode is worse.** Old OCR left a field blank or garbled, which is visibly wrong. A vision-language model under blur **fills in a plausible email or phone number** ([KIE-HVQA, arXiv 2506.20168](https://arxiv.org/abs/2506.20168)). For a factory contact, a confident wrong WeChat ID is *worse* than a blank one, because you won't know the contact is lost until you try to reach it. Users have already noticed: Popl's AI "is just using ai to guess the email."
> - **Offline and accurate conflict.** Proprietary cloud models "achieve the most consistent performance" (METATR). The best phone-sized model on the OCRBench v2 board scores **47.5%**. Apple's on-device model is ~3B parameters and "designed to support 15 languages" ([Apple ML Research](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)). So the offline requirement (C4) and the accuracy requirement (C1, C2) pull in opposite directions.
> - **Nobody has measured the actual task.** There is **no public business-card benchmark**, so "newly possible" is a guess from document benchmarks. Incumbents that added AI got *worse* reviews, not better (CamCard, 2026). If this were solved, it would be showing up in reviews.

**How much of this holds up:** a lot, for **C2 (handwriting)** and for the **offline + accurate combination.** It does *not* show that a product is impossible. It shows that a product that **silently trusts the model** is impossible. A design that shows confidence per field, highlights uncertain fields, keeps the original photo, and asks the user to confirm only the flagged fields gets around most of this. That is a design choice, not a capability the model needs to have.

---

## Verdict: which parts of the claim survive?

| Sub-claim | Verdict | Why |
|---|---|---|
| **C1: Scripts** (printed) | ❌ **Not new** | Readable on-device in 2021 (Live Text; CamCard). Coverage is broader now (109–170 languages), but that's an improvement, not a first. |
| **C2: Handwriting** | ⚠️ **Not yet proven** | Benchmarks flag it as a weak spot; no business-card or supplier-note measurement exists. |
| **C3: Structuring** (notes → MOQ, certs, factory vs. trader) | ✅ **New as software** | Possible before only with human transcription (ScanBizCards, Sansan). Vision-language models plus structured output make it software, but they need confidence flags because of hallucination risk. |
| **C4: Cost and speed** | ✅ **Clearly new** | ~$2 per 300-card trip vs. $60–75 for human transcription, in minutes rather than BizConnect's 3–24h queues. Offline is only *partly* new, because offline models are weaker. |

**A claim you can defend:**
> *"Turning a trade-show card, **including the scribbled supplier terms**, into a structured supplier record used to require a human transcriber and a wait of hours to a day. Since 2025, vision-language models do it for about a cent a card in seconds. The trade-off is that they sometimes guess, so the product shows confidence per field and asks you to confirm only what the model is unsure of."*

**Drop:** "newly possible because AI can read Chinese." Counterargument 1 beats that easily.

---

## The test that settles it

No public benchmark covers this task, so build a small one before pitching the claim:

1. Collect **200 real cards** from buyers who attended Canton Fair or Yiwu, both sides, with handwritten notes. Mix in Chinese, Japanese, Korean, Vietnamese, and Turkish cards.
2. Hand-label every field, including MOQ, certifications, and lead time.
3. Run 3–4 models: a cloud frontier model, Mistral OCR 4, PaddleOCR-VL (open, small), and Apple's on-device model.
4. Measure **per-field exact match**, **% of cards fully correct**, and the **hallucination rate** (fields filled in confidently but wrong).
5. **Pass bar (suggested):**
   - ≥98% on email and phone.
   - ≥90% on handwritten supplier terms.
   - Hallucination under 1%, *after* the confidence flag hides low-confidence fields.

If it passes, the claim is proven for your exact use case. If it fails on handwriting, rescope the product: printed fields are automatic, and handwritten notes become a *voice memo* the buyer records at the booth.

---

## Flags

- **The claim was a template.** I filled in [product] and [capability] from the earlier research. Adjust if you meant a different capability.
- **No business-card benchmark found.** This absence comes from searching arXiv and benchmark leaderboards; a private one may exist.
- **The 95%-per-field → 66% calculation** is illustrative. It assumes errors are independent across fields, which is my assumption.
- **BenchLM's leaderboard** is a third-party aggregator, and OCRBench v2 is "excluded from the weighted scoring formula" there. The model names and scores are as that page displayed them on 2026-09-24.
- **KIE-HVQA's page on OpenReview** was blocked. Its abstract comes from arXiv via a search result.
- **The E2E Networks "six models in October 2025" roundup** is secondary. PaddleOCR-VL's release is confirmed on Hugging Face and arXiv.
- **Microsoft's business-card model launch date** is not on the page I fetched. Only its versions (v2.1, and v3.0 from 2022-08-31) and its deprecation in v4.0 are confirmed. v2.1 supported only English locales.
