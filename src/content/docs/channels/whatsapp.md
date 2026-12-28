---
title: Connect WhatsApp
description: Bring the messages guests send to your WhatsApp Business number into Messages, and answer them there.
sidebar:
  order: 4
---

Connect your WhatsApp Business number and guest messages arrive in **Messages**, beside Airbnb and
Booking.com. You reply right there, and the guest gets it on WhatsApp as usual.

![A WhatsApp chat in Messages: the guest asks about early check-in and the ride from the airport, the reply quotes the guest's message, and the reservation details sit on the right.](/screens/whatsapp-chat.en.png)

:::note[Not the same as chatting with Santi]
This page is about messages **guests** send to you. To ask the Santi assistant something on WhatsApp,
see [Santi on WhatsApp](/help/santi-whatsapp/).
:::

## What you need

- **To be the workspace owner** in Santara AI. Other roles can't connect a number.
- **A Facebook account** to sign in with. WhatsApp belongs to Meta, so connecting goes through Facebook.
- **A phone number**, in one of the two ways below.
- **Pop-ups allowed** in your browser, because Facebook opens in a new window.

## Which number to use

| | A number on the WhatsApp Business app | A number that isn't on WhatsApp |
| --- | --- | --- |
| **Good for** | You already message guests from this number | You want a number just for Santara AI |
| **Keeps working on your phone** | Yes | No |
| **Past messages** | Up to the last 6 months come in | None |
| **What you send from your phone** | Shows in Messages too | Doesn't apply |

Most hosts should pick the first.

:::caution[On the regular WhatsApp app?]
The first way only takes numbers on the **WhatsApp Business** app. If your number is on the regular
WhatsApp app, move it to the WhatsApp Business app first, then come back here.
:::

## Connect

1. Open **Settings → Channels → Add a channel**, choose the **Messaging** filter, and press **Connect**
   on the **WhatsApp** tile.

   ![Settings → Channels → Add a channel, filtered by Messaging: the WhatsApp and LINE tiles, each with Connect.](/screens/whatsapp-channel.en.png)

2. Choose **Use my WhatsApp Business app number** or **Use a number that isn't on WhatsApp yet**.

   ![The Connect WhatsApp dialog with two choices: use my WhatsApp Business app number, marked Recommended, or use a number that isn't on WhatsApp yet.](/screens/whatsapp-connect.en.png)

3. A Facebook window opens. Sign in, choose your number and follow the steps there to the end. Don't
   close the window halfway.
4. Back in Santara AI, your number shows under **Connected**.

There is no code or key to paste into Santara AI, and Santara AI never sees your Facebook password.

### Send a test

From a **different** phone, message the number you just connected. It appears in **Messages** with the
WhatsApp icon. Reply from Santara AI and check that the other phone gets it.

## Which property a message goes to

Santara AI compares the guest's phone number with your bookings:

- **It matches a booking** — the conversation sits under that booking's property, with the reservation
  details beside it.
- **It matches none** — the conversation goes under your first property.

Several properties, and want unknown guests somewhere else? In the connect dialog, open **Advanced
options** and choose under **File unknown guests under** before you connect.

:::tip
Save the guest's phone number on the booking, and their messages land under the right property.
:::

## Replying to guests

Reply as you do in any other conversation in [Messages](/daily/messages/), including **Write reply** to
have the AI draft it. On WhatsApp you can also:

- **Quote** a message when you reply, so the guest knows which one you mean.
- **React** to a guest's message with an emoji.
- **Send a file** — a photo or a PDF, up to 5 MB, one per message.

[Auto-reply](/daily/messages/#auto-reply) doesn't cover WhatsApp yet. You or your team answer guests who
write there.

### The 24-hour limit

WhatsApp only allows free replies **within 24 hours of the guest's last message**. This is WhatsApp's
rule, not Santara AI's. After 24 hours, a message sent from Santara AI won't go through. When the guest
writes again, the 24 hours start over.

If your number is on the WhatsApp Business app, you can still message the guest from your phone.

## Add another number

Under **Connected**, press **Add number** on the WhatsApp card and go through the same steps. A number
can be connected to **one** workspace only.

## Reconnect or disconnect

- **Reconnect** — when access is about to run out, the WhatsApp card shows *Reconnect by* and a date.
  Press **Add number** and sign in again with the **same** number.
- **Disconnect** — press **Disconnect** beside the number. New messages stop arriving in Santara AI.
  Conversations you already have stay in Messages.

## When something goes wrong

| What you see | What to do |
| --- | --- |
| No WhatsApp tile in **Add a channel** | WhatsApp isn't open for your workspace yet. [Contact support](/help/support/) |
| *Connecting WhatsApp isn't available yet* | Same — [contact support](/help/support/) |
| No Facebook window appears | Allow pop-ups for this site, wait a few seconds and press again |
| *Facebook didn't finish the sign-up, so nothing was connected* | The Facebook window was closed early. Start again and go through every step |
| *This WhatsApp number is already connected to another workspace* | Disconnect it in the other workspace first |
| *This WhatsApp account has several numbers* | Connect them one at a time |
| Past messages don't show | They only come with a number on the WhatsApp Business app, and only if you agreed to share your chat history while connecting |
| A reply won't send | Check [the 24-hour limit](#the-24-hour-limit) |
