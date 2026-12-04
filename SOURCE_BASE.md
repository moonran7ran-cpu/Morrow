# Source base

- Source repository: `moonran7ran-cpu/Morrow`
- Source branch: `experiment/codex-acp-provider`
- Source commit: `ab0f45a35164e0d72930ac43d50068b104141ef8`
- Extraction date: 2026-11-28

This lab is detached from the running B. It intentionally contains no `.env`, SQLite database, Codex auth home, provider credentials, Supabase credentials, VPS configuration, Cloudflare configuration, or real chat data.

## IA v1 branch note — 2026-12-04

- IA branch: `ui-ia-v1`
- Branched from detached UI Lab checkpoint: `f2d2716488ef9f577c37862c2920534048aa81ae`
- Live experimental B was rechecked at `5dbc9239f4b9f37289b6c46d7d5f4e6ff7a6bb72` before IA work.
- Commits between the original UI extraction point `ab0f45a` and live B `5dbc923` changed backend/provider files only; `static/index.html` was not changed. Therefore the detached UI Lab frontend remained current for this architecture pass.
