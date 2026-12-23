---
title: Plans and billing
description: A 1-month (30-day) free trial, three plans priced per listing — Connect, Connect + Messaging and Full Package — annual billing, and 0% commission on channel bookings and upsells.
sidebar:
  order: 7
---

**Settings → Billing**. The figures on that screen are authoritative for your workspace — this page
explains the shape of them.

![Billing on a workspace with no card yet: the free trial, an optional promo code, Start free trial, and What you pay below.](/screens/billing.en.png)

## The trial

One month free — **30 days** — and **a card is required**. Nothing is charged on the day you
add it, and cancelling before the trial ends costs nothing.

A workspace with no card opens **Settings → Billing** on **Start your 1-month free trial**. Enter
a promotion code under **Have a code? (optional)** if you have one, then press **Start free
trial**: Stripe opens its own secure card form, and nothing is charged today. **What you pay**,
below it, shows what the plan will cost each month.

Before you confirm, the card step sums up the terms: **Today** (nothing is charged), **Free trial
until** a date, **After that** — the plan and its monthly amount — and **Listings in the trial**.

There is **no listing limit** in the trial: connect as many listings as you run, and the first
charge still waits until the trial ends.

### How many days are left

**Personal settings** (the account menu at the foot of the sidebar) opens with a **Your package**
card: the plan you are on and, during the trial, a ring that counts down the days — *Free trial: N of 30
days left*. It turns amber in the last two days. The card is shown only to people who can
see billing, so a cleaner never sees it.

### When the trial ends without a card

Nothing is locked on the day. You keep **full access for 7 more days**, and a banner on every page
says until when — *"Your free trial has ended. You can keep using Santara AI until [date]…"* — with
**Choose a package**.

If no plan is chosen by then, the workspace turns **read-only**. There is no wall in front of the
product: you can still open every screen and read everything, and the banner stays at the top. You
just cannot change anything until you choose a package. Nothing is deleted. See
[If a payment fails](#if-a-payment-fails) for what keeps running while it is read-only.

### One free trial per owner

The free trial is given once. If you already owned a workspace that had a subscription and you
create another, the new one starts **without free days**: the Billing screen says **Resume your
subscription**, and the card is charged the day you add it. The same applies when you come back
after cancelling.

## What you are billed for

**A listing — one sellable room.** Not a property, and not a channel connection.

A four-bedroom villa let by the room is **four listings**. The same villa let whole is **one**.
This is counted the same way no matter how the rooms got there: created by hand, imported from
Airbnb, or linked from Booking.com.

Only **active** listings are billed. The Billing screen shows the count it is charging against your
total.

## The three plans

Every plan is **one flat price per listing, per month** — no base fee and no bands. One listing or
fifty, each costs the same. You choose the plan; it never changes on its own as you grow.

| | **Connect** | **Connect + Messaging** | **Full Package** |
| --- | --- | --- | --- |
| **Price** | $5 per listing a month | $10 per listing a month | $19 per listing a month |
| **Channel sync and the calendar** | Yes | Yes | Yes |
| **Messages and the Daily Brief** | Read-only | Reply to guests yourself, with templates and review replies | Everything, plus AI replies and auto replies |
| **Dynamic pricing and upsells** | — | — | Yes |
| **The direct booking website** | — | — | Yes |
| **Reports and owner statements** | — | — | Yes |
| **Ask Santi and tickets** | — | — | Yes |
| **Cleaning and maintenance** | — | — | Yes |
| **Acting on the Daily Brief, and MCP access** | — | — | Yes |

The [pricing page](https://www.santara.ai/pricing/) and **Settings → Billing** show the current
figures.

### Plans we no longer sell

Workspaces that subscribed before 30 November 2026 may be on **Host**, **Operator**,
**Portfolio** or **Enterprise**, or on a country's own price, such as Vietnam's. You keep that plan,
its price and its features for as long as you stay on it. The Billing screen marks it
**Legacy plan** and shows what you would pay on current pricing — see
[Grandfathered and agreed pricing](#grandfathered-and-agreed-pricing).

## Changing plan

Change it from **Settings → Billing** with **Move to Connect**, **Move to Connect + Messaging** or
**Move to Full Package**. Only the **workspace owner** can:

- **Moving up** takes effect **immediately**. Your card is charged today for the change, with
  your unused time credited.
- **Moving down** takes effect **at your next renewal**. Nothing is charged and nothing is
  refunded, and you keep your current features until then.

The asymmetry is deliberate: gaining features should not wait, and losing them should not happen
mid-month by accident.

## Annual billing

On **Connect** and **Full Package**, **Switch to annual billing** pays for 12 months upfront at the
price of 10 — the screen shows the yearly amount and what you save.

- Switching charges your card today for the year, with the unused part of this month credited.
  During the free trial nothing is charged now: the first year is billed when the trial ends.
- **Switch to monthly billing** turns your unused annual time into account credit, which pays your
  monthly bills until it runs out. Nothing is refunded to your card.

The switch is not available while a discount is running or a cancellation is pending.

## Commission

Santara AI takes **no commission on channel bookings** (Airbnb, Booking.com and the rest) **or on
upsells**. Everything is the subscription described above.

The one exception is your [direct booking site](/setup/booking-site/), and only if you switch it
on: the **Guest booking fee** adds 3% to a direct booking, **paid by the guest** on top of the stay
and shown to them as its own line. Your payout is unchanged. It is **off by default**, and it
applies only to bookings paid online at checkout — never to a booking request. See
[Connect Stripe](/setup/booking-site/#5-connect-stripe).

## Adding a listing mid-month

Going past the listing count your plan covers is a deliberate, priced action rather than a silent
change to your invoice.

1. Adding the room shows **how many listings you are using of how many you have paid for**.
2. It quotes **what it costs today** — the pro-rated amount for the rest of this billing period.
3. Your usual monthly amount resumes at the next renewal.
4. You confirm, and the card is charged then and there.

If the card is declined, **nothing is charged and no listing is added**. If you have no card saved
yet, you are sent to add one first. If you have already paid for more listings this period than you use, the
screen says so — **Already paid for this period** — and you can add them at no extra charge until
renewal.

A **promotion code** can be applied at checkout. Codes do not stack with a discount already on your
plan.

## What deleting a property does to the bill

It stops being billed going forward. **A charge already paid for the current month is not
refunded** — that is stated on the delete confirmation.

## Managing payment

**Manage payment method** opens Stripe's own portal, where you update the card and download
invoices. The card form is Stripe's throughout; Santara AI never sees the number. Stripe's invoices
are the document your accountant wants.

You do not need the portal just to fetch an invoice. The **Invoices** list on the Billing screen
shows each one with its status — Paid, Unpaid, Void or Uncollectible — and **View** or
**Download PDF**. **Load more** reaches older ones.

## If a payment fails

You get a banner and a notification. Stripe retries on its own schedule, and you have a **grace
period of three business days** to fix the card.

If it is not fixed, the workspace becomes **read-only** rather than disappearing: everything is
still there, the banner stays on every page, and you cannot make changes until billing is sorted.
Fix the card and everything resumes.

**After 30 days read-only, the background work pauses too** — the daily brief, the nightly pricing
run, and new bookings and messages coming in from your channels. Your channel connections are not
disconnected and your listings keep selling on the channels themselves. Pay, and it resumes,
catching up on what arrived while it was paused. See
[Data and privacy](/setup/data-and-privacy/#if-billing-lapses).

## Grandfathered and agreed pricing

- **Signed up under an earlier price list?** You keep it. A price change never moves you; changing
  plan is something you do deliberately. The Billing screen names your plan, quotes what you would
  pay on current pricing, and offers **Move to current pricing** — which applies from your next
  renewal, with nothing charged that day.
- **On terms agreed directly with us?** The screen says so instead of quoting a standard rate, and
  your invoice is the exact figure.

## Cancelling

Cancel from the Billing screen. Access continues to the end of the paid period, with no further
charge.

Your channel listings are unaffected — cancelling Santara AI does not touch your Airbnb or
Booking.com account. But it does end the syncing that keeps their calendars aligned, so **close or
reconcile your calendars before you go**.

## Refer & earn

**Refer & earn** is in the account menu at the foot of the sidebar. It gives you a personal **link**
and **code** to share with other hosts.

- When a workspace signs up with your link or code and pays, you earn a share of what it pays. **The
  page states the current percentage and what it applies to** — for example their first payment.
  Read it there; it is the figure that counts.
- The workspace you referred also gets a discount when it starts.
- Each commission is **on hold** until the refund period ends, then shows as **owed to you**, then
  **paid out**. The page lists your sign-ups and which of them are paying.
- Commission is paid by **bank transfer, Wise or PayPal**. Enter where to send it under **Where to
  send your commission**.
