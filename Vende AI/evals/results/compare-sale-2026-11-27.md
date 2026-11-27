# Model comparison, 2026-11-27

| Case | gemini-3.5-flash: result | gemini-3.5-flash: cost | gemini-3.5-flash-lite: result | gemini-3.5-flash-lite: cost | Notes |
|---|---|---|---|---|---|
| sale-paid-simple | FAIL | n/a | PASS | $0.000465 | gemini-3.5-flash: AI call failed: limit |
| sale-total-divided | FAIL | n/a | PASS | $0.000570 | gemini-3.5-flash: AI call failed: limit |
| sale-credit-friday | FAIL | n/a | PASS | $0.000541 | gemini-3.5-flash: AI call failed: limit |
| sale-due-tomorrow | FAIL | n/a | PASS | $0.000505 | gemini-3.5-flash: AI call failed: limit |
| sale-half-paid | FAIL | n/a | PASS | $0.000500 | gemini-3.5-flash: AI call failed: limit |
| sale-partial-amount | FAIL | n/a | PASS | $0.000580 | gemini-3.5-flash: AI call failed: limit |
| sale-installments | FAIL | n/a | PASS | $0.000553 | gemini-3.5-flash: AI call failed: limit |
| sale-wholesale | FAIL | n/a | PASS | $0.000578 | gemini-3.5-flash: AI call failed: limit |
| sale-unknown-product | FAIL | n/a | PASS | $0.000546 | gemini-3.5-flash: AI call failed: limit |
| sale-return | FAIL | n/a | PASS | $0.000547 | gemini-3.5-flash: AI call failed: limit |
| sale-several-products | FAIL | n/a | PASS | $0.000479 | gemini-3.5-flash: AI call failed: limit |
| sale-portuguese | FAIL | n/a | PASS | $0.000480 | gemini-3.5-flash: AI call failed: limit |
| sale-english | FAIL | n/a | PASS | $0.000459 | gemini-3.5-flash: AI call failed: limit |
| sale-no-price | FAIL | n/a | PASS | $0.000544 | gemini-3.5-flash: AI call failed: limit |
| sale-platform-not-customer | FAIL | n/a | PASS | $0.000471 | gemini-3.5-flash: AI call failed: limit |

**gemini-3.5-flash:** 0 of 15 passed; average cost per case n/a
**gemini-3.5-flash-lite:** 15 of 15 passed; average cost per case $0.000521 ($0.5213 per 1,000)
