---
title: Santara AI partners
description: Share properties with partner marketplaces, and answer the requests they send you from Messages.
sidebar:
  order: 9
---

Some marketplaces work with Santara AI directly, without a channel manager in between. Their tiles on
**Settings → Channels → Add a channel** carry a **Santara AI partner** badge. Once you use one, it
gets a card among your connections, like any other channel.

A partner works in one or both of two ways.

## Direct booking

Pressing the tile opens **Connect** *partner*, with one switch per property. Each switch saves
straight away; **Done** closes it.

- A partner that **books**: switch a property on and the partner can see it and book it at your
  calendar prices. Its bookings close those dates on your other channels, like any channel booking.
  The property shows **Bookable**.
- A partner that **only lists**: switch a property on and the partner sees its listing, base prices
  and free nights. It can't book or change anything on your calendar. The property shows **Shared**.

Switching off stops new bookings or hides the property again; bookings the partner already has stay.
The card counts how many properties are bookable.

## Requests

Some partners send you requests (leads) instead of booking. RUDI, a long-stay marketplace, is the
first. Its requests land in [Messages](/daily/messages/), and the partner is told what happens next.

To connect, open the partner's card and fill in the values the partner gives you — for RUDI, the
**RUDI supplier id**, the **API key** and the **Webhook secret**. The card also shows a webhook
address to copy into the partner's dashboard. Then link each partner listing (its reference) to a
property, and to a room or the **Whole property**, so a request lands on the right calendar.

Each request is a thread titled *partner request · code*, with a stage such as **Waiting for your
answer**, **Client handed to you**, **Viewing set** or **Booked**. Its buttons follow the stage:

- Before the client is handed to you: **Available**, **Other terms**, **Not available** or **Ask a
  question**.
- Once you have the client: **Set viewing**, **Viewing done**, **Create booking**, **Terms agreed**,
  **Deal closed** or **Offer another villa**.
- **Mark lost**, with a reason such as *Client declined*, *Price not agreed* or *Booked elsewhere*.

When you book, the partner is told the dates, price and currency — never anything about the guest.

**Disconnect** stops new requests arriving. Requests you already have stay in Messages.
