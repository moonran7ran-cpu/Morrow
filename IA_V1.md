# Frontend IA v1 — architecture contract

This file defines the information architecture of the UI Lab. Visual work must preserve these responsibilities unless the owner explicitly changes the architecture.

## Primary navigation

### Home
Purpose: daily life landing page.

Contains only things that answer “what is happening now / where do I most likely want to go next?”

- today / time
- companion proactive state or unread movement
- continue Chat
- entry to Memory
- entry to More
- entry to Settings
- lightweight recent life previews
- shared-date / anniversary style life cards

Home is not Chat and not a tool dashboard.

### Memory
Purpose: memory and continuity.

Daily top layer is deliberately small:

- Memory overview: Recent / long-term Memory / Episode (“来时路”) / Recall
- About us: stable user profile + assistant / relationship core
- Experimental recall: preserves Morrow/Ombre recall UI for testing only

No fake memory-domain buttons. Formal Supabase Memory is not connected in this lab yet.

Prompt is not ordinary Memory; it belongs in Settings / Companion when that grouping is added later.

### Chat
Purpose: conversation only.

- Keep Morrow's working chat implementation.
- Keep real Morrow attachments / image / voice / history behavior; do not invent fake substitutes.
- Primary bottom navigation is hidden while chatting to preserve vertical space.
- A dedicated Home button returns to the life landing page.
- The former global Morrow sidebar is demoted to a Chat quick drawer: Home, history, saved, moments, chat settings, More, Settings.

### More
Purpose: grouped secondary life features and temporary homes for features whose final top-level ownership is not decided.

Current groups:

- Records & life: Journal/Kept, Notes, Tide, Room/Footprint
- Voice & keepsakes: Voice, Keepsake, Together, Alarm
- Records & tools: Tool, Abstract

More may grow, but it must stay grouped. It must not become a flat icon dump or a second Home.

### Settings
Purpose: how the application runs.

The existing Morrow Settings functionality is intentionally preserved in IA v1. Do not remove or simplify provider/model, assistant models, TTS, preferences, MCP, toggles, usage, HTTP logs, data/account/backup merely because some items are not used today.

Future additions can be added only when needed. Developer-only items may later be regrouped under Developer, but IA v1 does not delete them.

## Secondary navigation rules

- Journal/Kept → Back returns to More.
- Tide → Back returns to More.
- Notes → Close returns to More.
- Room / Voice / Alarm / Keepsake / Tool / Abstract / Together → their page menu returns to More.
- Memory → back/menu returns Home.
- Settings → back returns Home.
- Chat → small Home button returns Home; hamburger opens Chat quick drawer only.

## Hard rules for visual redesign

1. Do not change this navigation hierarchy while doing visual polish.
2. Do not create fake backend functions, model lists, phone calls, attachment flows, memory domains, or data.
3. Do not replace working Morrow functionality with mock-only interactions.
4. Do not delete existing Morrow Settings functions.
5. Do not turn More into an ungrouped grid of unrelated buttons.
6. Memory should have one visible top-level switch only: Memory / About us / Experimental recall.
7. Mobile iPhone/iPad is the primary layout target.
8. Chat must retain as much vertical space as possible.
9. Visual components may change freely; page responsibility and navigation destinations may not.
