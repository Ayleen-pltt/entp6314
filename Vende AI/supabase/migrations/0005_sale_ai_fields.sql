-- ===========================================================================
-- VendeAI: the AI's reading of each sale, one column per field
-- Run after 0001-0004 in the Supabase SQL Editor. Safe to run again.
--
-- When Gemini reads a sale message it now also returns:
--   urgency      whole number 1-5 (1 = paid, nothing to do; 5 = owed and due now or late)
--   summary      one sentence saying what happened
--   needs_human  true when the seller should look closely before saving
-- The other fields it reads (date, product, quantity, unit price, customer,
-- still owed + due date) already have columns in sales, sale_items and
-- payment_schedule (0001).
--
-- Today the app keeps these three fields on each sale inside seller_data.data
-- (0004). The row-by-row sales table is not filled yet (see 0004), so these
-- columns are ready for that step; nothing writes to them until then.
-- All three may be empty: sales typed before this change, or read by the
-- built-in rules when the AI was down, have no AI reading.
-- ===========================================================================

alter table public.sales add column if not exists ai_urgency smallint;
alter table public.sales add column if not exists ai_summary text;
alter table public.sales add column if not exists ai_needs_human boolean;

alter table public.sales drop constraint if exists sales_ai_urgency_range;
alter table public.sales add constraint sales_ai_urgency_range
  check (ai_urgency is null or ai_urgency between 1 and 5);

alter table public.sales drop constraint if exists sales_ai_summary_length;
alter table public.sales add constraint sales_ai_summary_length
  check (ai_summary is null or char_length(ai_summary) <= 300);

-- "Quién te debe" sorts by urgency first.
create index if not exists sales_urgency_idx
  on public.sales (seller_id, ai_urgency desc)
  where debt_balance > 0;
