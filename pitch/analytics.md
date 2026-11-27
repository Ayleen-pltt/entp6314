# Analytics and demo recording

**Status: numbers not filled in.** I can't read them from here: Vercel Analytics and the Supabase user list need your sign-in. Copy each number from the place listed, with the date range.

## Demo backup recording

- **Link:**
- **Length and date recorded:**
- **App version shown:**

## Website and app (Vercel Web Analytics)

Where: Vercel, project `vendeai`, then **Analytics**. Pick the date range, for example the last 30 days.

| Number | Value | Date range |
|---|---|---|
| Visitors, landing page (`/landing/`) | | |
| Visitors, app (`/app/`) | | |
| Page views, total | | |
| Share who went from the landing page to the app | | |
| Top countries | | |
| Phone vs computer | | |

## Accounts (Supabase)

Where: Supabase, project `Vende AI`, then **Authentication**, then **Users**.

| Number | Value | Date |
|---|---|---|
| Accounts created | | |
| Accounts that confirmed their email | | |
| Accounts that signed in more than once | | |

## Payments (Stripe test mode)

Where: Stripe dashboard, test mode, then **Payments**. These are test payments, not revenue.

| Number | Value | Date range |
|---|---|---|
| Checkouts started | | |
| Checkouts paid (test) | | |
| Plan chosen most | | |

## Landing-page probes A / B / C

Where: the short-link counts and the WhatsApp messages (see `Vende AI/probes/README.md`). The results table there is still empty.

| Probe | Visits | Messages | Message rate |
|---|---|---|---|
| A: collect what you're owed | | | |
| B: free sales record | | | |
| C: daily assistant | | | |

## Known gaps

- Uploads ("Your files") won't work until `Vende AI/supabase/migrations/0003_storage.sql` is run in Supabase.
- Sales stay on the phone, and don't sync to the account, until `0004_seller_data.sql` is run.
- Confirmation and welcome emails reach only addresses Supabase and Resend allow in test mode. Real sellers may not get them until a domain is verified.
