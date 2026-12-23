---
title: LINE Official Account
description: Connect your LINE Official Account so guest chats arrive in Messages and you reply from there.
sidebar:
  order: 8
---

Guests who write to your **LINE Official Account** can land in [Messages](/daily/messages/), next to
your Airbnb and Booking.com threads, and you reply from there. This is for guest chats. To talk to
Santi on LINE yourself, see [Santi on LINE](/help/santi-line/).

LINE is a tile on **Settings → Channels → Add a channel**, under the **Messaging** filter. **Connect LINE** opens
**Connect a LINE Official Account**: two values from the LINE Developers Console, about 5 minutes.

## Connect it

1. In **LINE Official Account Manager**, open **Settings → Messaging API** and enable it. Under
   **Response settings**, turn **Auto-response** and **Greeting message** off.
2. In the **LINE Developers Console**, open your account's Messaging API channel. Copy the **Channel
   secret** (Basic settings), then issue a **Channel access token (long-lived)** under Messaging API.
3. Paste both and press **Connect**. Santara AI sets the webhook URL in LINE for you. Then turn
   **Webhooks** on under **Response settings** (LINE only allows it once the URL is set), and in LINE
   Developers → Messaging API turn **Webhook redelivery** on, so a message that fails once is sent
   again.

Both values are stored encrypted. Each step's screen has a link that opens it in LINE.

Under **Advanced options**, **File guests under** picks the property new guests are filed under.
LINE does not share phone numbers, so a new guest stays there until you link them to a booking.

If the account already sends its messages somewhere else — a chatbot, another system — the form says
so. **Move messages to Santara AI** moves them here, and that address stops receiving them. If LINE
cannot reach Santara AI yet, check the Channel secret and connect again.

## Once it is connected

A **LINE** card then appears among your connections. It shows each account, its **Add-friend link**, and where new guests are filed. **Add account**
connects another one.

Replies are LINE push messages, and they count toward your account's monthly message allowance on
LINE.

**Disconnect** stops new messages arriving in Santara AI. Conversations you already have stay in
Messages.
