---
title: Guest registration
description: Collect every guest's ID details through an online check-in link, declare foreign guests to the authorities on time, and have the guest sign a rental agreement.
sidebar:
  order: 8
---

:::note[How to get here]
**Guests** in the sidebar, then the **Guest registration** tab. From a guest's row in
**Current stays**, **Registration** opens their stay directly.
:::

In many countries the law asks you to record who sleeps under your roof, and to report foreign
guests to the police or immigration within hours of arrival. **Guest registration** collects
those details, tells you what is due and when, prints the forms, and keeps a record that you did
it.

## The arrivals board

The page lists arrivals from yesterday to two days ahead, sorted into what to do next:

| Group | What it means | What to do |
| --- | --- | --- |
| **Declare now** | Due within a day, or every detail is in and ready to submit. | **Open and print**, finish anything missing, submit, then mark it declared. |
| **Send the check-in link** | Nobody has the link yet. | **Copy link** and send it in the guest's chat. |
| **Waiting for the guest** | The link was sent and the details are not all in. | Wait, or **Fill in** the details yourself. |
| **Declared** | Done. | Nothing. |

Each stay shows when the guest **Arrives**, when to **Declare by** (or **Overdue since**, in red),
and how many people are ready, such as *2 of 3 people ready*. A stay with a rental agreement also
shows **Agreement sent** or **Agreement signed**.

A stay with only local citizens, where the country does not ask for them to be reported, shows as
**Not needed**.

### The rules for your country

The **Rules** panel beside the board shows the rules for the property's country, with the law they
come from. Santara knows these:

| Country | Foreign guests | Local citizens |
| --- | --- | --- |
| Vietnam | Form NA17 to the ward or commune police within 12 hours of arrival (24 in remote areas). | Residence declaration with the citizen ID (CCCD) number. |
| Indonesia | Report to Immigration in APOA; we suggest within 24 hours. | No immigration report. |
| Thailand | Form TM30 to Immigration within 24 hours of arrival. | Not reported; licensed hotels keep a register. |
| China | Register with the local police (or the 12367 app) within 24 hours. | Private hosts need not register them; licensed hotels do. |
| Japan | Guest register with nationality, passport number and a passport copy. | Name, address and contact details, kept 3 years. |
| South Korea | Guest log with nationality, date of birth and passport number. | Not hosted by foreign-tourist homestays. |
| United Kingdom | Register for everyone 16 or over; guests from outside the UK, Ireland and the Commonwealth also give passport details and their next destination. | Name and nationality, kept at least 12 months. |

The property's country decides which rules apply, so set it correctly in
[Properties](/setup/properties/).

:::caution
This is a summary to help you keep on top of it, not legal advice. Check the current rules with
your local authority.
:::

## One stay's registration

Open a stay from the board. The steps run top to bottom, and a line under the title says what to
do next.

### 1. Send the online check-in link

**Online check-in for the guest** has the link for this stay. **Copy link**, send it in the
guest's chat, then **Mark as sent**.

The guest opens it on their phone, in their own language, and fills in the details for everyone in
the stay. They can add photos of their documents too. What they send fills in the form on your
side, and the page shows *Guest submitted* with the date.

### 2. Check the people staying

**People staying** has one card per person: full name as in the document, sex, date of birth,
nationality, phone, document type and number, and for foreign guests the visa, its end date and
the date and place of entry. Some countries ask for more, such as the home address in Japan.

- **Add person** for anyone the guest left out; **Remove** for someone who is not coming.
- Each card says how many fields are missing.
- *This visa ends before check-out* warns you when a visa runs out during the stay.
- For a returning guest, the details are filled in from their last stay. Check them, then
  **Save**.

**Document photos** are optional: the passport photo page, both sides of an ID card, the visa.
**Take photo** uses the camera; **Upload** picks a file.

### 3. Print the form and declare

When everyone is complete, **Export** gives you the form for the authorities:

- **Vietnam**: **Print NA17 (foreign guests)**, **Print list (Vietnamese citizens)** and
  **Download Excel**. Fill in **Addressed to (ward/commune police)** and **Save**: it is kept for the property, so
  the next stay has it already.
  Forms for the police are always in Vietnamese.
- **Other countries**: an Excel list in the order that country's form asks for, such as the APOA
  list for Indonesia or the TM30 list for Thailand.

Submit it, then come back and **Mark as declared** (or **Mark as reported**, where it goes to
Immigration). Add the **Receipt number** if you got one. **Undo** reverses it if you marked the
wrong stay.

### Document privacy

Document and visa numbers are encrypted, and only people who can see guest contact details see
them. Others see *Numbers are hidden for your role.* The numbers and photos are deleted 30 days
after check-out. The rest of the details stay on the guest's profile, under **Documents &
registration**, so a returning guest does not start from nothing.

Editing a registration needs a role that can edit stays.

## The rental agreement

The **Rental agreement** box on the same page turns the booking into an agreement the guest signs
online.

1. Read the template and pick the **Language**. Until you issue it, it reads *Template — no booking
   details yet*.
2. **Missing** lists what would be left blank: the guest's name, their ID or passport number (from
   the registration), the property address or the total. Fill those in first if you can.
3. **Issue for signing**. A preview shows exactly what the guest will sign, filled in from the
   booking: the parties, dates, price, cancellation and house rules. Confirm to issue.
4. The guest signs from the same online check-in link. The box shows *Waiting for the guest's
   signature*, then *Signed by* their name and the date.

**Print / PDF** gives you a paper copy if the guest signs in person.

Once issued, the text is locked. To change the language or a detail, **Void** it and issue a new
one; the old one stays under **Earlier agreements**.

If the booking changes after you issue it (the dates, room, number of guests or total), the box
says so and offers **Issue a new agreement**, so the guest signs the current details.

The terms follow the property's country where Santara has country terms, and general terms
otherwise. Where the law asks for a local-language text, **Add a** *local* **copy** adds it beside
yours; keep it on unless you are sure.
