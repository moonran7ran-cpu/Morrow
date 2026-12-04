# Frontend IA v1.2 — architecture contract

This file defines the information architecture of the UI Lab. Visual work must preserve these responsibilities unless the owner explicitly changes the architecture.

## Primary navigation

### Home
Purpose: daily life landing page.

Contains only things that answer “what is happening now / where do I most likely want to go next?”

- today / time
- continue Chat
- entry to Memory
- entry to More
- entry to Settings
- lightweight recent life previews
- shared-date / anniversary style life cards

Home is not Chat and not a tool dashboard. The old proactive/心潮 scheduler is not part of the future IA. A future autonomous Wake system, if built, is a separate architecture and is not represented as a Home card yet.

### Memory
Purpose: the human-facing home for things we remember, keep, revisit, and write to each other. The UI groups canonical Supabase stores by life meaning rather than exposing database tables.

Memory landing rooms:

- 最近的事 → `recent_state`
- 关于我们 → confirmed `memories` whose `memory_home` is `about_us`, `about_ranran`, `about_ayan`, or `understanding`
- 拾光 → confirmed `memories` whose `memory_home = everyday`
- 来时路 → `life_episodes`, user-facing UI defaults to `status = published`
- 日记 → `journal_entries` with `type = diary`; ordinary authored daily records
- 夜记 → `journal_entries` with `type = night`; occurrence-level intimate scene archives. One scene becomes one readable narrative entry. Preserve `source_ref` to the original chat range so the default view can be lightweight prose while “回到当时 / 查看原场景” can drill back to source evidence. Existing live data already has source refs on 28/29 night entries.
- 信箱 → `journal_entries` with `type = note`, including `unlock_at` for future letters; Morrow Notes may be reused as a visual shell only, not as the authority
- 相册 → `album_items` + the private `album` Storage bucket

Recall is not a room. `memory_recall_index` is a rebuildable derived search/recall index over canonical Memory/Episode sources and should power Memory search. User-facing search must not surface unfinished draft Episodes as if they were formal memories.

`content_revisions` is revision history and belongs behind item history / Developer tools, not the Memory home.

Raw/evidence/candidate/import/sync tables remain backend layers. They may support “查看原话 / evidence” drill-down but must not be exposed as daily navigation.

The private intimacy playbook is a specialized companion feature, not a primary Memory room. Keep it in a dedicated private surface (for example More / 私密手册) if exposed later.

Prompt is configuration, not Memory. It belongs in Settings / Companion when that Settings grouping is added.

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

Current groups:

- 身体 → Tide / 周期。This is the active body-tracking surface; short-lived body context may also flow into Recent, but the tracker itself is not Memory.
- 提醒 → Alarm. This is an action/future layer; important completed events may later become Recent/Episode/other memory content.
- 声音与一起 → Voice / Together
- 留影与足迹 → Keepsake / Footprint. Keepsake remains distinct from formal Album.
- 私密 → structured intimacy playbook (Supabase authority; UI not connected yet)
- 开发与维护 → Tool / Abstract for now; may later move under Settings / Developer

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
6. Memory remains a card-based life hub: 最近的事 / 关于我们 / 拾光 / 来时路 / 日记 / 夜记 / 信箱 / 相册. Recall stays search, not a room.
7. Mobile iPhone/iPad is the primary layout target.
8. Chat must retain as much vertical space as possible.
9. Visual components may change freely; page responsibility and navigation destinations may not.

## Chat topbar compact rule — IA v1.6

Chat topbar should stay visually quiet on mobile: Home on the left, one three-dot menu on the right. Todo and message preview remain real features but do not occupy permanent topbar icons.

The three-dot menu owns: New chat / History / 查找·时光 / Todos / 书签 / Chat settings.

`查找 / 时光` is one logical feature with two views:
- 本次对话: current-conversation message preview/search and quick jump.
- 所有聊天 · 时光: cross-conversation search, calendar/day review, aggregate counts and chat images.

Reuse the existing Preview and Moments implementations. Do not duplicate their data logic just to make the UI look unified.

## Calls archive under More → 声音 — IA v1.7

`声音` contains two different surfaces:

- Voice Letter: short voice-message / voice-letter content.
- 通话: complete phone-call archive with a continuous recording and the original call transcript.

The phone archive should follow the already-validated production A contract instead of inventing a new model:

- one call = one `call_sessions` row for call metadata;
- transcript truth stays in the existing `messages` table, distinguished by `surface = 'call'` + `call_id`; do not create a duplicate call-turn transcript table;
- continuous recording is a filesystem asset, with path/mime/bytes metadata on the call session; do not store the audio as a SQLite/Supabase BLOB;
- Calls list shows date / duration / preview / state;
- Call Detail shows the continuous audio player and every user/assistant turn with timestamps;
- allow “delete recording only” while keeping transcript, and “delete whole call” when explicitly requested.

Production A inspection on 2026-12-04 found 33 call sessions, 17 with retained continuous recordings, and 336 call-surface messages. This is a working source architecture, not a mock.

Reuse classification for B:

- Call archive information model and deletion semantics: **可原样复用**.
- Calls / Call Detail UX concept: **最小改动复用** into Morrow visual language.
- A's Node backend modules (`call-archive-*`, `call-recording-store`): **需要 Adapter / port** because B's backend stack is different; do not copy Node runtime code blindly.
- B IA currently exposes only the correct placeholder entry; no fake call data or fake player until the real adapter exists.

Calls are a source-life archive, not a primary Memory room. Important call content may later produce Recent / Memory / Episode material, but the original recording + transcript stays under More → 声音 → 通话.

## Unified sound archive — IA v1.8

More → 声音 exposes only two user-facing destinations:

- 声音收藏
- 通话

### 声音收藏

This is one human-facing archive for two different canonical source types:

1. Chat 语音条收藏
   - Source model proven in production A: audio remains a normal `message_attachments` row attached to its original chat message.
   - Voice-specific metadata lives in `voice_message_meta` (transcript, subtitle, language, voice/model, favorite state).
   - Favorite items retain the original `message_id` + `conversation_id`, so a future UI can offer “回到当时”.

2. Voice Letter / 声音信
   - Source model already exists in Morrow as voice artifacts with its own playback / transcript / favorite behavior.
   - Keep that source intact.

The UI may render both in one chronological archive and label each item by source type (`语音条` / `声音信`). Do **not** merge their underlying stores or copy one into the other just to unify the page.

Reuse classification:
- Morrow Voice Letter source + player: **可原样复用**.
- Production A chat voice favorite information model: **可原样复用** conceptually.
- Bringing A-style chat voice favorites into B's backend: **需要 Adapter**.
- Unified chronological sound-archive UI: **最小改动复用 / 新增薄 UI 聚合层**.

Current UI Lab behavior: the `声音收藏` entry reuses the existing Morrow Voice view only. It must not show fake chat-voice favorite rows until the real Adapter exists.

### 通话

Keep the IA v1.7 contract: call session + original call messages + filesystem continuous recording, rendered together in Call Detail.

## Sound archive navigation — IA v1.9

Production A was reviewed as the reference for page depth. Its temporary but effective pattern is: one Calls archive page with two tabs (`通话记录` / `语音收藏`), and only a selected call opens a deeper Call Detail page.

B follows the same information architecture to keep More compact:

- More shows one card: `声音档案`.
- The second-level Sound Archive page contains two tabs: `声音收藏` / `通话记录`.
- Tabs are sibling views inside the same page; they do not add another navigation level.
- Only an individual call opens a third-level detail page.
- Individual favorite voice items should normally expand/play in place or return to original chat, rather than creating unnecessary extra page depth.

Current UI Lab: `声音收藏` reuses Morrow's real Voice drawer; `通话记录` is an honest placeholder until the A-style call Adapter is implemented.

## Third-level detail audit — IA v1.10

### Rule

A third-level page is justified only when one stable, identifiable content item needs substantial full-screen reading, listening, editing, or provenance/context. Category switching, filters, dates, tabs, and simple actions do not earn another page.

### Third-level pages that should exist

- Memory → 来时路 → Episode detail: full event narrative, views/significance, source/evidence drill-down.
- Memory → 日记 → Diary entry: full diary text and entry-level actions/comments.
- Memory → 夜记 → Night scene detail: novel-style intimate scene, metadata, and “回到当时 / 查看原场景”.
- Memory → 信箱 → Letter reader: complete letter/note, unlock state, author/date.
- More → 声音档案 → 通话记录 → Call Detail: continuous recording + original transcript + timestamps + recording-only/full-call delete actions.
- More → Together → selected listening/music detail, if Together remains: the existing Morrow music detail is a justified content-detail surface.
- More → Keepsake → Keepsake detail, only while Keepsake remains a retained feature: the existing detail has front/back, comments and source jump.
- Settings → provider / MCP / assistant-prompt detail: already correctly modeled as level 3.

### Do not create a third-level page by default

- Recent: finish/edit inline or via a small sheet.
- 关于我们: section/card expansion; provenance can be a drawer/sheet.
- 拾光: lightweight card/detail expansion; “回到当时” can be an action rather than a full extra page.
- 相册: full-screen image viewer + caption/info sheet, not a normal navigation page unless item metadata later becomes substantially richer.
- Tide: date selection and symptom/intimacy editing stay inside the Tide page; settings/symptoms use sheets.
- Alarm: list + edit/action sheet; no reminder-detail page.
- 声音收藏: play/expand in place, show transcript/source badge, and optionally “回到当时”; no per-voice page.
- Footprint: calendar/day filtering inline.
- 私密手册: sections + item sheet by default; only introduce full detail if evidence/history becomes too large for a sheet.
- Tool / Abstract: no new detail hierarchy; these are candidates to move under Settings / Developer.

### Chat phone is not a page level

The current B/UI Lab `phone` button is only a shell; its handler still has no real call runtime. Future behavior should reuse production A's proven pattern:

1. tap phone in Chat;
2. optional confirmation sheet;
3. enter a transient full-screen Call Runtime overlay;
4. allow minimize to a mini call bar while the media session remains alive;
5. hang up and return to Chat;
6. the finished call then appears under More → 声音档案 → 通话记录.

The live call overlay is a transient runtime state, not a level-2/3 archive page.

### Route hierarchy correction

IA v1.10 also aligns browser/history semantics with the visual hierarchy:

- main rooms = level 1;
- Memory/More module pages and in-Memory sections = level 2;
- content detail = level 3;
- iOS/browser back should walk 3 → 2 → 1 → Home instead of jumping from a module directly to Home.

## Actionable Recent — IA v1.11

`Memory → 最近的事` is now a working interaction prototype rather than a prose placeholder.

Interaction contract:
- unfinished items stay in the primary list;
- tapping the leading check control marks an item complete and immediately moves it into the collapsed `已完成` history;
- completed items can be restored to unfinished state from the same control;
- delete is a separate action behind the row menu and must never be conflated with completion;
- no per-item third-level page is introduced for ordinary Recent items.

Formal-data mapping when the Adapter is connected:
- completion → update `recent_state.is_done = true` and set `done_at` (optionally `done_note` when later needed);
- restore → clear completion state according to the formal write contract;
- delete → separate explicit delete/archive semantics, never implemented by pretending the item was completed.

UI Lab safety:
- the current prototype uses local UI Lab state / seeded sample rows only;
- it does not read from or write to production Supabase;
- the page visibly labels itself as sample data until the formal Recent Adapter is connected.
