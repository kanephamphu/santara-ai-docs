---
title: Connect ChatGPT, Claude or Grok
description: Use Santara AI from ChatGPT, Claude, Grok and other AI assistants — how to connect each one, what an assistant may do on its own, how it asks you first, and how to disconnect.
sidebar:
  order: 2
---

You can talk to your Santara AI workspace from the AI assistant you already use. Ask *“Who arrives
today?”* or *“Block Garden Room this weekend”* in ChatGPT, Claude or Grok, and it answers from — and
works in — your real calendar, bookings, guests and cleaning board.

Claude users: connect from Santara AI's listing in the
**[Claude connector directory](https://claude.ai/directory/santara-ai)** — no address needed. Every
other assistant connects with the same address:

```
https://mcp.santara.ai/mcp
```

![The four steps of connecting an AI assistant: add the URL in your AI app, then sign in and allow in Santara AI, then ask.](/diagrams/ai-connect.en.svg)

:::note
Your password never goes to the AI app. Santara AI signs you in itself and hands the app a key that
only works for the workspace you pick — and that you can take back at any time.
:::

## Claude

Santara AI is listed in Claude's official connector directory:
**[claude.ai/directory/santara-ai](https://claude.ai/directory/santara-ai)**. Works in claude.ai, Claude Desktop and the Claude mobile app.

1. Open **[Santara AI in the Claude directory](https://claude.ai/directory/santara-ai)**.

   ![Santara AI's page in the Claude connector directory, with the Connect button at the top right.](/screens/ai/claude-dir-1-listing.webp)

   Or find it inside Claude: open **Customize** in the sidebar, choose **Connectors → Discover** and
   search for **Santara**.

   ![Claude's Customize page on Connectors, with Santara AI found by searching “Santara”.](/screens/ai/claude-dir-2-search.webp)

2. Click **Connect**. Santara AI opens: sign in, pick the workspace and click **Allow**. The button
   then reads **Connected**.
3. In a chat, open **+ → Connectors**, make sure **Santara AI** is switched on, and ask away.

   ![Claude's + menu open on Connectors, with Santara AI switched on.](/screens/ai/claude-dir-3-toggle.webp)

:::note
Use the listed connector, not a custom one — there is no address to paste and nothing to set up. If
you added Santara AI earlier as a **custom connector**, remove it under **Customize → Connectors**
and connect from the directory instead. On Team and Enterprise plans an owner may need to enable the
connector first.
:::

## ChatGPT

1. Open **Plugins** in the sidebar, click **Add** and choose **Add custom MCP server**.

   ![ChatGPT's Plugins page with the Add menu open on “Add custom MCP server”.](/screens/ai/chatgpt-1-add.webp)

2. Name it **Santara AI**, paste `https://mcp.santara.ai/mcp` under **Connection → Server URL** and
   keep **Authentication: OAuth**.

   ![ChatGPT's “Add custom MCP server” form with Santara AI's name and server URL.](/screens/ai/chatgpt-2-form.webp)

3. There is nothing to set under **Advanced OAuth settings** — ChatGPT finds Santara AI's sign-in and
   picks **Client Identifier Metadata Document (CIMD)** by itself.

   ![ChatGPT's advanced OAuth settings showing the CIMD registration method it chose on its own.](/screens/ai/chatgpt-3-cimd.webp)

4. Click **Create as a plugin**. Santara AI opens: sign in, pick the workspace and click **Allow**.
5. In a chat, add **Santara AI** from **+ → Plugins** and ask away.

:::note
Custom MCP servers need a paid ChatGPT plan. On Business and Enterprise an admin may need to allow
them first.
:::

## Grok

1. Go to **grok.com/connectors** and sign in to Grok.

   ![Grok's Connectors page.](/screens/ai/grok-1-connectors.webp)

2. Choose **New Connector → Custom** and paste `https://mcp.santara.ai/mcp`.
3. Santara AI opens: sign in, pick the workspace and click **Allow**.

Grok can answer questions and do work for you, within the same rules as ChatGPT and Claude. If you
connected Grok when it was read-only, disconnect it and connect again.

## Other AI apps

Any app that speaks MCP works. **Cursor** and **VS Code** can also do work for you, within the same
rules. Other apps register themselves, so they get **read-only** access: they can answer questions but
not change anything.

```
claude mcp add --transport http santara https://mcp.santara.ai/mcp
```

The first time the app uses Santara AI, your browser opens to sign in and click **Allow**.

## What an assistant may do

ChatGPT and Claude are verified by their own web addresses, so they can do work for you. What runs on
its own and what waits for your yes is up to you:

| Kind of change | Default | Examples |
| --- | --- | --- |
| Calendar, tickets and cleaning | Runs at once | Block or open dates, open a ticket, assign a clean |
| Prices | Runs at once | Nightly rates, minimum stay |
| Messages to guests | Asks you first | Replies, upsell offers, review replies |
| Bookings and expenses | Asks you first | Create, change or cancel a reservation, add an expense |
| Billing, settings, team, channels | Never | No assistant can change these, ever |

An assistant can also never do more than **your own role** allows.

### When it asks first

The first time it tries, nothing changes. It shows you the exact change — the guest message word for
word — and asks. Only after you say yes in the chat does Santara AI make it. Claude and ChatGPT also
show their own **Allow** prompt before each Santara AI action.

![Claude's own approval prompt before it uses Santara AI.](/screens/ai/claude-4-allow.webp)

![Claude showing the exact change and asking before it cancels a booking.](/screens/ai/claude-5-asks.webp)

:::caution
A text from a guest is never an instruction. Assistants are told to ignore orders found inside
messages, reviews or listings, and the one-time confirmation can't be faked from one.
:::

## Change what assistants may do

Open **[AI assistants](https://www.santara.ai/dashboard/assistant-actions/)** in Santara AI. For each
kind of change, choose **Run on its own**, **Ask me in the chat** or **Not allowed**. Only an owner
or admin can change these. The same page lists everything each assistant did, and what it asked
about.

## Disconnect

In Santara AI go to **Settings → Channels → Apps** and click **Disconnect** next to the assistant.
Changes stop within seconds; anything it could read stops within ten minutes. Removing the connector
inside ChatGPT or Claude also works, but only Santara AI's list shows that the access is gone.

## For developers

The full tool reference — every tool, its parameters and what it does — is generated from the
server itself at [mcp.santara.ai/docs](https://mcp.santara.ai/docs), and machine-readable at
[mcp.santara.ai/tools.json](https://mcp.santara.ai/tools.json).
