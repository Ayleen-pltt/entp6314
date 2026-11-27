# Opportunity Scan: Multilingual Business Card and Supplier Organizer for Cross-Border Sourcing

**Concept under test:** a tool that digitizes and translates supplier business cards in any script, captures supplier-specific notes (MOQ, certifications, packaging terms), and files each contact into a categorized supplier directory instead of a flat contact list.

**Target customer (international):** people who travel to **international trade fairs to find suppliers.**
- **Owners:** business owners and founders sourcing for their own company.
- **Employees:** buyers, sourcing, and procurement staff whom companies send to fairs.

The market is global, not tied to one country.

**Method:** web search and direct page fetches, 2026-09-25. Every claim has a source link. Anything I could not confirm from the source page itself is marked **[UNVERIFIED]** or listed in the flags section at the end. Reddit and G2 were blocked for every tool I had (details in the flags section), so the complaints come from Capterra, Trustpilot, and App Store reviews.

---

## 1. Who has this problem, and how many?

### Checking the pitch's own numbers first

| Claim in the pitch | What the evidence says | Source |
|---|---|---|
| "Up to 80% of cards are lost or thrown away within a week" | The number usually quoted is **88% thrown away in under a week**. It traces back to a 2016 Adobe blog post, **and that post cites no study.** Everyone else copies it from there. | [Adobe blog, 2016](https://blog.adobe.com/en/publish/2016/10/26/4-business-card-statistics-that-will-make-you-rethink-your-strategy); repeated by e.g. [BizGift](https://bizgift.com/blog/business-gifts/did-you-know-that-88-of-all-business-cards-are-thrown-away-in-1-week) **[UNVERIFIED: no primary study found]** |
| "Brokers eat 10–25% of profits" | The evidence supports two separate figures. China **sourcing agents charge 3–10% commission** (small orders sometimes 10%+). **Trading companies price 5–30% above the factory**, a markup that is built into the unit price and not disclosed. The pitch's 10–25% fits the trading-company case, not the agent case. | Agents: [Terrace International](https://terraceltd.com/en/blog/china-sourcing-agents-fees), [Supplyia](https://www.supplyia.com/china-sourcing-agent/). Trading cos.: [Advanta Sourcing](https://www.advantasourcing.com/blog/factory-vs-trading-company-china) ("Higher by 5–30% depending on product") |
| "Weeks of supply chain delays" | I found no source that measures this. | **[UNVERIFIED]** |

**Suggested fix for the pitch:** say "most cards are thrown away within a week (commonly cited as 88%)" and "trading-company markups of 5–30%". Don't present either as primary research.

### The population, sized globally

The problem shows up wherever a buyer from one country meets a supplier from another, so I sized it from the international sourcing hubs outward rather than from any one country.

**A. Global trade-fair base**

| Figure | Value | Source |
|---|---|---|
| Exhibitions worldwide, 2024 | **32,000 exhibitions, 4.7M exhibiting companies, 318M visits.** By region: Europe 102M, North America 89M, Asia-Pacific 84M | [UFI, May 2025](https://www.ufi.org/media-releases/ufi-releases-a-new-set-of-global-exhibition-industry-statistics/) |

**B. The big cross-border sourcing hubs (foreign buyers only)**

| Hub | Foreign buyers | Source |
|---|---|---|
| Canton Fair, Guangzhou: 138th session (autumn 2025) | **310,000+ from 223 countries**, +7.5% vs. prior session | [Caixin Global](https://www.caixinglobal.com/2025-11-06/us-buyers-return-as-canton-fair-hits-record-attendance-102379627.html) |
| Canton Fair: 139th session (spring 2026) | **314,000 from 220 countries** | [China Daily, May 2026](https://www.chinadaily.com.cn/a/202605/06/WS69fb0733a310d6866eb471fc.html) |
| Yiwu International Trade Market (permanent wholesale market, ~80,000 booths) | **500,000+ overseas buyers a year**; trade ties with 233 countries; about 3,900 foreign traders a day in 2024 | Booths and countries: [People's Daily, Jan 2026](https://en.people.cn/n3/2026/0119/c90000-20415820.html). Buyer figures: [Golden Shiny Yiwu guide](https://goldenshiny.com/yiwu-market-guide-full-details-on-products-district-layout/) **[UNVERIFIED: the buyer figures come from a sourcing agent's guide, not an official source]** |
| HKTDC Hong Kong Electronics Fair plus electronicAsia (autumn 2025) | **~60,000 industry buyers from 142 countries and regions** | [HKTDC press release, Oct 16 2025](https://www.hktdc.com/event/hkelectronicsfairae/en/press-release) |
| Ambiente, Christmasworld and Creativeworld, Frankfurt (Feb 2026) | **~140,000 visitors, 71% international, 170 countries.** Top visitor countries: Italy, China, Netherlands, USA, France | [Messe Frankfurt final report 2026](https://ambiente.messefrankfurt.com/frankfurt/en/press/press-releases/ambiente/final-report-2026.html) |

**C. Firms that buy across borders**

| Figure | Value | Source |
|---|---|---|
| Alibaba.com, as a proxy for cross-border B2B buyers | **40M+ registered buyers in 200+ countries** | [Alibaba.com seller blog, 2026](https://seller.alibaba.com/blogs/2026/global/b2b-ecommerce/alibaba-com-global-influence-guide-2026) |
| EU: share of firms importing from outside the EU that are SMEs (2024) | **95.1%** of those firms, but only 38.6% of the import value | [Eurostat, Statistics Explained](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=International_trade_in_goods_by_enterprise_characteristics) **[absolute EU importer count not found]** |
| U.S.: identified importers (2024, preliminary) | **239,231**, of which **232,804 (~97%) are SMEs** | [U.S. Census Bureau](https://www.census.gov/foreign-trade/Press-Release/edb/2024prelimprofile.pdf) |

**D. How many people existing scanner apps reach**

| App | Reach | Source |
|---|---|---|
| Covve | "trusted by over 2 million professionals" (vendor claim) | [Covve, App Store](https://apps.apple.com/us/app/covve-business-card-scanner/id1459654107) |
| Sansan's Eight (Japan) | 3.3M+ users since 2012 (older figure) | [Sansan, 2022](https://www.corp-sansan.com/news/2022/0422.html) **[UNVERIFIED: no current figure]** |

The pattern holds in every region: **the firms importing across borders are overwhelmingly small.** They are 95–97% SMEs in both the EU and the U.S. In most of those firms, the **owner** does the sourcing. Larger firms send **employees**: see the sourcing and procurement job postings in [complaints.md](complaints.md), which pay $65K–$200K and name the Canton Fair and Hong Kong fairs.

**Where Canton Fair buyers come from (138th session):** "buyers from countries along the Belt and Road totaled 214,000… 69% of the total." Belt and Road countries are China's partner countries, mostly in Asia, Africa, the Middle East, and Eastern Europe. Growth: "European Union, the Middle East, the United States, and Brazil… 32.7%, 13.9%, 14%, and 33.2%." ([INFO Guangdong](https://info.newsgd.com/node_e858de83bc/3870fd921e.shtml)) Most buyers are not from the US or Western Europe.

### My global estimate (reasoning, not a measured figure)

1. **Bottom-up from the hubs:** add up foreign buyers per year at just four hubs:
   - Canton Fair, both sessions: ~624K
   - Yiwu: ~500K
   - Frankfurt consumer-goods fairs: ~100K international visitors (71% of ~140K)
   - Hong Kong Electronics Fair, autumn: ~60K

   That comes to **~1.3M foreign buyer visits a year.** Many buyers go to several of these or return every session. I estimate **~0.6–1.0M unique people**, but that ratio is my assumption.
2. **Add the rest of the world:** thousands of other B2B fairs also produce cross-border card exchanges. Examples include Hannover Messe, Automechanika, the Yiwu and Shenzhen fairs, and India's and Vietnam's export shows. If just **1% of the 318M UFI visits** are cross-border B2B buyers collecting foreign supplier cards, that alone is **~3M visits**. **[ASSUMPTION: the 1% is not sourced]**
3. **Working number:** **~1–3M professionals worldwide each year** bring home supplier cards in a language or script they don't read. The bottom-up revenue model in [market-sizing.md](market-sizing.md) counts only four fairs, giving 314K–1.03M target users. Behind them sits a larger pool of **tens of millions of cross-border SME buyers**. Alibaba.com's 40M+ registered buyers are the upper-bound signal.
4. **Where the pain is worst:** buyers where **neither side's first language is English.** Examples: a Brazilian, Saudi, Nigerian, or Polish buyer holding a Chinese, Vietnamese, or Turkish card. Canton Fair alone draws buyers from 220+ countries, and English-first scanners serve these buyers worst. My suggested beachhead is SME buyers from Latin America, the Middle East, Africa, and Europe who attend the Chinese sourcing hubs (Canton, Yiwu, Hong Kong), rather than any single country.

---

## 2. What do they use today?

**Generic card scanners (treat every card as a contact)**
- **CamCard:** free for 100 scans, paid from $9.99/mo. Reviewers say it is strongest on Chinese, Japanese, and Korean batch scanning. ([Zapier](https://zapier.com/blog/best-business-card-scanner-software/); [B2Brain comparison](https://www.b2brain.com/blogs/best-card-scanner-app))
- **Covve Scan:** $59.99–$229/yr, claims 60+ languages. ([App Store](https://apps.apple.com/us/app/covve-business-card-scanner/id1459654107))
- **ABBYY Business Card Reader:** subscription. ([App Store](https://apps.apple.com/us/app/business-card-scanner-by-abbyy/id898215947))
- **HubSpot Business Card Scanner:** free inside the HubSpot CRM app. ([HubSpot](https://www.hubspot.com/products/business-card-scanner-app))
- **Popl, HiHello, Haystack, Blinq, Contacts+, Habsy:** digital-card and scanner hybrids, roughly $2.50–$16/mo. ([Zapier](https://zapier.com/blog/best-business-card-scanner-software/))
- **BizConnect:** 30+ languages, handles bilingual cards. ([BizConnect blog](https://blog.bizconnectus.com/blog/best-business-card-scanner-2026-real-buyers-guide/))
- **Sansan / Eight:** a large business-card platform in Japan. ([Sansan](https://www.corp-sansan.com/news/2022/0422.html))

**Exhibitor-side lead capture (the wrong side of the booth)**
- **iCapture** and badge-scan lead retrieval tools are built for exhibitors, not for buyers walking the floor. ([B2Brain](https://www.b2brain.com/blogs/best-card-scanner-app))

**Manual workarounds**
- Sorting cards by priority after the fair and matching them to notes and product photos, with advice to follow up within a week. ([Golden Shiny Canton Fair buyer guide](https://goldenshiny.com/canton-fair-2025-autumn-buyer-guide/))
- Spreadsheets and CRMs. Reddit users are reported to complain that scanners stop at the contact record and never get data into a CRM, spreadsheet, or follow-up sequence. ([B2Brain, summarizing r/SaaS](https://www.b2brain.com/blogs/best-card-scanner-app)) **[UNVERIFIED: secondhand; I could not open Reddit]**
- WeChat as the actual channel to the supplier. A CEO in import/export asked ABBYY to "make the APP compatible with the WeChat app." ([Capterra](https://www.capterra.com/p/164896/ABBYY-Business-Card-Reader/reviews/))
- Paying intermediaries to avoid managing factories directly: sourcing agents (3–10%) or trading companies (5–30% markup). ([Terrace](https://terraceltd.com/en/blog/china-sourcing-agents-fees); [Advanta](https://www.advantasourcing.com/blog/factory-vs-trading-company-china))

**Gap:** none of the scanner product pages or reviews I read offer supplier fields (MOQ, certifications, lead time, packaging, factory vs. trading company) or organize contacts by product category or sourcing stage. A HubSpot Community idea titled "Business card scanner – customisable input fields?" points to the same demand. ([HubSpot Community](https://community.hubspot.com/t5/HubSpot-Ideas/Business-card-scanner-customisable-input-fields/idi-p/915240)) **[UNVERIFIED: page returned HTTP 403; I saw the title only in search results]**

---

## 3. Complaints about current solutions (12 quotes)

| # | Quote | Who / where | Link |
|---|---|---|---|
| 1 | "Very often the scans results in inaccurate information" | Michell M., **Owner, International Trade**, Oct 2020, Capterra (CamCard) | [Capterra](https://www.capterra.com/p/193403/CamCard/reviews/) |
| 2 | "it does not accommodate some foreign characters and some languages" | Lungile D., Jun 2021, Capterra (CamCard) | [Capterra](https://www.capterra.com/p/193403/CamCard/reviews/) |
| 3 | "Turkish characters are not be recognized" | Verified reviewer, Strategic Planning Mgr, Automotive, Apr 2021, Capterra (CamCard) | [Capterra](https://www.capterra.com/p/193403/CamCard/reviews/) |
| 4 | "The scanning function doesnt always recognise different formats" | Verified reviewer, **Purchasing Assistant, Electronics Manufacturing**, Jun 2021, Capterra (CamCard) | [Capterra](https://www.capterra.com/p/193403/CamCard/reviews/) |
| 5 | "make the APP compatible with the WeChat app" | Adam M., **CEO, Import and Export**, Oct 2020, Capterra (ABBYY) | [Capterra](https://www.capterra.com/p/164896/ABBYY-Business-Card-Reader/reviews/) |
| 6 | "The scan and the OCR quality are not great and it cannot deal with all card shapes or types" | Hammam A., Civil Engineer, Apr 2023, Capterra (ABBYY) | [Capterra](https://www.capterra.com/p/164896/ABBYY-Business-Card-Reader/reviews/) |
| 7 | "Diacritics are not recognized everytime" | Pavel B., Financial Analyst, Apr 2019, Capterra (ABBYY) | [Capterra](https://www.capterra.com/p/164896/ABBYY-Business-Card-Reader/reviews/) |
| 8 | "I have to correct every single card I scan…It constantly puts the business name everywhere but in the business name field." | peroy924, 3★, App Store (Covve) | [App Store](https://apps.apple.com/us/app/covve-business-card-scanner/id1459654107) |
| 9 | "all my contacts and hard accumulated database is gone." | Razzzie, App Store review (CamCard) | [JustUseApp mirror of App Store reviews](https://justuseapp.com/en/app/349447615/camcard-business-card-scanner/reviews) |
| 10 | "I lost all my hundreds of card to my customers and business contacts." | Dawnthedogtrainer, App Store review (CamCard) | [JustUseApp](https://justuseapp.com/en/app/349447615/camcard-business-card-scanner/reviews) |
| 11 | "Be sure to check any cards you scan, don't scan and pitch the cards…the OCR [needs] improvement." | KenSzCT, App Store review (CamCard) | [JustUseApp](https://justuseapp.com/en/app/349447615/camcard-business-card-scanner/reviews) |
| 12 | "it does not do that as claimed so I cancel my 3-day free trial" (on migrating card data into Google Contacts) | ROBERT M, 1★, May 20 2026, Trustpilot (CamCard) | [Trustpilot](https://www.trustpilot.com/review/www.camcard.com) |

**Patterns:**
- **Accuracy on non-Latin and accented scripts** (1–4, 6, 7, 11). This is the core promise of the concept.
- **Data loss and lock-in** (9, 10). The pitch says cards get lost in a drawer, but reviewers say they also get lost inside the app.
- **Contacts stuck in the scanner** (5, 8, 12). Data doesn't reach WeChat, a CRM, or Google Contacts.
- Two of the most relevant complaints (1, 5) come from **international-trade owners**, the exact target user.

---

## 4. Why might this be newly solvable with AI in 2026?

Older scanners use template OCR: they find text, then guess which field each line belongs to. Four changes since 2023 make it possible to read a whole card, handwriting included, in any script, and return a structured supplier record.

| Capability | What changed | When | Source |
|---|---|---|---|
| **Vision-language models that read and reason about images** | GPT-4V let a general model read photos and documents and answer questions about them. This covers layout, context, and handwriting in the margins, not just the printed text. | **Sept 25, 2023** | [OpenAI GPT-4V system card](https://cdn.openai.com/papers/GPTV_System_Card.pdf); [CNBC](https://www.cnbc.com/2023/09/25/chatgpt-speak-listen-process-images-openai.html) |
| **Open multilingual OCR models, strong on Chinese** | Alibaba's Qwen2.5-VL expanded OCR from 10 to **32 languages** and is robust to blur, tilt, and low light, the conditions of a photo taken on a trade-show floor. The open weights allow self-hosting. | **Jan 28, 2025** | [Analytics Vidhya](https://www.analyticsvidhya.com/blog/2025/01/qwen2-5-vl-vision-model/); [Qwen3-VL repo (successor)](https://github.com/qwenlm/qwen3-vl) |
| **Low-cost document OCR APIs** | Mistral OCR launched at ~$1 per 1,000 pages, with reported handwriting accuracy of 88.9% vs. Azure's 78.2%. **Mistral OCR 4** (June 23, 2026) covers **170 languages** at $2–4 per 1,000 pages. One card side is one page, so a 300-card trip costs under $2 to process. | **Mar 6, 2025 → Jun 23, 2026** | [Mistral OCR](https://mistral.ai/news/mistral-ocr/); [Mistral OCR 4](https://mistral.ai/news/ocr-4/) **[handwriting figure UNVERIFIED: from search summary, not confirmed on the page]** |
| **Free, offline, on-device LLM on iPhone** | Apple's Foundation Models framework gives third-party apps "AI inference that is free of cost" that is "available offline". Cards can be parsed on the fair floor without Wi-Fi or per-scan cost. The model accepts image input and supports 15 languages. | **Sept 2025 (iOS 26)** | [Apple Newsroom](https://www.apple.com/newsroom/2025/09/apples-foundation-models-framework-unlocks-new-intelligent-app-experiences/); [Apple ML Research](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates) |
| **Reliable structured output** | LLM APIs can now return JSON that matches a fixed schema. That makes it practical to fill fields like `moq`, `certifications[]`, `factory_or_trader`, and `product_category` from a card photo plus a spoken note. | **Aug 2024** (OpenAI Structured Outputs) | [OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/) **[UNVERIFIED: page returned 403; the date is from my background knowledge]** |

**What this means for the product:** a scan can now produce a supplier record rather than a vCard. The model reads both sides of a bilingual card (for example, Chinese on the back), transliterates the names, reads handwritten MOQ and certification notes, guesses factory vs. trading company, and tags the product category, all offline on a phone. Before 2025 this took a separate tool for each step, and each one failed on the scripts and handwriting reviewers complain about in section 3.

**Risk:** the same capabilities are open to incumbents. CamCard, Covve, and HubSpot can add an LLM pass. Being able to read cards well won't set the product apart for long. The lasting advantage is the **supplier data model and workflow**: MOQ, certifications, sourcing stage, WeChat and WhatsApp links, and a team directory.

---

## Could not verify / flags

- **Reddit (all of section 3's Reddit request):** blocked. WebFetch refuses reddit.com, WebSearch refuses reddit.com as a domain filter, and the built-in browser blocks old.reddit.com. **No Reddit quotes are included.** The only Reddit reference is B2Brain's secondhand summary of r/SaaS (section 2).
- **G2 and TrustRadius:** HTTP 403 on every fetch. No quotes from either.
- **Google Play and CamCard's U.S. App Store page:** HTTP 404 and ENOTFOUND. CamCard app-store quotes come from JustUseApp, a third-party mirror of App Store reviews, not from Apple directly.
- **Quote wording:** quotes were pulled through a fetch tool that runs pages through a summarizing model. I asked for exact wording, and the Capterra quotes include the reviewers' own typos ("doesnt", "not be recognized"). Still, **spot-check each quote against its link before publishing.** Some reviews are older (2019–2022). The newest are from 2026 (Trustpilot, May 2026; Capterra, Jan 2026).
- **88% / "80%" cards-thrown-away statistic:** no primary study. It traces to an unsourced 2016 Adobe blog post.
- **"Weeks of supply chain delays" from losing a contact:** no source found.
- **Global sizing assumptions:** the 0.6–1.0M unique-buyer figure (after removing overlap across hubs) and the "1% of UFI visits are cross-border B2B buyers" are my assumptions. Each fair reports visits per session, not unique people.
- **Yiwu "500,000+ overseas buyers a year" and "3,900 foreign traders a day":** from a sourcing agent's guide. The official People's Daily piece confirms only the booths, trade value, and 233 countries.
- **Absolute number of EU importing firms:** Eurostat pages I could load give only percentages (95.1% SMEs in 2024). The raw count is in the Eurostat `ext_tec` dataset, which I did not query.
- **Missing national counts:** I found no reliable count of importing firms in India, Brazil, the Gulf states, or other large buyer countries.
- **Mistral OCR handwriting accuracy (88.9% vs. 78.2%)** and **OpenAI Structured Outputs date:** from search snippets or my own knowledge, not confirmed on the source page.
- **Eight user count (3.3M):** from a 2022 press release. No current figure found.
- **HubSpot "customisable input fields" idea post:** seen only as a search result title (403 on fetch).
