# Frontend IA v1.2 — architecture contract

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
Purpose: the human-facing home for things we remember, keep, revisit, and write to each other. The UI may gather different backend stores here without merging their data models.

Top-level Memory rooms:

- 记忆: Recent / long-term Memory / Recall
- 来时路: complete episodes, firsts, trips, relationship milestones, important turns
- 日记: reuses Morrow's working Diary / Kept experience; backend remains Journal, not long-term Memory
- 信箱: reuses Morrow Notes for letters and little notes between us
- 相册: reserved for our formal Album; do not silently replace it with Morrow Keepsake
- 关于我们: stable user profile + assistant identity / relationship core

Formal Supabase Memory is not connected in this UI Lab yet. Missing stores must show an honest placeholder rather than fake records.

Ombre / Morrow recall remains available as an experimental Recall surface from the 记忆 room; it is not the formal Memory authority.

Prompt is not ordinary Memory; it belongs in Settings / Companion when that grouping is added later.

### Chat
Purpose: conversation only.

- Keep Morrow's working chat implementation.
- Keep real Morrow attachments / image / voice / history behavior; do not invent fake substitutes.
- Primary bottom navigation is hidden while chatting to preserve vertical space.
- A dedicated Home button returns to the life landing page.
- The legacy full-page Morrow global navigation is retired from user interaction.
- Chat's native three-dot menu owns chat actions: New chat / History / Moments / 书签 / Chat settings.
- 书签 reuses the existing Favorites implementation and means bookmarks for individual chat messages, not Memory or Keepsake.

### More
Purpose: grouped secondary life tools and temporary homes for features whose final ownership is not decided.

Current groups include:

- Life tools: Tide, Room / Footprint
- Voice & keepsakes: Voice, Keepsake, Together, Alarm
- Records & tools: Tool, Abstract

Journal and Notes do not belong in More anymore; they live under Memory as 日记 and 信箱.

More may grow, but it must stay grouped. It must not become a flat icon dump or a second Home.

### Settings
Purpose: how the application runs.

The existing Morrow Settings functionality is intentionally preserved. Do not remove or simplify provider/model, assistant models, TTS, preferences, MCP, toggles, usage, HTTP logs, data/account/backup merely because some items are not used today.

Future additions can be added only when needed. Developer-only items may later be regrouped under Developer, but IA v1.2 does not delete them.

## Secondary navigation rules

- 日记 / Diary → Back returns to Memory.
- 信箱 / Notes → Back returns to Memory.
- Tide → Back returns to More.
- Room / Voice / Alarm / Keepsake / Tool / Abstract / Together → their page menu returns to More.
- Memory → back/menu returns Home.
- Settings → back returns Home.
- Chat → Home button returns Home; native three-dot menu handles chat-local actions.
- The old full-page Morrow navigation has no user-facing entry and must not return through edge swipe or desktop auto-layout.

## Hard rules for visual redesign

1. Do not change this navigation hierarchy while doing visual polish.
2. Do not create fake backend functions, model lists, phone calls, attachment flows, memory domains, or data.
3. Do not replace working Morrow functionality with mock-only interactions.
4. Do not delete existing Morrow Settings functions.
5. Do not turn More into an ungrouped grid of unrelated buttons.
6. Memory top-level rooms remain: 记忆 / 来时路 / 日记 / 信箱 / 相册 / 关于我们.
7. Mobile iPhone/iPad is the primary layout target.
8. Chat must retain as much vertical space as possible.
9. Visual components may change freely; page responsibility and navigation destinations may not.
