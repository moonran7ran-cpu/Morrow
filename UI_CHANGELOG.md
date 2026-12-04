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
