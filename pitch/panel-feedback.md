# Feedback received

Two rounds of feedback, copied word for word below. The summary at the top maps them to the Session 10 format (2 strengths, 2 risks, 1 question).

**Check before the pitch:** confirm the summary matches what the Session 10 panel said. If the panel gave a separate list, replace it.

## Summary: 2 strengths, 2 risks, 1 question

**Strengths**
1. **Problem motivation.** "Excellent problem motivation." (MVP demo)
2. **A demo that follows the evidence.** The demo was well practised, and chat and voice sale entry come straight from the discovery evidence. (MVP demo)

**Risks**
1. **Market size.** The conservative-to-base revenue is about $86k–$935k a year, which is small. (Discovery Report)
2. **Moat.** The report doesn't go deep enough on how switching costs, from the seller's sales history, would be built. (Discovery Report)

**Question**
- Could VendeAI become a platform where sellers and their customers pay or agree payment terms inside the app (discounts, rewards, better terms), so that network effects start? An "eBay for the informal economy." (Discovery Report)

**Also raised about the demo**
- Pages show too much at once. Split them up to reduce cognitive load.
- The demo didn't explain the reasoning behind the design choices.

## What the pitch should answer

| Feedback | What to show in the pitch | Status in the app (0.13.9) |
|---|---|---|
| Market size: try other pricing, not a lower price | A progressive fee: the first 100 sales or customers a month free, then a small % of sale value above that. Rerun the revenue model with it. Revisit the 2–12% reach range, which the panel called too conservative. | Not built. Plans are still monthly subscriptions. |
| Moat: switching costs | Benchmark how small-business finance apps keep users through their history. Show what VendeAI keeps per seller: every sale, debt, cost and customer phone, now saved to the seller's account. | Sales sync to the account is built; it goes live once `0004_seller_data.sql` is run in Supabase. |
| Moat: network effects | Show the platform idea (payments and payment terms between seller and customer) as a later step. | Not built. The WhatsApp payment reminder is a first link to the seller's customers. |
| Too much on each page | Show the pages after splitting them. | Not done yet. "All in one place" still stacks every panel. |
| Design reasoning | One slide: each design choice and the evidence behind it (for example: AI proposes, the seller confirms, the app does the math, because 26% of Kyte's bad reviews are wrong stock or profit). | Reasons are in the Discovery Report's "How the strategy follows from the evidence" table. |

## Discovery Report feedback (verbatim)

> Well done. The two weakest elements of the idea are the market size and the moat. In terms of market size, your estimates note that the conservative and base case result in an estimated annual revenue between 80k-950k. Consequently, I'd encourage you to think more about alternate pricing strategies (instead of dropping the price). One option could be a "progressive" transaction fee for sellers. For e.g., you might offer first 100 customers/transactions per month for free, and then start charging some % of the total transaction value for more transactions. In this sense, you might avoid customer's hesitance towards subscriptions, while also maximizing monetization from the most successful resellers (who are also probably overwhelmed with scale, and more likely to pay). That said, I also think you are being overly conservative by bracketing your TAM/SoM calcuation relative to Kyte's early pace.
>
> In terms of moat, I would have liked to see a deeper assessment of how you might further build out the moat in terms of switching costs (i.e., historical transaction data). One thing you should to do is benchmark how other small business finance applications manage this element (not necessarily competitors, but other enterprise apps in this space). Further, consider the possibility for network effects here -- is it possible that you build a "platform" here that users can also make payments or sign payment terms here? You might be able to offer them discounts, rewards, favorable payment terms, etc. This will attract users, which will kickstart indirect network effects. Something like "eBay for the informal economy". Just a thought!

## MVP demo feedback (verbatim)

> Excellent problem motivation and a well-practised demo, and the chat and voice sale entry follows directly from your discovery evidence. Pages show too much content at once, so split them up to reduce cognitive load. You didn't discuss the reasoning behind your design choices, which would have been helpful.
