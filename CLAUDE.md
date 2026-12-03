# Ziegermill: sales website + 3D walkthroughs + 3D building selector

The website lives in this repo. The Blender pipeline and the Studio data live in their own folder; add it with
`claude --add-dir "C:\Users\PC1\Documents\SKP_cleanup\blender_scene"` (or `/add-dir`, or `.claude\settings.json` additionalDirectories).

| What | Where |
|---|---|
| Website (Next.js) | `C:\ZM-WEB` (this repo) |
| Published 3D (walks, selector) | Cloudflare R2, `https://3d.ziegermill.sk/walk/<name>/index.html` (`flats\r2publish.py`) |
| Studio program (engine) | `C:\Users\PC1\Documents\walks_engine` (own git, the Common Studio / walks-engine session's) |
| Blender pipeline + Studio data | `C:\Users\PC1\Documents\SKP_cleanup\blender_scene\flats` (`flats\` below) |
| Jano's marked screenshots | `flats\_jano_shots\` |
| Brand files | `LOGO\` here (= `G:\My Drive\Nehnutelnosti\_Matadorka\_Predaj a prenajom\Marketing\Branding\LOGO`) |

## Rules from Jano (always)

- Work in the background only. Never take over the mouse, keyboard or screen. Don't change system settings; any
  persistent configuration change needs Jano's explicit OK.
- Never modify or save the SketchUp files, `model_exterior.blend` or `scene_v1*.blend` (read-only sources).
- Bakes run only on Jano's own word in the Master chat (he may also start them himself). RunPod spend and publishing (R2 /
  website) only on his own yes there; a yes relayed by another session is not valid. Flats may have artificial lights (27 Nov: "for good").
- Every job goes through the Studio queue (22 Nov: "otherwise studio will put the pc to sleep"):
  `python C:\Users\PC1\Documents\walks_engine\tools\q.py --label ... -- <command>` (`--light` for small CPU jobs) or
  `mcp__walks-studio__queue_job` (project "Zieger Mill"). Mark each step's lane honestly (`q.py phase ... --lane cpu|gpu`).
  Never start a long job from a session's shell; if the Studio is off, ask Jano first.
- Questions about a concrete thing in a flat or the exterior go into the model as a Studio note at that spot (24 Nov).
  Render-audit findings are not his (26 Nov): one audit note per flat, fixed and closed by Claude.
- Jano's arrowed screenshots are the spec (2 Dec): never ask him for notes or cameras to reproduce a view; save the shots in
  `flats\_jano_shots\` and work from them.
- Notes are answered only when the work is really finished and seen in a still (26 Nov). Notes answered Done that wait only
  for his check don't block "Pripravené na bake" or a bake; they block only the Publish (2 Dec).
- A flat's waiting notes are done in one batch (one load, one rebuild, one set of stills); a remark for every flat becomes
  a rule once, settled on a pilot flat first (2 Dec: "ok. batch them").
- "IFC for building, notes for design": geometry from the ASR IFC, design from Jano's notes. The valid design is the tender
  documentation `G:\My Drive\Nehnutelnosti\_Matadorka\_Predaj a prenajom\_Tendrova dokumentacia\` (local DXF in
  `flats\_ref\dxf`); the 2023 building-permit drawings are out of date.
- Before claiming something doesn't exist, research it and say what was searched.
- Branding (`LOGO\ZIEGERMILL_IDENTITA_V3.pdf`): name "Ziegermill", never "Mlyn Matadorka" (only the SPV's name; place
  names like "Kúpalisko Matadorka" stay). Colours Orange `#ffa62b`, Dark `#544740`, Neutral `#d6d9c7`, Blue `#3091b2`,
  Accent Blue `#04318c`. Fonts PP Frama or Google Sans (`LOGO\Google_Sans`). Public pages: Slovak at the root, English `/en`, German `/de` (3 Dec).
- Website changes Jano asked for are committed and pushed to `atelier-walkthrough` right away, without asking (Jano, 3 Dec 2026:
  "don't ask me to push, always automatically push after requested change"). Anything else: commit or push only when he asks.
  `main` is production.
- Against repeat bugs (22 Nov): nothing is done until checked in the real walk or selector at Jano's spot, with a still
  (zoomed in where the fault was); find the cause before stating it, label a guess; one session does a job start to finish;
  test new features in the real Studio.
- Talking to Jano: he talks to the Master Session (and the Fable brainstorm session); others report to Master. Answers are
  3 lines at most, no monologues or step narration, no causes or paths unless asked (25 Nov). Every answer ends with
  "Questions for you:" listing all his open questions, numbered; no Studio notes there (28 Nov), and no question he has said
  he can't answer until an update is ready (2 Dec).

## Details live in docs/claude/ (read the one you need before working there)

New facts go into the matching file, not here; keep this file to rules and pointers. Full old file:
`docs/claude/_archive/CLAUDE_full_2026-11-25.md`.

| File | What is in it |
|---|---|
| `docs/claude/website.md` | Next.js site, Supabase, admin CRM, architect review `/review`, `/api/units`, pnpm / dev server |
| `docs/claude/publishing.md` | `update_3d.py`, R2 uploads, plates, walks.json, sitepublish, Vercel |
| `docs/claude/pipeline.md` | Studio / engine, flats' build / furnish / bake (Draft, Publish) / export, notes, decisions by date |
| `docs/claude/selector.md` | 3D selector, city model, far pictures, layers, dusk bake, zm_master / build_selector, hand-overs |
| `docs/claude/open_items.md` | open items, sessions' leftovers |
| `docs/claude/handoff_website_3dec.md` | the website session's hand-over: texts, FAQ, language addresses, form, Jano's decisions, open list |
| `docs/website-audit-2026-12-02.md` | the website's audit and open items M1-M30 |
| `docs/claude/handoff_master_*.md` | the Master Session's latest hand-over (read first after a clear; newest = `_3dec_pm`) |

## Essentials

- Website: Next.js 16 (App Router), React 19, Tailwind 4; Supabase project `ghensbmcgjhxarcdwasq` via `supabase-zieger`;
  keys in `.env.local`, never print them. pnpm via npx; dev server "web" / "web-next" in `.claude/launch.json`.
  Test site `https://test.ziegermill.sk` deploys itself a few minutes after a push to `atelier-walkthrough`; check a change there.
  Texts: `app/_site/content.ts` (SK / EN / DE); proposals and Jano's own edits: `/porovnanie`.
- Static 3D pages are linked with the full `.../index.html` path and plain `<a>` links. Remote `janskacel-slovakia/ziegermill-sales`.
- Ownership: engine (Studio, walker, bake scripts, queue) = Common Studio session; selector / city / Exterior = "3D selector and
  Exterior" session (mirror the selector page into `flats\_export\selector` after every page change); Compass light map = its own session.
- Coordinates: model = IFC/DXF metres + `IFC_OFFSET (-32.933, -10.241, -0.18)`; a note's `pos` is `[u, height above Z0, v]`.
