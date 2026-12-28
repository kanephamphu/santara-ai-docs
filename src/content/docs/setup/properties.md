---
title: Properties and rooms
description: Buildings, the rooms guests actually book, and the facts that make guest messages and your booking site specific rather than vague.
sidebar:
  order: 1
---

A **property** is a building or address. A **room** is a bookable unit inside it. The room is what
guests book, what channels map to, and what is billed. See
[How Santara AI is put together](/start/concepts/#property-then-room) if that split is new to you.

![Properties: every room grouped under its property, with its price per night, units, channels and status, and the All / Needs you / Live / Not listed filters.](/screens/properties.en.png)

## Creating one by hand

You do not need a channel. **Properties → Add property**, fill in the basics, then add its first
room — the room is what guests actually book, so a property with none cannot sell.

This is the right path if you take only direct bookings, or if you want to set everything up before
connecting a channel.

## Imported properties

A property created from an [imported listing](/channels/airbnb/) arrives filled in from the
channel: title, description, photos, amenities, capacity and rates. Channels do not hold
everything, so check these two after any import:

1. **The nightly price** — a room with no price cannot sell.
2. **How many guests it sleeps** — this drives extra-guest pricing and what Booking.com accepts.

## What lives on the property

The address, the description, house rules, photos of the building, the **cleaning cluster**, and
the connected listings.

## Property settings

**Settings** on a property opens its **Property settings**: the rules your channels apply to the
whole property. Press **Save settings**; the page then shows whether the change reached your
channels — *Synced to channels*, or that sync is pending or failed.

| Card | What it controls |
| --- | --- |
| **Basic information**, **Contacts**, **Location** | Title, default currency, property type, contact details, address and coordinates shared with your channels. Changing the currency does not change existing rooms' rate plans |
| **Price setting** | The minimum and maximum price for the property |
| **Automatic availability update settings** | Whether availability changes on its own when a booking is modified or cancelled. A new booking always reduces availability — that cannot be switched off |
| **Inventory days** | How many days ahead the calendar runs, from 100 to 730 |
| **Minimum stay settings** | Use one kind of minimum stay only: **Arrival**, **Through**, or **Both** |
| **Cut off time** | When same-day sales stop, in the property's timezone. At that time, availability for the day drops to 0 |
| **Max days advance** | Closes dates further ahead than the number of **Opened days** |

:::caution[Two of these are one-way]
- Changing the **minimum stay type** removes every value of the type you stop using. Run a full sync
  afterwards and check the result.
- **Max days advance** does not reopen dates by itself when you change it later.
:::

## What lives on the room

- **Price and rate plans** — see [Smart pricing](/money/pricing/).
- **Capacity** — how many guests, and the extra-guest price.
- **Unit count** — how many identical units this room represents. One apartment is 1. This is a
  hard cap on availability, everywhere.
- **Photos** of that exact room.
- **Amenities** and the room's own description.
- **Channel mappings**.

### The whole place

A property with several rooms can also sell **the whole place**: one room marked **Whole place** in
its settings, which guests book to get the entire property. A booking on it closes every other room
for those nights, and a booking on any other room closes it — so the place is never sold twice. The
calendar marks those nights *Booked on* … *— the whole place can't be let these nights*.

A property has only one whole place. Airbnb decides some of it for you: a listing Airbnb calls an
entire home has to be the whole place, and one it calls a private or shared room cannot be. When you
import an entire-home listing into an existing building, Santara AI sets it as the whole place and
says so.

Booking.com cannot be mapped to a whole place yet. When the Booking.com setup spots one, it asks you
to skip it: mapping it to one room, or creating a room for it, would let the whole place and its rooms
sell on the same night. For help selling it there, contact support.

## Stay information: wifi, door codes, access

These exist at **both** levels. Set them on the property and every room inherits; set them on a
room and that room wins. Leave a room's value empty to inherit.

| Field | Where it is used |
| --- | --- |
| Wifi name and password | Arrival messages, booking site, guest replies, [guest guidebook](/setup/guidebook/) (the password only to a verified guest) |
| Door code / lockbox | Arrival messages; the guest guidebook, only to a guest who has confirmed their booking |
| Access notes | Arrival messages; the guest guidebook, only to a verified guest |
| Check-in and check-out times | Everywhere, including cleaning timing |

:::caution[Door codes are access-controlled]
Door codes and access notes are visible only to roles that need them. A cleaner sees the buildings
they work on; they do not see codes for the rest of your estate. See
[Team and roles](/setup/team/).
:::

## Why filling these in matters

The AI parts of the product are only as specific as the property behind them. A property with no
check-in time, no wifi and no address produces vague guest drafts and weak upsell timing. That is
why each room's page carries a **Ready to sell** checklist, and **Door code & Wi-Fi** is one of its
items.

On the properties screen, **Needs you** filters to the rooms that cannot sell properly yet — no
nightly price, max guests not confirmed, or a channel sync that failed.

## Syncing from the channel

**Import channel data** on a property pulls the latest reservations, calendar, messages and listing
details — confirm with **Import now**. Where the channel holds a value, **it replaces the
property's**; fields the channel does not provide stay as they are. Use it after editing a listing
on the channel; do not use it right after editing something here that the channel also knows.

## Moving, duplicating and deleting

- **Move a room to another property** — only possible while it is not mapped to a channel.
- **Duplicate a room** — copies its basics, occupancy, detail and manual rate plans as
  *"(copy)"*. The copy is linked to no channel until you map it.
- **Delete a room** — its rate plans, availability and photos go. Past reservations and reviews are
  kept but detached.
- **Delete a property** — only the workspace owner can, and it is refused while channel listings
  are still connected. Disconnect them first, so they are cleaned up on the channel side too.
  Deleting it removes **its reservations, calendar and messages** along with its connected listings
  in Santara AI, not just the property. A charge already paid for this month is not refunded.
