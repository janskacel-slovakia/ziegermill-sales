# Ziegermill: sales website + 3D walkthroughs + 3D building selector

One place for all three. The website and the published 3D pages live in this repo. The Blender pipeline that makes the
3D (walkthroughs, selector model) and the local "studio" stay in their own folder (big Blender data, absolute paths) and
are reachable from here once that folder is added to Claude Code: start it with
`claude --add-dir "C:\Users\PC1\Documents\SKP_cleanup\blender_scene"`, or type `/add-dir` with that path, or put it
in `.claude\settings.json` as `{"permissions": {"additionalDirectories": ["C:\\Users\\PC1\\Documents\\SKP_cleanup\\blender_scene"]}}`.

| What | Where |
|---|---|
| Website (Next.js) | `C:\ZM-WEB` (this repo) |
| Published 3D (walks, selector) | Cloudflare R2, `https://3d.ziegermill.sk/walk/<name>/index.html` (uploaded with `flats\r2publish.py`) |
| Studio program (engine) | `C:\Users\PC1\Documents\walks_engine` (own git, the walks-engine session's) |
| Blender pipeline + studio | `C:\Users\PC1\Documents\SKP_cleanup\blender_scene\flats` (called `flats\` below) |
| Brand files | `LOGO\` here (= `G:\My Drive\Nehnutelnosti\_Matadorka\_Predaj a prenajom\Marketing\Branding\LOGO`) |

## Rules from Jano (always)

- Work in the background only. Never take over the mouse, keyboard or screen.
- Never modify or save the SketchUp files, `model_exterior.blend` or `scene_v1*.blend`. They are read-only sources.
- Don't change system settings. Any persistent configuration change needs Jano's explicit OK first.
- Flats: artificial lights may be added where they help (the old "no artificial lights" rule was dropped by Jano on 27 Nov 2026: "for good").
  **Never bake**: only adjust the Blender scenes and scripts. Jano bakes himself.
- Before running Blender or any heavy job, check Jano isn't baking or previewing. Look for processes whose command line
  matches `run_pipeline|bake_flat|post_flat|pano`. If one is running, do the work elsewhere (cloud, or wait).
  - Exception (Jano, 22 Nov 2026: "yes, add it to the rules"): the bake renders on the graphics card only (HIP; Blender's CPU
    share is ~14 %), so during a bake I may run work on the CPU alone at low priority (BelowNormal/Idle): no Blender GPU
    render, headless browsers with software rendering (SwiftShader/WARP), node/python jobs. Never anything that uses the GPU.
    - Tried 22 Nov: the selector's far pictures in software (`ZM_FP_CPU=1`: selector_pano.mjs SwiftShader, selector_city skips its
      bake check) didn't finish one view in 15 min (the GPU makes all 37 in minutes). Too slow; they wait for the bake's end.
      The 3D cutting (selector_cut.mjs) runs fine on the CPU during a bake.
- All tasks go into the Studio's queue (Jano, 22 Nov 2026: "all tasks need to be queued in the studio, otherwise studio will put
  the pc to sleep"): `mcp__walks-studio__queue_job` (project "Zieger Mill"; `light: true` for small CPU jobs that may run beside a
  bake) or `python tools/q.py --label ... -- <command>`. Never start a long job straight from a session's shell. Only when the
  Studio is off, ask Jano first.
- Questions go into the models as notes (Jano, 24 Nov 2026: "make it a rule. any questions related to concrete things in flats or exterior to be saved
  at notes in the models"): any question, open point or decision about a concrete thing in a flat or the exterior (a piece, a wall, a window, a spot)
  is saved as a Studio note at that spot - `mcp__walks-studio__note_add` for a new one, the note's answer when it belongs to an existing note - so it
  shows in the notes list as waiting for him. Render audit findings are NOT his (Jano, 26 Nov 2026: "nothing from render audit should
  require my attention ... I can't help you with technical questions"): one audit note per flat, fixed and closed by Claude itself, never
  one note per point and never waiting for him; only a real design choice the audit raises becomes a note for him. A report or chat message may mention it in a line, but
  the note is where it lives; a question only in a report file or a chat does not count as asked.
- Notes are answered only when the work is really finished (Jano, 26 Nov 2026: "I don't want such answer that it couldn't check. rule: answer
  after it's really finished"): no interim replies ("couldn't check yet", "I'll look when ..."); the reply is written once, after the change is
  done and seen in a still.
- "IFC for building, notes for design": building geometry comes from the ASR IFC. Design decisions come from Jano's
  studio notes.
- The valid design is the tender documentation ("Tendrová dokumentácia", 2026):
  `G:\My Drive\Nehnutelnosti\_Matadorka\_Predaj a prenajom\_Tendrova dokumentacia\` (ASR\PDF, ASR\dxf, Statika ...;
  local DXF copies in `flats\_ref\dxf`). The 2023 building permit drawings (`_Scale - esencia\_Konanie\Stavebne povolenie`)
  are out of date - a change will be submitted (Jano, 9 Oct 2026). Don't use them for areas or layouts.
- Before claiming something doesn't exist, research it, and say what was searched.
- Branding: the Ziegermill visual identity (`LOGO\ZIEGERMILL_IDENTITA_V3.pdf`).
  - Name: "Ziegermill".
  - Never "Mlyn Matadorka" (Jano, 10 Oct): that is only the SPV's (Mlyn Matadorka s.r.o.) name, not the brand.
    Place names stay, e.g. view "Matadorka", "Kúpalisko Matadorka".
  - Colours: Orange `#ffa62b`, Dark `#544740`, Neutral `#d6d9c7`, Blue `#3091b2`, Accent Blue `#04318c`.
  - Fonts: PP Frama (paid) or Google Sans (regular/medium/bold, files in `LOGO\Google_Sans`).
- Public pages are in Slovak.
- Open questions at the end (Jano, 26 Nov 2026: "rule: can you summarize all the questions to me at the end of your response?"):
  every answer to him ends with "Questions for you:" listing all questions still waiting for his answer (from any session), one
  short line each, numbered; no open questions → no list. Studio notes waiting for him are never listed there (Jano, 28 Nov 2026:
  "don't recapitulate notes here"); they live in the Studio's notes list. The list comes after the 3-line answer and doesn't count toward it.
- Commit or push only when Jano asks. Work on branch `atelier-walkthrough`; `main` is production.
- Rules against repeat bugs (Jano, 22 Nov 2026: "I agree with your rules"):
  - Nothing counts as done until it is checked in the real walk or selector at Jano's spot, with a still.
  - Find the cause before stating it; a guess is labelled as one.
  - One session does a job from start to finish; no hand-offs for small things.
  - New features are tested in the real Studio, not only in a stand-in.
  - Reports to Jano are 3 lines at most. He talks to the Master Session only (22 Nov); other sessions report there.
  - No monologues (Jano, 25 Nov 2026: "you again degraded to the monologues ... add it to instructions"): work silently, then give one
    answer of 3 lines at most. No narration of steps ("now I'll...", "checking..."), no commentary between tool calls, no recap of
    what was done along the way, no causes or file paths unless he asks. If a progress line is required, a few words only.

## Details live in docs/claude/ (read the one you need before working there)

Split out on 25 Nov 2026 (Jano: save tokens). Nothing was dropped; the full old file is `docs/claude/_archive/CLAUDE_full_2026-11-25.md`.
New facts go into the matching file below, not into this one; keep this file to rules and pointers.

| File | What is in it |
|---|---|
| `docs/claude/website.md` | Next.js site, Supabase (units, price list, keys), admin CRM (deals, parking, roles, documents, dashboard), architect review `/review`, `/api/units`, pnpm / dev server quirks |
| `docs/claude/publishing.md` | `update_3d.py`, R2 uploads (`r2publish.py`, plates, walks.json), sitepublish / after-bake publish, Vercel alias, GitHub login |
| `docs/claude/pipeline.md` | Walks Studio / engine move, flats' params / build / furnish / bake / export, live sun, gloss, layers, swaps / move / place, notes, time log, IFC rules, common areas, exterior bake, coordinates |
| `docs/claude/selector.md` | 3D building selector page, master city model, far pictures, boundary, layers (Compass, roads, trees), panorama, night / dusk light, zm_master / build_selector, west neighbour photos, chimneys |
| `docs/claude/open_items.md` | open items, recent history (24-25 Nov), sessions' leftovers, roof terrace, Cloudflare move, services pilot |

## Essentials (always)

- Website: Next.js 16 (App Router), React 19, Tailwind 4; Supabase project `ghensbmcgjhxarcdwasq` through the `supabase-zieger`
  connection; keys in `.env.local`, never print them. Use pnpm via npx (see website.md); dev server "web" / "web-next" in `.claude/launch.json`.
- Static 3D pages are linked with the full `.../index.html` path and plain `<a>` links.
- Git: branch `atelier-walkthrough`; `main` is production; commit or push only when Jano asks. Remote `janskacel-slovakia/ziegermill-sales`.
- Publishing (R2 / website) only on Jano's own yes in chat; a yes relayed by another session is not valid.
- Long jobs go through the Studio queue: `python C:\Users\PC1\Documents\walks_engine\tools\q.py --label ... -- <command>`
  (`--light` for small CPU jobs that may run beside a bake) or `mcp__walks-studio__queue_job`.
- Engine changes (Studio, walker, bake scripts) belong to the walks-engine session; the selector / city / Exterior to the
  "3D selector and Exterior" session; Jano talks to the Master Session only.
- Coordinates: model = IFC/DXF metres + `IFC_OFFSET (-32.933, -10.241, -0.18)`; a note's `pos` is `[u, height above Z0, v]`.
