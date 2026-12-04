# UI changelog

## IA v1 — structure pass

Architecture-only pass. Intentionally not a final visual design.

- Home is now a real life landing page rather than an alias of Chat.
- Added five primary destinations: Home / Memory / Chat / More / Settings.
- Primary bottom navigation hides inside Chat and secondary feature pages.
- Chat received a direct Home button.
- Former global Morrow navigation is demoted to a Chat-only quick drawer while its old DOM is preserved for compatibility.
- More groups the existing Morrow features instead of inventing new ones.
- Memory is reduced to one top-level switch: Memory / About us / Experimental recall.
- Retired Forever/Fragment technical notice is hidden from daily Memory UI.
- Settings remains the original Morrow Settings feature set.
- Back paths from Diary, Tide, Notes and Night/Tidy features return to More; Memory and Settings return Home.

See `IA_V1.md` for the architecture contract.

### Memory IA hotfix

- Fixed an IA insertion bug that placed the new Memory tabs and overview inside Morrow's horizontal `.memory-context` header, causing the mobile layout to blow out.
- New Memory navigation now sits below the header.
- Hid the obsolete visible We / Inner switch.
- `关于我们` now opens the stable companion Profile / relationship panel instead of Morrow's sidebar/greeting We settings.
- `实验召回` now opens the existing Ombre recall panel.

## IA v1.2 — Memory ownership + Chat cleanup

- Memory is now the human-facing home for 记忆 / 来时路 / 日记 / 信箱 / 相册 / 关于我们.
- Journal/Kept moved out of More and is entered from Memory as 日记; its existing Morrow implementation is reused.
- Notes moved out of More and is presented as 信箱; its existing Morrow implementation is reused for letters and little notes.
- 来时路 and 相册 keep honest placeholders until their formal backends are connected; Keepsake is not silently treated as Album.
- Recall stays inside the 记忆 room and can open the existing Ombre experimental recall surface.
- Chat's legacy full-page Morrow navigation is retired: hamburger hidden, edge-swipe opening disabled, desktop auto-sidebar disabled.
- Chat's native three-dot menu now adds 书签 using the existing Favorites drawer.
- Chat keeps its native History / Moments / Settings instead of duplicating them in a second drawer.

## IA v1.3 — canonical Supabase Memory mapping

Memory was reworked after inspecting the live `rai-shared-memory` Supabase project instead of inferring categories from Morrow.

- Replaced the horizontal Memory room tabs with a card-based life hub.
- Memory hub rooms now map to canonical stores:
  - 最近的事 → `recent_state`
  - 关于我们 → confirmed long-term `memories` (`about_us` / `about_ranran` / `about_ayan` / `understanding`)
  - 拾光 → confirmed `memories` with `memory_home = everyday`
  - 来时路 → published `life_episodes`
  - 日记 → `journal_entries` (`diary` + `night`)
  - 信箱 → `journal_entries` (`note`, including `unlock_at` future letters)
  - 相册 → `album_items` + private `album` Storage bucket
- Recall is no longer a Memory room; it becomes Memory search backed by the derived `memory_recall_index` later.
- Draft Episode/candidate/evidence/import/sync/revision layers are deliberately not daily navigation.
- Morrow Diary/Notes may remain useful visual shells, but the final data authority must be Supabase, not Morrow local storage.


## IA v1.4 — Night scene archive + active life modules

- Split 夜记 out of ordinary 日记.
- 夜记 maps to canonical `journal_entries(type=night)` and is defined as one intimate chat scene per narrative entry.
- Verified live Supabase: 29 night entries exist; 28 already carry `source_ref` values pointing to raw candidate ranges. This supports lightweight prose-first replay with optional source drill-down later.
- Kept `intimacy_playbook` separate: occurrence archive vs structured long-term preferences/reactions/language/boundaries.
- Reorganized More by active-life responsibility: 身体 / 提醒 / 声音与一起 / 留影与足迹 / 私密 / 开发与维护.
- Tide is the body tracker, Alarm is the action/reminder layer; both can feed Memory later without living inside Memory.


## IA v1.5 — retire legacy 心潮 direction

- Removed proactive/心潮 status from the Home IA.
- Hid the legacy proactive settings card from the future-facing UI Lab.
- Kept backend code untouched for rollback/reference; this is an IA decision, not a destructive backend removal.
- Future autonomy, if built, will be a separate autonomous Wake system (“自己醒”), not an extension of the current scheduler.
- Desire/emotion system is deferred with no current implementation commitment.

## IA v1.6 — compact Chat header + unified finder

- Removed permanent Todo and Preview icons from the visible Chat topbar.
- Chat topbar now visually keeps Home + three-dot menu only.
- Three-dot menu now includes `查找 / 时光` and `Todos` alongside New chat / History / 书签 / Settings.
- Preview and Moments are presented as one logical finder with `本次对话` / `所有聊天 · 时光` switching.
- Existing Preview/Moments backend and navigation logic is reused; no duplicate search implementation was added.

## IA v1.7 — add phone-call audio archive to 声音

- Split `声音与一起` into separate `声音` and `一起` groups.
- `声音` now contains Voice Letter plus a placeholder for `通话`.
- Reviewed production A before defining the entry: A currently has 33 call sessions, 17 retained recordings and 336 call transcript messages.
- B's future call archive should preserve A's proven model: call session metadata, original messages via `surface=call` + `call_id`, continuous filesystem audio, and a detail view combining player + original transcript.
- No fake B call backend/player was added in IA Lab.

## IA v1.8 — unify favorite voices under one entry

- Renamed the visible Voice Letter entry to `声音收藏`.
- Defined `声音收藏` as one future chronological archive containing both favorite Chat voice messages and Voice Letters.
- Underlying data stays separate: A-style chat voice attachment metadata vs Morrow voice artifacts.
- Current UI Lab still opens the real Morrow Voice view only; no fake chat-voice rows were added.
- More → 声音 now has exactly two user-facing entries: 声音收藏 / 通话.

## IA v1.9 — collapse sound features into one second-level room

- Replaced two More entries (`声音收藏`, `通话`) with one `声音档案` entry.
- Added in-page tabs: `声音收藏` / `通话记录`.
- Voice tab reuses the existing Morrow Voice drawer.
- Calls tab is an explicit placeholder until the real call archive Adapter exists.
- This follows production A's compact archive pattern and keeps More from growing one card per sound subtype.

## IA v1.10 — audit third-level pages and align browser history

- Audited every current Memory / More / Chat / Settings area for true third-level needs.
- Kept third-level detail only for substantial content items (Episode, Diary, Night, Letter, Call Detail, selected Together/Keepsake details, Settings deep edit).
- Explicitly rejected extra pages for lightweight lists/actions such as Recent, Tide, Alarm, voice favorites and Footprint.
- Confirmed B's Chat phone button still has no call runtime; changed its placeholder copy to state that future phone behavior is a transient call state, not another navigation page.
- Updated UI Lab routing so Memory/More child modules are actual level-2 history states; iOS/browser back can return to the correct parent instead of jumping to Home.
- Memory in-view sections now get level-2 history entries and return correctly via browser/system back.

## IA v1.11 — make Recent interactive without a third-level page

- Replaced the Recent prose placeholder with an actionable list prototype.
- Tap the leading circle to complete; the row fades/moves into collapsed completed history.
- Completed rows can be restored.
- `···` exposes a separate delete action with confirmation.
- Added clear UI Lab / formal `recent_state` data-source labeling.
- No production Supabase read/write was added.
