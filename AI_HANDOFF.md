# Morrow UI Lab — AI handoff

## Job

Redesign and reorganize the **frontend only** of an AI companion app. This detached UI lab is based on the current Morrow B frontend. Reuse existing interaction patterns where useful; do not redesign the backend or invent a new memory architecture.

## Target primary navigation

Use five stable top-level destinations:

1. **Home** — real life dashboard: today/time, anniversaries and small life cards. Legacy proactive/心潮 is retired from future IA.
2. **Memory** — Recent, long-term Memory, Episode/recall views, plus an “About us” entry for stable user/assistant/relationship information.
3. **Chat** — clean daily conversation. Keep a chat-side drawer for quick chat controls and shortcuts.
4. **More** — the safe holding area for useful life features that do not yet deserve a primary tab: Journal, Album, Calls, Notes, Keepsake, Voice Letter, Tide/cycle, Alarm, future social/feed ideas, etc.
5. **Settings** — provider/model connection, TTS, MCP, Prompt, account/data/backup, usage, and developer/debug settings.

## Product decisions

- **More must exist.** If ownership is unclear, put a feature in More first instead of polluting primary navigation.
- Current Morrow side navigation may be kept, but should become a **Chat quick drawer**, not global navigation.
- `Home` must become a real home/life page. Current Morrow “Home” is actually Chat and should not stay semantically confused.
- `Prompt` ultimately belongs under Settings / Companion, not as ordinary Memory.
- Stable profile/relationship information can surface from Memory → About us.
- Developer-only items such as HTTP logs belong under Settings → Developer.
- Do not delete useful features because their final home is uncertain. Re-home them to More or Developer first.

## Current Morrow navigation to re-home

- Home → actually Chat.
- Notes → likely More.
- Memory → keep, but legacy Forever/Fragment concepts are retired; future Memory/Recall will replace them.
- Kept → journal-like; likely More → Journal.
- Tide → cycle/life record; More.
- Room / Footprint → inspect; rename to a real life feature or park in More.
- Cabinet / Tool → Settings → Developer or More → Tools, depending user value.
- Cabinet / Abstract → continuity/debug; normally Settings → Developer.
- Cabinet / Together → inspect; life-facing content can go Home/More.
- Drawer / Voice → More → Voice Letter.
- Drawer / Alarm → More → Alarm.
- Drawer / Keepsake → More → Keepsake / Album depending final semantics.
- Settings → keep, grouped by Companion / Providers / Voice / MCP / Data / Developer.

## Hard boundaries

- Frontend / UI / UX / information architecture only.
- Do **not** add or redesign a production backend.
- Do **not** create a second memory system.
- Do **not** change production API contracts as part of visual redesign.
- Do **not** add real credentials or connect to a real database.
- Do **not** remove existing features merely to make the UI cleaner; re-home or hide behind More/Developer.
- Mobile first: iPhone and iPad are primary. Respect safe areas, `100dvh`, keyboard behavior, touch targets and PWA use.
- Chat should feel spacious. Avoid permanently wasting chat vertical space with a large bottom bar if a better chat-specific treatment exists.
- Preserve an easy return to Home.

## Mock environment

`mock-api.js` intercepts `/api/*` calls so the frontend can be previewed without the real B backend. Extend mock responses only when needed for visual preview; do not turn the mock layer into app architecture.

## Expected deliverable

- One coherent mobile-first shell with Home / Memory / Chat / More / Settings.
- Existing Morrow features redistributed into understandable places.
- Chat drawer preserved for quick chat controls / life shortcuts.
- Navigation works in mock preview.
- No backend dependencies added.
- Update `UI_CHANGELOG.md` with what moved where and what remains parked in More/Developer.

## IA v1 is now implemented

Before changing layout or styling, read `IA_V1.md`.

From this point forward, visual redesign should treat the information architecture as fixed unless the owner explicitly asks to change it. You may restyle cards, typography, spacing, iconography, animation, responsive layout, and visual hierarchy. Do not add new top-level routes, fake feature buttons, mock model lists, fake calls, fake memory domains, or duplicate working Morrow functions.

## IA v1.2 ownership update

Memory now owns 记忆 / 来时路 / 日记 / 信箱 / 相册 / 关于我们. Journal and Notes must not be moved back into More during visual redesign. The old full-page Morrow navigation is retired. Chat uses its native three-dot menu for New chat / History / Moments / 书签 / Chat settings; do not recreate a second Chat navigation drawer.

## IA v1.3 — Memory must follow canonical Supabase ownership

Do not redesign Memory by copying Morrow's native content categories. The live authority is `rai-shared-memory` Supabase. Preserve this life-level mapping during visual work: 最近的事 / 关于我们 / 拾光 / 来时路 / 日记 / 信箱 / 相册. Recall is search, not a room. Morrow Diary/Notes may be styled/reused as UI shells, but must not be treated as canonical data sources in the final B integration.

## IA v1.4 — Night archive + life-module boundary

Night is not ordinary Diary. It maps to Supabase `journal_entries(type=night)` and represents one intimate chat scene as one readable narrative archive, preserving source references back to the original raw/candidate message range. Do not merge it with the structured intimacy playbook: Night is occurrence history; the playbook is long-term patterns/preferences/reactions/boundaries.

More now follows active-life modules: 身体 (Tide), 提醒 (Alarm), 声音与一起 (Voice/Together), 留影与足迹 (Keepsake/Footprint), 私密 (playbook), 开发与维护 (Tool/Abstract). Memory is for what remains; More is for what is currently being done/tracked.

## IA v1.5 — retire 心潮 / proactive direction

Do not continue the existing proactive-message / heart-tide scheduler as the future companion autonomy design. It is hidden from the future-facing UI Lab and should be treated as legacy/rollback-only behavior until an explicit migration decision is made.

Future autonomy direction, if pursued: a distinct autonomous Wake mechanism (“自己醒”), designed separately from the old scheduled proactive system. Desire/emotion modeling is explicitly deferred; do not invent or implement it yet.

## IA v1.6 — compact Chat header

Mobile Chat topbar keeps only Home + three-dot menu. Todo and Preview are menu actions, not permanent topbar icons. Preview + Moments are presented as one logical `查找 / 时光` feature with two tabs while reusing their existing implementations.

## IA v1.7 — voice surfaces

More → 声音 now owns `Voice Letter` and `通话`. The call archive must reuse production A's proven contract: one call session + call-surface messages + filesystem continuous audio, with Calls list and Call Detail (audio player + original transcript). Do not fake call data in UI Lab. Together has its own separate group.

## IA v1.8 — unified 声音收藏

More → 声音 has only `声音收藏` and `通话`. `声音收藏` is one UI archive over two distinct sources: Morrow Voice Letter artifacts and A-style favorite Chat voice attachments. Keep the stores separate; use source badges and a thin aggregation layer later. In UI Lab, the entry currently opens the existing Morrow Voice drawer only—do not fabricate chat voice favorites before the Adapter exists.

## IA v1.9 — one Sound room, tabs inside

Do not place separate `声音收藏` and `通话` cards in More. More owns one `声音档案` card. Inside that second-level page, use sibling tabs `声音收藏` / `通话记录`. Only a specific call may open third-level Call Detail. This mirrors the compact pattern already proven in production A and prevents More from becoming a feature dump.

## IA v1.10 — third-level audit + real route depth

Third-level pages are reserved for stable content items that need substantial full-screen detail. Required examples: Episode, Diary entry, Night scene, Letter reader, Call Detail, retained Together music detail, retained Keepsake detail, and Settings provider/MCP/prompt details. Recent/About/拾光/Album/Tide/Alarm/voice favorites/Footprint/private-playbook should use inline expansion, viewer, or sheets unless their content later proves too complex.

Chat `phone` is not a navigation page. B currently has only a button shell. Future implementation should reuse A's call-confirm → full-screen call-overlay → optional mini-call → return-to-Chat pattern. Archived calls live separately in More → 声音档案.

IA routes now encode Memory/More child modules as level 2 so system/browser back follows the same hierarchy shown in the UI.

## IA v1.11 — Recent acts in place

`Memory → 最近的事` is an actionable second-level prototype. Complete/restored items move between unfinished and collapsed completed sections in place; delete is a separate row action. Do not create a Recent item detail page for these ordinary actions. UI Lab uses local seeded state only; production Supabase remains untouched until a formal Recent Adapter is implemented.
