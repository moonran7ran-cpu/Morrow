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
