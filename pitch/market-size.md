# VendeAI: bottom-up market size

**Formula:** customers we can reach × our price × 12 months.
**Order:** one customer → Peru (our first market) → Latin America.
No percentage of a large market is used. Every customer number is a count published by a public source.

**Updated:** 2026-11-17.

## The ladder

| Step | Customers | × $5.99 × 12 = per year | Source |
|---|---|---|---|
| 1. One customer | 1 | **$71.88** | VendeAI Standard plan |
| 2. Peru, owners in trade | 1,719,339 | **$123,586,087.32** | ILOSTAT, Peru's national employment survey, 2025 |
| 3. Latin America, owners in trade (15 countries) | 19,637,802 | **$1,411,565,207.76** | ILOSTAT, each country's official survey, 2025 |

Peru is 8.8% of the Latin American count (1,719,339 ÷ 19,637,802). That is a share of our own count, not a share we expect to win.

---

## 1. One customer

**Who she is:** a person who owns a small business that sells goods. She buys stock, sells it through WhatsApp, social media or in person, and is often owed money. That matches our interviews (fashion, resellers, beauty, automotive) and what the app does (sales, stock, costs, debts).

**What she pays us:** the Standard plan, our cheapest paid plan (`Vende AI/prd.md`).
- $5.99 a month × 12 months = **$71.88 a year**
- If she picks Medium: $9.99 × 12 = $119.88 a year. Business: $19.99 × 12 = $239.88 a year.
- Recording sales stays free (the Freedom plan, $0).

**What she pays for today** (`pitch/interview-logs.md`, 7 real sellers):
- 3 of 7 pay for sales software: S/25, S/49 and S/89 a month.
- 6 of 7 pay a 3.99% digital-wallet fee on each transaction.
- 4 of 7 pay a 20% marketplace fee on each product.
- 7 of 7 keep their sales in Excel, and 4 of 7 also use a paper notebook.

## 2. Peru, our first market

**Source you can check:** ILOSTAT, the International Labour Organization's database, built from Peru's *Permanent Employment Survey, National* (INEI). Indicator `EMP_TEMP_SEX_STE_ECO_NB_A`, year 2025.
- Query (opens as a CSV): https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_ECO_NB_A&ref_area=PER&sex=SEX_T&classif1=STE_ICSE93_2+STE_ICSE93_3&classif2=ECO_ISIC4_G+ECO_SECTOR_NAG&timefrom=2025&format=.csv

**Who is counted:** employers + own-account workers (people whose main job is running their own business) in wholesale and retail trade.

| Step | Calculation | Result |
|---|---|---|
| 1. Business owners in trade, Peru, 2025 | from ILOSTAT | **1,719,339** |
| 2. × price per month | 1,719,339 × $5.99 | $10,298,840.61 a month |
| 3. × 12 months | $10,298,840.61 × 12 | **$123,586,087.32 a year** |

**Wider Peru** (all business owners outside farming, which adds services): 5,030,718 × $71.88 = **$361,608,009.84 a year**.

**Informality in Peru:** 5,997,707 of Peru's 7,071,872 business owners are informal (84.8%), from the same survey (ILOSTAT `EMP_NIFL_SEX_STE_NB_A`, 2025).

**Cross-check:** ComexPerú counts about 6 million micro and small businesses in Peru at the end of 2024, 86.8% of them informal (`research/opportunity-scan-peru-mype-digitization.md`, citing El Comercio). That is close to the ILOSTAT count of 7,071,872 owners and 84.8% informal.

**The pilot:** 100 sellers in Peru × $71.88 = $7,188 a year if all paid Standard. The pilot's job is to measure how many sign up and pay, not to earn revenue.

## 3. Latin America

Same source, same definition, same year, for every country with current data.

- Browse: https://ilostat.ilo.org/data/ (indicator *Employment by sex, status in employment and economic activity (thousands), annual*).
- Query (CSV): https://rplumber.ilo.org/data/indicator/?id=EMP_TEMP_SEX_STE_ECO_NB_A&ref_area=ARG+BOL+BRA+CHL+COL+CRI+DOM+ECU+SLV+GTM+HND+MEX+PAN+PRY+PER+URY&sex=SEX_T&classif1=STE_ICSE93_2+STE_ICSE93_3&classif2=ECO_ISIC4_G+ECO_SECTOR_NAG&timefrom=2025&format=.csv
- Pulled 2026-11-17. ILOSTAT gives thousands with three decimals, so 1,719.339 thousand = 1,719,339 people.

| Country | National survey (ILOSTAT label) | Owners in trade | × $71.88 a year | Non-farm owners | × $71.88 a year |
|---|---|---|---|---|---|
| **Peru (first market)** | Permanent Employment Survey, National | **1,719,339** | **$123,586,087.32** | 5,030,718 | $361,608,009.84 |
| Brazil | Continuous National Household Sample Survey | 6,299,428 | $452,802,884.64 | 26,529,280 | $1,906,924,646.40 |
| Mexico | National Occupation and Employment Survey | 4,481,093 | $322,100,964.84 | 13,608,666 | $978,190,912.08 |
| Colombia | Integrated Household Survey | 1,877,902 | $134,983,595.76 | 8,426,361 | $605,686,828.68 |
| Argentina | Permanent Household Survey, **Urban** | 1,110,415 | $79,816,630.20 | 3,669,401 | $263,756,543.88 |
| Guatemala | Employment and Income Survey | 725,141 | $52,123,135.08 | 2,238,406 | $160,896,623.28 |
| Ecuador | National Survey on Employment, Unemployment and Underemployment | 696,611 | $50,072,398.68 | 2,140,434 | $153,854,395.92 |
| Chile | National Employment Survey | 589,523 | $42,374,913.24 | 2,021,003 | $145,269,695.64 |
| Bolivia | Continuous Employment Survey | 546,482 | $39,281,126.16 | 1,920,899 | $138,074,220.12 |
| Dominican Republic | Continuous National Labour Force Survey | 486,148 | $34,944,318.24 | 1,769,525 | $127,193,457.00 |
| Honduras | Continuous Multi-Purpose Household Survey | 443,951 | $31,911,197.88 | 961,888 | $69,140,509.44 |
| El Salvador | Multi-purpose Household Survey | 317,302 | $22,807,667.76 | 749,290 | $53,858,965.20 |
| Panama | Labour Market Survey | 136,559 | $9,815,860.92 | 541,731 | $38,939,624.28 |
| Costa Rica | Continuous Employment Survey | 104,287 | $7,496,149.56 | 492,823 | $35,424,117.24 |
| Uruguay | Continuous Household Survey | 103,621 | $7,448,277.48 | 447,949 | $32,198,574.12 |
| Paraguay | Continuous Permanent Household Survey | *no trade split* | — | 868,032 | $62,394,140.16 |
| **Total, 16 countries** | | **19,637,802** | **$1,411,565,207.76** | **71,416,406** | **$5,133,411,263.28** |

**Step by step:**
- Owners in trade: 19,637,802 × $5.99 = $117,630,433.98 a month × 12 = **$1,411,565,207.76 a year**
- Owners outside farming: 71,416,406 × $5.99 = $427,784,271.94 a month × 12 = **$5,133,411,263.28 a year**
- Spanish-speaking countries only (no Brazil, which waits for the Portuguese legal review): 13,338,374 owners in trade × $71.88 = **$958,762,323.12 a year**

## 4. Informal business owners, by country

From the same survey in each country (ILOSTAT, *Informal employment by sex and status in employment*, `EMP_NIFL_SEX_STE_NB_A`, employers + own-account workers, 2025). These are counts of people, not estimates we applied.

| Country | Informal owners | All owners | Informal |
|---|---|---|---|
| **Peru** | **5,997,707** | **7,071,872** | **84.8%** |
| Brazil | 19,779,427 | 30,129,255 | 65.6% |
| Mexico | 13,660,235 | 16,404,041 | 83.3% |
| Colombia | 8,611,895 | 10,422,424 | 82.6% |
| Argentina (urban) | 3,596,088 | 3,685,918 | 97.6% |
| Guatemala | 2,545,262 | 2,747,478 | 92.6% |
| Bolivia | 2,499,129 | 2,594,818 | 96.3% |
| Ecuador | 2,422,257 | 3,129,522 | 77.4% |
| Dominican Republic | 1,869,415 | 2,035,466 | 91.8% |
| Chile | 1,282,322 | 2,193,538 | 58.5% |
| El Salvador | 854,097 | 941,582 | 90.7% |
| Paraguay | 817,739 | 1,107,399 | 73.8% |
| Panama | 656,776 | 670,300 | 98.0% |
| Costa Rica | 450,163 | 595,817 | 75.6% |
| Uruguay | 444,141 | 499,705 | 88.9% |
| Honduras | *no informality data* | 1,242,104 | — |
| **Total, 15 countries** | **65,486,653** | **84,229,135** | **77.7%** |

**What it means:** more than three in four business owners in these 15 countries are informal. A count of registered companies would miss them; survey counts like these include them. The World Bank puts informal work at 55% of Latin American **workers** (https://www.bancomundial.org/es/region/lac/publication/rationalizing-informality). Owners are more informal than workers as a whole.

Each country's statistics office decides who is informal, so the rates are not perfectly comparable.

## 5. Projection: years 3, 5 and 10

The market sizes above are ceilings. The projection below is what we expect to **earn**, built from the bottom up, one month at a time:

> **paying sellers this month = paying sellers last month × (1 − 8% churn) + new free sign-ups this month × conversion**
> **revenue this month = paying sellers × $5.99**

Example, base case, month 1: 1,000 sign-ups × 4% = 40 paying sellers × $5.99 = $239.60.
Rule of thumb, base case: after a year or two, paying sellers ≈ sign-ups per month × 4% ÷ 8% = **half the monthly sign-ups**.

**The market grows in the same order as the ladder:**

| Years | Markets live | Owners in trade (ceiling) | Ceiling per year |
|---|---|---|---|
| 1–3 | Peru | 1,719,339 | $123,586,087.32 |
| 4–5 | + the other Spanish-speaking countries | 13,338,374 | $958,762,323.12 |
| 6–10 | + Brazil (Portuguese, Pix) | 19,637,802 | $1,411,565,207.76 |

**Free sign-ups per month (base case):**

| Year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Sign-ups a month | 1,000 | 3,000 | 6,000 | 15,000 | 25,000 | 40,000 | 50,000 | 60,000 | 70,000 | 80,000 |

The conservative case uses half these sign-ups, and the optimistic case uses twice as many.

**Results:**

| | Conservative | **Base** | Optimistic |
|---|---|---|---|
| Sign-ups a month vs base | × 0.5 | × 1 | × 2 |
| Free-to-paid conversion | 2% | **4%** | 8% |
| **Year 3 (Peru)**: paying sellers at year end | 572 | **2,288** | 9,154 |
| Year 3 revenue | $32,836 | **$131,344** | $525,374 |
| **Year 5 (Spanish-speaking LatAm)**: paying sellers | 2,489 | **9,957** | 39,829 |
| Year 5 revenue | $149,312 | **$597,246** | $2,388,985 |
| **Year 10 (Latin America)**: paying sellers | 9,270 | **37,078** | 148,314 |
| Year 10 revenue | $632,269 | **$2,529,075** | $10,116,301 |

**Check against the market** (every person who ever signed up, including those who left, as a share of business owners in trade in the live markets):

| | Conservative | Base | Optimistic |
|---|---|---|---|
| Year 3, Peru | 60,000 (3.5%) | 120,000 (7.0%) | 240,000 (14.0%) |
| Year 5, Spanish-speaking | 300,000 (2.2%) | 600,000 (4.5%) | 1,200,000 (9.0%) |
| Year 10, Latin America | 2,100,000 (10.7%) | 4,200,000 (21.4%) | 8,400,000 (42.8%) |

These percentages are outputs we check, not inputs. The optimistic case needs 42.8% of the region's owners in trade to try VendeAI at least once by year 10, which is a stretch.

**Comparables:**
- **Kyte:** about 22,000 paying subscribers within about 3 years (Baguete, 2021). That is above our optimistic year 3 (9,154).
- **Treinta:** claims "más de 7 millones de negocios" after about 6 years, with $46M+ raised. That is more than our base case's 4,200,000 sign-ups after 10 years.

**What this changes:** the Discovery Report's base case of 12,981 paying sellers in year 5 did not subtract churn. With 8% monthly churn, the base case is **9,957 paying sellers and $597,246 of revenue in year 5**. Only the optimistic case reaches about $10 million a year, in year 10.

**Projection assumptions, one per line:**
1. Free sign-ups per month follow the table above. **These are our assumptions, with no data behind them yet.** The Peru pilot measures the real number first.
2. Free-to-paid conversion is 2%, 4% or 8%. Median freemium app 2.1%, top apps 8.2% (RevenueCat 2026, in `research/market-sizing-vendeai.md`).
3. Paying sellers leave at 8% a month, the Discovery Report's own figure. It is not measured.
4. Every payer pays $5.99 (Standard). Medium and Business payers would add revenue.
5. Years 1–3 are Peru only. The other Spanish-speaking countries open in year 4, and Brazil in year 6, after the Portuguese legal review (`Vende AI/prd.md`).
6. The number of business owners stays at its 2025 level. No population or business growth is added.
7. Revenue is gross, before payment fees, taxes and AI costs.

## 6. Assumptions, one per line

1. Our customer is a person whose main job is running their own business (employer or own-account worker), as each country's survey classifies them.
2. The core customer works in wholesale or retail trade (ISIC G), which includes selling goods and repairing vehicles.
3. The wider customer is any business owner outside agriculture.
4. Every one of them pays for the Standard plan.
5. Standard costs $5.99 a month.
6. The price is the same in every country, Peru included.
7. Each customer pays for all 12 months of the year.
8. Revenue is gross: before payment fees (about 5%), taxes and AI costs (`research/unit-economics-gemini-vendeai.md`).
9. The 2025 survey estimates are accurate. They are samples scaled up by each statistics office, not a census.
10. Direct sellers are not added on top. Those who sell as their main job are already counted as own-account workers in trade.

## 7. What these numbers are, and are not

- **They are ceilings, not forecasts.** They assume every owner pays for Standard all year. Our forecast is in section 5: in the base case, 9,957 paying sellers and $597,246 of revenue in year 5.
- **The ILO counts run high for businesses.** In Colombia, the ILO counts 10,422,424 business owners, while DANE's micro-business survey counts 5,297,252 micro-businesses (2024, https://www.dane.gov.co/files/operaciones/EMICRON/bol-EMICRON-2024.pdf). DANE counts businesses of up to 9 people and leaves out some activities and 8 departments. In Peru, ComexPerú's ~6 million is closer to the ILO's 7,071,872.
- **Direct sellers are a different, overlapping group.** The WFDSA counts 695,685 in Peru and 12,215,003 in Latin America (2024, https://wfdsa.org/wp-content/uploads/2025/12/WFDSA-Statistical-Database-2021-2024.xlsx). The count includes discount buyers and side-job sellers, so it is never added to the counts above.
- **Plan mix is unknown.** Some owners will stay on the free plan, and some will pay for Medium or Business. The Peru pilot should measure it.

## 8. Gaps

- **Peru records and phone use:** no Peruvian source in our files measures how many owners keep no records or use a phone for the business. Colombia's DANE has it (68.2% keep no records; 70.9% use a phone), but it is a different country. Look in INEI's ENAHO or its informal-sector reports.
- **Venezuela:** ILOSTAT's latest data is from 2017 (trade) and 2020 (all owners). Left out.
- **Cuba and Nicaragua:** no data in ILOSTAT. Left out.
- **Paraguay:** no trade split, so it is in the wider count only.
- **Honduras:** no informality data.
- **Argentina:** the survey covers urban areas only, so the count is low.
- **Haiti and the rest of the Caribbean** outside the Dominican Republic are not included.

## 9. Labor spend: not sized

VendeAI sells software (a monthly subscription), not work done for the seller. So the labor-spend formula (customers × hours replaced × hourly wage × 52) is not needed here.

If we later pitch VendeAI as doing the seller's bookkeeping, we would need:
- **GAP: hours per week a seller spends on records, stock and follow-up.** Our 7 interviews did not ask it (`pitch/interview-logs.md`).
- **GAP: an hourly wage for these owners in Peru,** from INEI.
