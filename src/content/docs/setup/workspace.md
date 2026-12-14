---
title: Workspace settings
description: Language, timezone, currency, notifications, message templates — the things you set once.
sidebar:
  order: 8
---

**Settings** is one page with tabs, and every tab on it belongs to the **workspace** everyone
shares. Your own account is deliberately not one of them — it lives behind the account menu at the
foot of the sidebar, because that is where somebody looks for their own password. See
[Your account and security](/setup/account/).

| Tab | Scope |
| --- | --- |
| **Workspace** | Shared — name, language, timezone, currency |
| **Channels** | Shared — [channel connections](/channels/), plus an **Apps** tab (below) |
| **Message Templates** | Shared — saved guest replies |
| **Team** | Shared — [people and roles](/setup/team/) |
| **Billing** | Shared — [plan and invoices](/setup/billing/) |

Your [direct booking site](/setup/booking-site/) is not a Settings tab: it has its own **Booking
Site** item in the sidebar, because its leads and booking requests are worked every week.

### Connected apps

**Settings → Channels → Apps** lists the apps you have allowed to use your Santara AI account —
[Santi](/help/santi-app/), for example — with what each one can do and a **Disconnect** button.
The account menu's **Connected apps** item opens the same tab. This list is personal: only you see
it, and your teammates manage their own apps.

![Settings → Workspace: Workspace Details with the name and avatar, the Preference Summary, Workspace Shortcuts, and Operations Preferences below.](/screens/workspace-settings.en.png)

## Language

Santara AI's interface is available in **English, Bahasa Indonesia and Tiếng Việt**.

- **Your** language setting changes the interface for you.
- **The workspace's** language decides what language the [daily brief](/daily/) is written in, and
  the default language for anything the workspace generates for a group.

These are separate on purpose: a Vietnamese-speaking manager can work in Vietnamese inside a
workspace whose brief goes out in Indonesian to the cleaning team.

## Timezone

The workspace timezone decides what "today" means — for arrivals, for cleaning, for the brief, and
for every date on every report. Set it to where the properties are, not where you are.

## Currency

The workspace currency is what figures are displayed in. Your [booking site](/setup/booking-site/)
has its own currency setting for what guests see.

## Operations preferences

The workspace tab carries the settings that change how the product behaves for everyone in it:

| Setting | What it does |
| --- | --- |
| **Daily brief time** | When the [brief](/daily/) is generated each day |
| **Daily brief language** | What language it is written in — separate from the interface language |
| **Workspace timezone** | What "today" means, everywhere |
| **Display currency** | The currency figures are shown in |
| **Default message tone** | The register the drafted guest replies start from |
| **Minimum upsell value** | Opportunities below this are not surfaced, so the pipeline stays worth reading |
| **Open Daily Brief first** | Start the app on the brief rather than the dashboard |
| **Same-day arrival alerts** | Email the team when a booking lands for a stay checking in today — on by default |
| **Morning summary on WhatsApp** | At brief time, hosts and co-hosts with a phone number on their account get today's counts on WhatsApp |
| **Cleaning jobs on WhatsApp** | Each cleaner with a phone number gets today's jobs on WhatsApp; tapping **Started** or **Done** updates the cleaning board |
| **Dashboard density** | **Comfortable** or **Compact** |
| **Notification channel** | **Email** (the default) or **Dashboard only**, which stops the email the team gets when Santi opens a ticket from a guest message. **Email + SMS later** is not wired up yet |

### Same-day arrival alerts

A booking made for **today** is the one that can go wrong: the room may not be cleaned in time. When
a booking is created — or cancelled — for a stay checking in today (in the workspace timezone), an
email goes out straight away, whether the booking came from a channel, your booking site or was
entered by hand.

- **Managers and co-hosts** get **Arriving today** (or **Cancelled today**) with the stay, the
  guest's contact details, the money and the cleaning window. If the clean will finish late, it
  says so and asks for a decision.
- **The cleaner for that room** gets **Clean today** (or **Clean stood down**) with the work order.
- The person who entered the booking is not emailed about their own booking.

Changed dates do not send an email; they appear in the [bell](#notifications). Only the workspace
owner or an admin can turn the alerts off.

### Tickets from guest messages

The **Tickets** card has one switch, **Create tickets from guest messages**. On, Santi reads each new
guest message, opens a [ticket](/daily/tickets/) when something needs fixing, adds follow-ups to the
same ticket, and suggests marking it done when the guest says it is solved. Nothing is closed without
your team. Off, tickets are only suggested from simple keywords on the Tickets page.

### Timed messages

When you open a guest's thread at a key moment of the stay, Santi prepares a message for you to
review. **Nothing is ever sent by itself.** **Prepare timed messages** is the master switch; under
it, each moment has its own:

- **Booking confirmation**
- **3 days before arrival**
- **Arrival day**
- **Day 2 check-in**
- **Checkout morning**
- **Review request**

Off, no messages are prepared, and you write replies yourself as usual.

Only an owner or an admin can change these two cards.

There is also the workspace's **name and avatar** — the logo shown in the sidebar and the workspace
switcher, which is what stops two workspaces looking identical at a glance.

## Notifications

The bell in the header. Notifications are addressed by **who can act on them** rather than by name,
which is why a manager added next month immediately receives the ones that were always meant for
their role — nothing has to be re-pointed at them.

There are sixteen kinds:

- **Bookings** — a booking **created**, **changed** or **cancelled**, and **Overbooked**: a room
  sold past its available units on a future night, so one stay has to move.
- **Cleaning** — a clean **assigned** to you, or **finished**.
- **Tickets** — a ticket **opened**, **assigned** to you, **in progress** or **done**. The last two
  go to whoever assigned it.
- **Channels** — a **channel connected**, which names the channel, the property and how many rooms
  were mapped; a channel that **didn't accept an update**, so prices or availability there may be
  out of date; and a **sync warning**, where the update went through but is worth a look.
- **Guest requests** — an extra asked for from the
  [guest guidebook](/setup/guidebook/#when-a-guest-asks-for-an-extra), naming the guest, the extra,
  its price and the room.
- **AI assistants** — an outside assistant such as ChatGPT or Claude that **needs your approval**,
  or that **made a change**. Only the person whose connection it used is told.

Everything else the
product knows lives on a screen rather than in the bell, on purpose — a notification list that
reports things you cannot act on stops being read.

**The new-message chime is set per device**, not here: account menu → **Personal settings** →
**Notifications on this device** → **Message sound**. It is saved in that browser only.

:::note[The first sync is quiet on purpose]
Connecting a channel imports your booking history, sometimes a year of it. Those are not new
bookings and you are not notified about them — only about what happens after you connect.
:::

## Message templates

Saved replies with placeholders that fill themselves in from the stay — guest name, check-in time,
wifi password, door code, the amount due. Shared by the workspace, so an answer your team agreed on
is the answer everyone sends.

Writing them, previewing against a real reservation, and the five defaults you can import:
**[Message templates](/setup/message-templates/)**.

## Switching workspaces

The account menu lists every workspace you belong to. Each has its own properties, team, billing
and booking site; nothing is shared between them.
