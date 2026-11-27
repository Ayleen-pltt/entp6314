# Complaints About Business Card Scanner and Contact Organizer Tools (Mar 2025 – Sep 2026)

**Companion to:** [opportunity-scan.md](opportunity-scan.md) (multilingual card and supplier organizer). **Target:** business owners and company employees who travel to international trade fairs to find suppliers, worldwide.
**Window:** 18 months, **2025-03-25 → 2026-09-25**. Compiled 2026-09-25.

## Method, and what I could not reach

| Source | Status | What I got |
|---|---|---|
| **Apple App Store** | ✅ Worked | Pulled **1,049 reviews** dated in the window from Apple's public review feed (`itunes.apple.com/{country}/rss/customerreviews/…/sortby=mostrecent/json`). Covers **12 apps** in **6 storefronts** (US, UK, Canada, Australia, India, Singapore). **126 are negative (1–3★).** I hand-coded **120 of those** into themes. The other 6 were off-topic or blank. Quotes are copied **verbatim from the feed**, not paraphrased. |
| **Capterra** | ⚠️ Almost empty | The CamCard, Covve Scan, Popl, and ABBYY pages have **no scanner reviews in the window.** The newest Covve Scan review is from June 2022. CamCard has one Jan 2026 review with no complaint content. ([CamCard](https://www.capterra.com/p/193403/CamCard/reviews/), [Covve Scan](https://www.capterra.com/p/227883/Covve-Scan/reviews/), [Popl](https://www.capterra.com/p/252928/Popl/reviews/)) |
| **Trustpilot** (substitute) | ✅ | 1 in-window review for CamCard, quoted below. ([Trustpilot](https://www.trustpilot.com/review/www.camcard.com)) |
| **G2** | ❌ Blocked | HTTP 403 on every product and category page. |
| **Reddit** | ❌ Blocked | Blocked by the page fetcher, by web search, and by the built-in browser. **No Reddit data in this file.** |
| **Google Play** | ❌ | HTTP 404 to the fetcher. |

**Apps covered:** CamCard, ABBYY Business Card Reader (and Pro), Covve Scan, ScanBizCards (and Lite), SamCard, CardKeeper, "Business Card Scanner + Reader", "Card Scanner – Business Card", plus the scanner features inside Blinq and HiHello. For those two, I kept only reviews that mention scanning.

**Limits of this data:**
- **App Store reviews have no per-review links.** Each quote links to that app's review page in the storefront where it was posted, with the reviewer's name and date so you can find it.
- **All six storefronts are English-language.** Buyers in China, Latin America, and the Middle East are under-represented.
- Apple's feed returns at most 500 recent reviews per app per country, which was enough to cover the full window for every app here.

### How well these reviewers match our target
**Target:** owners and employees who attend international fairs to find suppliers.

Most App Store reviewers **don't say who they are.** Where they do, many are **sales users** capturing leads (for example, "70 salesmen unable to scan cards", Covve). They are not buyers collecting supplier cards.

The reviewers who clearly match the target are **older Capterra reviews**, outside the 18-month window:
- "Owner, International Trade" (Michell M., CamCard, 2020)
- "Purchasing Assistant, Electrical/Electronic Manufacturing" (CamCard, 2021)
- "CEO, Import and Export" (Adam M., ABBYY, 2020)

Those are in [opportunity-scan.md](opportunity-scan.md) §3.

**What this means:** the themes below show what breaks in current tools, but **not established** is how often they hit *buyers at fairs* specifically. The job postings at the end speak directly to the **employee** segment.

---

## Summary

Percentages are of the 120 coded negative reviews. One review can fall under more than one theme.

| # | Theme | Reviews | Share | Apps affected | Product or pricing? |
|---|---|---|---|---|---|
| 1 | **Scans are inaccurate, so every card needs manual correction** | 48 | **40%** | 8 | **Product** |
| 2 | **Paywalls, forced subscriptions, surprise charges** | 38 | **32%** | 7 | **Pricing** |
| 3 | **Export, sync, and CRM integration failures** | 21 | 18% | 7 | Product (sometimes a paywalled feature) |
| 4 | **Buggy, clunky editing, crashes, ads, forced sign-up** | 23 | 19% | 6 | Product (ads are a monetization choice) |
| 5 | **Lost or locked contact databases** | 13 | 11% | 5 | **Both:** about half from paywall changes, half from sync/migration bugs |
| 6 | **"AI" upgrades don't deliver; ChatGPT does it better** | 8 | 7% | 3 | Product |
| 7 | **No notes, custom fields, search, or batch processing** | 6 | 5% | 3 | Product |

**Main finding:** complaints are mostly about the product (themes 1, 3, 4, 6, 7). But the most *emotional* complaints are about pricing (themes 2 and 5). Long-time users feel their contact history is being held hostage after the app switched to a subscription.

---

## Theme 1: Inaccurate scans; every card needs manual correction
**48 of 120 (40%), 8 apps. PRODUCT problem.**

The most common complaint by far. Reviewers repeatedly say that fixing the scan takes longer than typing the card by hand. Fields end up in the wrong place (company name in the address field, first and last name merged), and busy or stylized card designs defeat the OCR.

> "I have to spend more time editing the scan than I would spend entering the data myself. That defeats the purpose, doesn't it?"
> **JhollJr, 1★, 2025-08-02, ABBYY Business Card Reader Pro (US)** [App Store](https://apps.apple.com/us/app/id347345474?see-all=reviews)

> "I have to correct every single card I scan in one way or another. It constantly puts the business name everywhere but in the business name field. It will put descriptions or other information written on business cards as one long text thread in the address field or job field."
> **peroy924, 3★, 2026-08-09, Covve Scan (US)** [App Store](https://apps.apple.com/us/app/id1459654107?see-all=reviews)

> "every single card has details that are totally up the creek! In this day and age a scanning application should actually be able to read, not just "guess"!"
> **1ihws, 1★, 2025-08-27, CamCard (Australia)** [App Store](https://apps.apple.com/au/app/id349447615?see-all=reviews)

**Why this is a product problem:** paying users complain just as much as free users. Price doesn't fix it.

**What it means for the concept:** the peroy924 review also notes that *"descriptions or other information written on business cards"* get dumped into one field. On a supplier's card, that dumped text is exactly the MOQ, certification, and product-line information the concept wants to capture as structured fields.

---

## Theme 2: Paywalls, forced subscriptions, surprise charges
**38 of 120 (32%), 7 apps. PRICING problem.**

The complaints fall into three patterns:
- Apps that were bought once and later moved to subscriptions.
- Free tiers capped at 10 cards (ABBYY) or 100 cards.
- Hidden per-card "transcription credits" and billing that doesn't match the quoted price.

> "they don't mention that to actually digitize the information on your business cards and export it to excel/outlook etc is going to cost you hundreds of dollars in "transcription credits"."
> **"Additional purchases needed", 1★, 2026-02-27, ScanBizCards (US)** [App Store](https://apps.apple.com/us/app/id335047649?see-all=reviews)

> "I've used this app for years for free and now I'm required to pay $50 annually? What about all the cards I had on here? They are lost unless I pay?"
> **Dèénø, 1★, 2025-04-23, CamCard (US)** [App Store](https://apps.apple.com/us/app/id349447615?see-all=reviews)

> "Pricing error or misleading advertising. Quoted $49.99. email confirmation $69.99. Actual credit card charge $79.09."
> **CTAC74, 2★, 2025-05-04, CamCard (Canada)** [App Store](https://apps.apple.com/ca/app/id349447615?see-all=reviews)

**Why this is a pricing problem:** the complaint is about how and when users are charged, not about what the product does. For context, prices for these apps run from about $35/yr (CamCard, per a review) to $59.99–$229/yr (Covve, per its [App Store listing](https://apps.apple.com/us/app/covve-business-card-scanner/id1459654107)).

**What it means for the concept:** users resent paying for *storage of their own contacts.* A supplier-intelligence product should charge for the intelligence layer (structuring, translating, organizing) and never hold the raw card archive hostage.

---

## Theme 3: Export, sync, and CRM integration failures
**21 of 120 (18%), 7 apps. PRODUCT problem** (sometimes a paywalled feature, which overlaps with Theme 2).

Contacts fail to reach iPhone Contacts, Excel/CSV, Salesforce, Zapier, or a second device. Buyers hit this at the worst moment: back from a show with hundreds of contacts to move into a CRM.

> "You can only export 1 contact at a time as a CSV. I'm not sending 600 emails to myself."
> **FUgoogle!!!!!!, 1★, 2026-01-19, Business Card Scanner + Reader (US)** [App Store](https://apps.apple.com/us/app/id1533647561?see-all=reviews)

> "Last update broke zapier integration. 70 salesmen unable to scan cards."
> **fatjon99, 3★, 2026-06-01, Covve Scan (UK)** [App Store](https://apps.apple.com/gb/app/id1459654107?see-all=reviews)

> "I want batch processing of cards using OCR. Not human. I want output as CSV file that I can take into any crm."
> **RG.here, 1★, 2026-07-14, ScanBizCards (India)** [App Store](https://apps.apple.com/in/app/id335047649?see-all=reviews)

Outside the App Store, the only in-window Trustpilot review makes the same complaint. A CamCard user says it *"does not do that as claimed"* about migrating card data into Google Contacts. ([Trustpilot, ROBERT M, 2026-05-20](https://www.trustpilot.com/review/www.camcard.com))

---

## Theme 4: Clunky editing, crashes, ads, forced sign-up
**23 of 120 (19%), 6 apps. PRODUCT problem** (the ads are a monetization decision).

The most repeated specific bug: when you tap a field to fix it, the card photo covers the field. Others: crashes on new iPhones, apps that only work on Wi-Fi, and video ads before every scan.

> "manual editing is required on 9 out of 10 scans. The picture overlays the field you try to edit and it's a freaking nightmare to edit the info."
> **Diroginese, 3★, 2025-07-24, ScanBizCards (US)** [App Store](https://apps.apple.com/us/app/id335047649?see-all=reviews)

> "It need very strong network, only WiFi it works. Not even in 5G. It becomes very difficult to use it when required to scan"
> **TeakwoodTravels, 1★, 2026-07-04, Covve Scan (India)** [App Store](https://apps.apple.com/in/app/id1459654107?see-all=reviews)

> "You have to wait to go through 2 full length video ads before you can use app."
> **rambler98, 1★, 2025-09-01, Card Scanner – Business Card (Canada)** [App Store](https://apps.apple.com/ca/app/id1617959390?see-all=reviews)

**What it means for the concept:** the Wi-Fi complaint matters most. Trade-show floors like Canton Fair and Yiwu often have poor connectivity, so **offline capture is a real requirement.**

---

## Theme 5: Lost or locked contact databases
**13 of 120 (11%), 5 apps. BOTH product and pricing.**

About half of these are pricing-driven: cards made inaccessible after a switch to subscription. The other half are product failures: an update wiped the data, or cards didn't carry over to a new phone. This is the theme that most directly contradicts the "saving deals before they hit the trash can" promise, because the cards get lost *inside* the tools too.

> "They added a new paid subscription and deleted all my info without notice. 0/10 would not recommend to anyone after this"
> **Brandy..........7, 1★, 2026-03-06, CamCard (US)** [App Store](https://apps.apple.com/us/app/id349447615?see-all=reviews)

> "An app update deleted all my cards. Absolute rubbish, as it is impossible to recover or even rescan cards."
> **pmi07015, 1★, 2025-04-10, ABBYY Business Card Reader (UK)** [App Store](https://apps.apple.com/gb/app/id898215947?see-all=reviews)

> "Payed for lifetime membership but changed phones and now receiving a message that server cannot be found when logging in with email."
> **Travisk2026, 1★, 2026-01-23, Covve Scan (Canada)** [App Store](https://apps.apple.com/ca/app/id1459654107?see-all=reviews)

---

## Theme 6: "AI" upgrades don't deliver, and ChatGPT is already a substitute
**8 of 120 (7%), 3 apps. PRODUCT problem.**

A small theme, but an important one for positioning. Users can see that general AI models now read cards better than the dedicated apps, and some have already switched. Others say the "AI" relaunches made the product worse.

> "I just started using ChatGPT and it will create contact files and is way more accurate. I think CamCard needs to go back to the drawing board."
> **Misc Go, 3★, 2026-02-12, CamCard (US)** [App Store](https://apps.apple.com/us/app/id349447615?see-all=reviews)

> "Amazing App has not improved since I installed it years ago given the advancements in the field and availability of AI enhancements"
> **Lwoodiam, 3★, 2025-12-11, ScanBizCards (US)** [App Store](https://apps.apple.com/us/app/id335047649?see-all=reviews)

> "They updated it with AI and it lost every single one of its previous benefits. We don't need AI for a card reader. All I need is functionality"
> **Rika Ashida, 1★, 2026-09-14, CamCard (US)** [App Store](https://apps.apple.com/us/app/id349447615?see-all=reviews)

**What it means for the concept:** this supports section 4 of the opportunity scan. Reading cards accurately is now cheap and widely available, so **accuracy alone won't differentiate the product.** Also, "AI" in the marketing is a liability once users have been burned by it. Sell the outcome (a clean, organized supplier directory), not the AI.

---

## Theme 7: No notes, custom fields, search, or batch processing
**6 of 120 (5%), 3 apps. PRODUCT problem.**

A small but on-target theme. Users want somewhere to write context, fields that match their business, and a way to find a card later.

> "1. You can't adjust contrast of cards 2. It combined 5 cards into 2 (software) 3. No where to type notes"
> **D.T.123456789, 2★, 2025-11-17, Card Scanner – Business Card (US)** [App Store](https://apps.apple.com/us/app/id1617959390?see-all=reviews)

> "Seems like something so simple to add a search."
> **Guy hundredths, 1★, 2026-02-14, Card Scanner – Business Card (US)** [App Store](https://apps.apple.com/us/app/id1617959390?see-all=reviews)

> "Should be able to fix contact info. Like have a spot for cell number and so on."
> **Robbie127, 2★, 2026-04-13, Card Scanner – Business Card (Canada)** [App Store](https://apps.apple.com/ca/app/id1617959390?see-all=reviews)

### ⚠️ A gap that matters: almost no in-window complaints about foreign scripts
In 120 coded negative reviews from these six storefronts, **none of the in-window complaints is specifically about Chinese, Japanese, Arabic, or other non-Latin scripts.** One Chinese-language review (CamCard US, 2026-07-10) is about billing, not recognition. Foreign-script complaints do exist, but they are **older** Capterra reviews (2019–2021, cited in opportunity-scan.md). Likely explanations:
- The sample is English-speaking storefronts.
- Cross-border buyers are a small share of all scanner users.
- These users don't write app reviews.

**This is the claim in the pitch that most needs primary validation.** Interview Canton Fair and Yiwu buyers directly. Don't count on public reviews to confirm it.

---

## What companies pay humans to do this work

**How I defined the task:** the prompt left the task as a placeholder, "[the task]". I interpreted it as **the work this product would replace or speed up:**
1. Turning a stack of trade-show cards into clean records.
2. Keeping a supplier/vendor directory up to date.
3. Running the relationship with overseas factories met at fairs, often in another language.

**Job sources:** Indeed US, UK, and India, searched in the built-in browser. Listings were **active as of 2026-09-25.** Indeed doesn't show exact post dates on search pages. Upwork showed a bot-check page, which I did not try to get past, and Fiverr returned HTTP 403.

### A. Senior staff sent to the fairs (the people who collect the cards)

| Role / employer | Pay | Card or supplier work in the posting | Link |
|---|---|---|---|
| Procurement Manager – Component Sourcing, **Chefman** (Mahwah, NJ) | **$180,000–$200,000/yr** | "Represent Chefman at trade shows such as the Canton Fair and Hong Kong Electronics Fair to scout new suppliers"; 25% foreign travel; "maintaining an approved vendor list" | [Indeed](https://www.indeed.com/viewjob?jk=b999c69b58d1c305) |
| Strategic Sourcing Project Staff, **Lockheed Martin** (Grand Prairie, TX) | $104,900–$194,700/yr | "attend trade shows to uncover adjacent industry opportunities. Cultivate supplier relationships" | [Indeed](https://www.indeed.com/viewjob?jk=390690ba18560bfe) |
| National Account Sales Manager, **Evergreen Enterprises** (remote, VA) | $100,000–$300,000/yr | "Experience working with overseas factories, global sourcing partners" | [Indeed](https://www.indeed.com/viewjob?jk=b47194fdf040cf39) |
| Director of Merchandising, **2nd Swing Golf** (MN) | $110,000–$160,000/yr | "travel for trade shows and vendor visits"; negotiating supplier agreements | [Indeed](https://www.indeed.com/viewjob?jk=526d58db8b3a2c25) |
| Raw Materials Specialist, **VCS Group** (New York) | $87,000–$109,000/yr | "Attend industry trade shows and supplier presentations" | [Indeed](https://www.indeed.com/viewjob?jk=2281cdd4499726ef) |
| Supplier Partnerships Manager – US, **Opply** (Chicago) | $80,000/yr | "attend industry events, trade shows and supplier meetings to build a strong personal network" | [Indeed](https://www.indeed.com/viewjob?jk=2f31f977780bc64e) |
| Sr. Sourcing Associate, **Haddad Brands** (New York) | $70,000–$100,000/yr | Degree in international trade; supports sourcing manager | [Indeed](https://www.indeed.com/viewjob?jk=df5a91e372b3715c) |
| Strategic Sourcing Specialist, **iBUILT** (PA) | not listed | "Maintain and develop supplier relationships (trade shows, supplier meetings, conferences, etc.)"; sourcing building products globally | [Indeed](https://www.indeed.com/viewjob?jk=ae53140b5317cb37) |
| Purchase Manager, **TIF Labs** (Bengaluru, India) | not listed | "experience working with Chinese suppliers/trading companies (via Alibaba, 1688, trade fairs like Canton Fair…)" | [Indeed India](https://in.indeed.com/viewjob?jk=1e90993063b1957f) |
| Buyer (Consumer Gadgets), **Ryman** (Crewe, UK) | not listed | "Work directly with overseas factories, negotiate COGs, oversee QA/compliance" | [Indeed UK](https://uk.indeed.com/viewjob?jk=f2b8be1239248d83) |

### B. Coordinators and assistants who keep the supplier records and channels running

| Role / employer | Pay | Supplier-record work | Link |
|---|---|---|---|
| **EA / Operations Coordinator (Mandarin-speaking), Flying Fox Game** (Woking, UK) | **£32,000–£35,000/yr** | "main point of contact with our Mandarin speaking suppliers… manage our WeChat groups with prospective partners… coordinating logistics around supplier visits and the Canton Fair trip". This is a small company hiring a person to do exactly what the concept automates. | [Indeed UK](https://uk.indeed.com/viewjob?jk=48b4c71db7015c02) |
| Strategic Sourcing Coordinator, **JT Cullen** (Fulton, IL) | $65,000–$85,000/yr | "Improve sourcing workflows, supplier communication, purchasing data… maintaining clear tracking of sourcing activities" | [Indeed](https://www.indeed.com/viewjob?jk=700db06420e48446) |
| Sourcing Specialist, **Xometry** (Denver) | $68,000–$75,000/yr | supplier management in manufacturing | [Indeed](https://www.indeed.com/viewjob?jk=7ef3db28c2f3e5dd) |
| Sourcing Specialist, **GeoStabilization Intl.** (CO) | $61,000–$82,500/yr | "vendor master data" | [Indeed](https://www.indeed.com/viewjob?jk=2412d17b94ac175a) |
| Marketing & Sales Rep, **Cuisine Solutions** (Sterling, VA) | $50,000–$52,000/yr | "Maintain and expand the Hubspot CRM, and support customer lead generation through culinary trade shows" | [Indeed](https://www.indeed.com/viewjob?jk=c8b0d002ff87f197) |
| Sourcing Coordinator (Junior), **Wish Farms** (Salinas, CA) | $24–$28/hr | administrative support to sourcing team | [Indeed](https://www.indeed.com/viewjob?jk=2066b9dbdcbf597c) |
| Senior Account Coordinator, **Advoc8** (remote) | not listed | "maintain accurate vendor database records" | [Indeed](https://www.indeed.com/viewjob?jk=285fe64e9fe3bcbe) |
| Purchase Executive, **Millions Kart** (Mohali, India) | not listed | "Experience using WeChat, or similar tools for vendor communication" | [Indeed India](https://in.indeed.com/viewjob?jk=0c0fb4bc105c1bd7) |
| Amazon Product Research & Supplier Sourcing Specialist, **Jella Group** (remote, India) | not listed | "Previous experience sourcing from China" | [Indeed India](https://in.indeed.com/viewjob?jk=ef022d2b738b5986) |

### C. Paying per card for human transcription

This was the most striking finding: a leading scanner app **sells human typing as a paid add-on**, because its own OCR isn't trusted.

| Offer | Price | Source |
|---|---|---|
| ScanBizCards **Human Transcription** credits | **25¢/card** (100 credits) → **20¢/card** (500 credits); the $100/user/yr plan includes 100 human transcriptions per user | [ScanBizCards pricing](https://www.scanbizcards.com/pricing/) |
| ScanBizCards "Manual Transcription" credits | 17¢ → 6.7¢/card; unlimited at $250/yr | same |
| Outsourced card data entry (isahit, Flatworld, Offshore Business Processing) | Quote only. isahit advertises multilingual handling with a mostly-female impact-sourcing workforce | [isahit](https://www.isahit.com/use-cases/business-cards-entry); [Flatworld](https://www.flatworldsolutions.com/data-management/business-card-data-entry-services.php) |
| Fiverr card-transcription gigs | "for $5" (starting price) | [Fiverr listing](https://www.fiverr.com/jayanthi92/transcribe-the-data-from-business-cards) **[UNVERIFIED: 403 on fetch; price is from the search result title]** |

### D. Paying intermediaries (what happens when the direct contact is lost)

| Intermediary | Cost | Source |
|---|---|---|
| China sourcing agent | 3–10% commission (large orders 3–5%; small orders 10%+) | [Terrace International](https://terraceltd.com/en/blog/china-sourcing-agents-fees) |
| Trading company instead of factory-direct | 5–30% higher unit price | [Advanta Sourcing](https://www.advantasourcing.com/blog/factory-vs-trading-company-china) |

### E. Wage benchmarks

| Occupation | Pay | Source |
|---|---|---|
| Buyers & purchasing agents (US, May 2025) | 491,430 employed; **median $37.36/hr** | [BLS OEWS Table 1](https://www.bls.gov/news.release/ocwage.t01.htm) |
| Purchasing managers (US, May 2025) | 84,320 employed; median $71.19/hr | same |
| Interpreters & translators (US, May 2025) | median $28.93/hr | same |
| Data entry keyers (US, May 2023) | median $18.17/hr | [BLS OEWS 43-9021](https://www.bls.gov/oes/2023/may/oes439021.htm) **[UNVERIFIED: from a search result; the page didn't load]** |
| Sourcing specialist (China, 2026) | ~¥205,843/yr average | [SalaryExpert](https://www.salaryexpert.com/salary/job/sourcing-specialist/china) **[UNVERIFIED: search summary; model-based estimate]** |

### What this adds up to (my calculation, not sourced)

For one buyer returning from one fair with **300 cards:**

- **Typing them in** at an assumed **2 minutes/card** = 10 hours.
  - At a data-entry wage ($18.17/hr): **~$180**.
  - At the buyer's own wage ($37.36/hr): **~$375**.
  - One vendor-cited figure puts manual entry at 5–8 minutes/card ([HubSpot blog](https://blog.hubspot.com/sales/business-card-scanner-apps), unverified), which would triple these numbers.
- **Human transcription** at 20–25¢/card = **$60–75**. That covers only the contact fields; the supplier details still have to be entered by hand.
- **Losing one factory contact** and buying through a trading company instead: on a **$50,000** order at a 5–30% markup, **$2,500–$15,000.**

**So the budget is in the intelligence layer, not the typing.** Companies pay $65K–$200K salaries for people whose job is to find, qualify, and keep factory relationships, much of it at fairs. The Flying Fox listing shows a small company budgeting **£32–35K a year** mainly to run WeChat supplier channels and a Canton Fair trip. That is the closest match in these listings to the buyer this product is for.

---

## Flags: could not verify

- **Reddit and G2:** fully blocked. There are **no Reddit or G2 quotes.** Apple's review feed is the backbone of this file.
- **Capterra:** no scanner-category reviews in the window with complaint content.
- **App Store links** go to the app's review listing, not the individual review; Apple has no per-review links. Reviewer names and dates are included so each quote can be found. The feed's copy is authoritative even if a review has since been edited or deleted.
- **Theme coding is my own judgment.** One review can count in several themes. The counts show how often a theme appears; they are not a statistical sample of all users.
- **No foreign-script complaints in the window.** See the gap section above. This is a validation risk for the pitch, not proof the problem doesn't exist.
- **Job postings:** active on 2026-09-25, but the exact post date and whether each is still open weren't shown. Four India and UK postings had no pay listed. I couldn't access Upwork (bot-check page) or Fiverr (403).
- **Per-card time (2 min) and the $50K order size** in the cost math are illustrative assumptions of mine.
