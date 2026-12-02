# Blender pipeline (`flats\`), Studio, walkthroughs, exterior bake

Moved out of CLAUDE.md on 25 Nov 2026. Read the part you need before working on flats, the Studio or the exterior.

- `_export/` here (untracked) is the old copy from the Optiplex. Nothing uses it any more, and it can be deleted.

## Decision, 26 Nov 2026: two bake settings, Draft and Publish (Jano, agreed in the brainstorming session; the engine session builds it)

Built 26 Nov 2026 (walks_engine 6725aa0; Live bake not yet). The gate counts the audit's A, B and C points (Studio prefs publish_gate_sev); on 26 Nov A01 had 48 open, so a Publish of it would stop at the gate until they are fixed or Jano decides which count. This replaces Draft / Standard / Final / Best, the per-group settings table, the queue's publish checkbox and the
Sun drop-down (without / with / both).

- **Draft** (ribbon button): for the Studio only, never published.
  - Today's Draft level: light maps 2048 (big groups) / 1024 (small), 48 samples.
  - No sun baked in: the Studio shows it with Live sun and the live 3D model outside.
    Confirmed again after Design got the live sun (Jano, 26 Nov: "stay sunless for now"): the sun can still be moved without a
    rebake while he picks the flats' sun dates. Old "with" settings no longer make a Draft bake the sun (engine 73776a4).
    Design's View tab: "Live model | Draft bake" switch; "Draft bake" shows the flat's newest bake set, sunless or baked-sun
    (Jano, 27 Nov: "show always the latest draft bake regardless if it's with sun or not"), labelled which it is.
  - Never renders the window views (HQ).
- **Publish** (ribbon button): for the website, always published when it passes the gate. No checkbox.
  - Today's Best level: light maps 4096 / 2048, 512 samples; window views at Best.
  - The sun is baked in ("Draft is live sun and publish is baked sun"): the website shows the baked sun with the window views
    and has no sun wheel. This reverses 19 Oct's "live sun on the website".
  - Publish quality is not raised further (Jano: "Let's not increase the publish quality further. We already solved the soft
    wood issue"). No own-texture pieces, no second furniture picture, no bigger paintings. The audit's own fixes (R23-R25,
    more texels for the cheap pieces) stay as built.
  - Gate: the render audit has 0 open points - the model part before the bake, the maps and compare parts after it. Failures
    get the automatic fix and a rebake of only the groups concerned; it goes up only at 0. A note waiting on the flat also blocks it.
  - Its bake is the "with sun" set, so it reuses nothing from Draft bakes: a flat's first Publish bakes everything (Jano: OK).
- **Draft views** (small third ribbon button): the window views at draft level (2048 px, 8 samples), rendered only when the
  exterior changed (hqviews' signature). Seen by switching to Baked sun, which already shows the pictures over the sunless
  interior when a flat has no sun bake. The next Publish makes them again at Best. Reason: the views take long, and a Draft is
  often only about the interior.
- **Settings**: all in the ribbon. The per-group table (Reuse / Draft ... Best / Custom per item) goes. Everything unchanged is
  reused automatically (the 22 Nov rule: never rebake what hasn't changed or wasn't near a change).
- **Dropped**: Standard, Final, "both", and the queue's publish checkbox (Draft never publishes, Publish always does).
- **Live bake** (planned; may replace the Draft button once it has proven itself - until then the button stays):
  - Runs by itself after notes and after Jano's own Design edits.
  - Only for a flat whose status is Ready for bake (Jano, 26 Nov: "The live draft bake runs only when the flat has status Ready
    for bake"); a flat in any other status is not baked by itself.
  - Starts when the flat has no notes left waiting, not after each note (each bake has about 5 minutes of fixed work, by
    flatprogress' estimates, and the card does one bake at a time).
  - "Per object" means the changed piece plus the floor and walls near it (their light changes too).
  - A change arriving mid-bake at the spot being baked stops that bake when the change is ready in the model (not when the note
    is typed); finished groups are kept. A Publish bake stops straight away when a note arrives on its flat.
- **Tabs** (Jano, 26 Nov: "output tab should show what is / will be published"):
  - Output shows only the Publish bake (baked sun, window views), marked "on the website" or "waiting: N audit points".
  - Design shows the draft: the plain live model while editing, the draft bake's light once it is current, always with Live sun.
  - The plain live model in Design gets the sun wheel too (Jano, 26 Nov: "can't we have live sunlight also in design view?"
    - "yes, add it"): its sun (walker.html addLive: today one fixed direction, 4096 shadow map) follows the Sun tool's day
    and hour. No extra cost: the shadows exist already and are redrawn only when the sun moves. It has no bounced light, so
    the room stays flatter than with the draft bake.
  - The Live sun / Baked sun switch goes: Design is always live sun, Output always baked sun.
  - The Draft views show in Design, as a "3D model / window views" switch for the outside (this replaces "seen by switching
    to Baked sun" above).
  - Ribbon settings are separate per tab (Jano, 26 Nov: "ribbon settings should be separate in design view for draft and in
    outputs view for publish (especially if it bakes on runpod vs. local)"): Design's ribbon holds the Draft's settings,
    Output's ribbon the Publish's, each with its own place to bake (this PC / Runpod).
    Brightness and shadows stay one shared setting for both (Jano, 26 Nov: "yes"), so the draft looks like the publish.
- **Audits in the ribbon** (Jano, 26 Nov: "is it good idea to create furnish audit and render audit buttons in the ribbon?" -
  agreed as proposed, "yes"):
  - Furnish audit (the sales audit, SALES_AUDIT.md): a button in Design's ribbon; it also runs by itself when the flat is set to
    Ready for bake. Its design choices become notes for Jano.
    The button shows whether the audit is current (Jano, 26 Nov: "I should somehow know if the furnish audit has already been
    done for the current build of the flat so I don't click it unnecessarily twice"): ticked "done for this build, N points
    open" while the furnished model is the one audited (a signature of the model, as hqviews keeps one), highlighted "needed"
    once the model changed since. Pressed while current, it opens the last result instead of running again.
  - Render audit: no button. It runs by itself (after a Draft, before and after a Publish) and nothing in it waits for Jano
    (CLAUDE.md, 26 Nov). Output's ribbon shows only its status - "Audit: clean" or "fixing N points" - with nothing to press.
- **Left for later** (Jano: "we might still think about uploading draft exteriors to website. But leave it for now").

## Decision, 26 Nov 2026: seasons in the sun's month (Jano, agreed in the brainstorming session)

Not built yet. The sun's month (Live sun, the bake's sun) changes the outside as follows.

- **Website (Publish)**: a flat's sun date may be 1 May to 31 October only. October gives the low sun Jano wants in some flats
  (noon sun about 28-33 deg against June's 65 deg).
- **October's look**: trees in leaf, with autumn colour from mid-month; lavender and salvia without flowers; the fountain
  grass plumes stay. (From Claude's own knowledge of the plants, not checked on site.)
- **April is not added** (Jano asked; "ok" to leaving it out): April's sun stands where mid-August to mid-September's does, so
  it adds no light, and it would need a spring look of its own (young thin leaves, low beds without flowers or plumes).
- **Winter**: in the Studio only, never published. Trees bare December to March, so the sun study is true (the tree kit's
  leaves are a separate part; the far tree pictures' bare versions are the Exterior session's q1999). November and April in
  the Studio: in between, the engine's call.
- **Snow: parked** (Jano: "let's park it. maybe later"). If taken up again: ground only for a start (grass and beds white, roads
  and pavements cleared, sills and trees bare, no cars), falling flakes, no re-bake of the interiors' light under a snow sky
  (Jano: "I wouldn't go as far as re-baking interiors lights"). Known catches: roofs seen from upper flats need snow too, the
  far city's pictures are green, and the website would need a second set of window views per flat. First a trial on one flat
  in the Studio, judged from a still.

## Decision, 26 Nov 2026: work for the idle processor during bakes (Jano: "don't we underuse CPU?" - "yes, pass them on")

Not built yet. When the queue's Processor lane is empty, the Studio fills it at low priority, one Blender at a time, CPU only:

- Pre-bake checks for the flats queued to bake: the render audit's model part (fixes go to the flat's own audit note) and
  the furnish audit - only where not current for the flat's build (the model signature). A flat's bake waits for its own
  running check, so the fixes land before the bake.
- The after-bake maps part of the render audit (specks, seams), beside the next flat's bake.
- The next flat prepared ahead (build, furnish, prep, unwrap - about 5 minutes per flat by flatprogress' estimates) and the
  previous flat's post / export finished beside the running bake, so the card goes from bake to bake. Not checked how much
  the queue overlaps already.
- The render audit's reference stills (part=ref, low samples) rendered on the CPU during the bake, so the compare part is
  ready when the bake ends.
- Design's plain live model (live_flat.py) re-exported for every flat whose furnished model changed.
- Not for its own sake: an empty lane with nothing useful to do stays empty.

## Decision, 26 Nov 2026: pause bakes only for the graphics card (Jano: "I don't want my mouse or keyboard stop renders or bakes. Only if I want to use GPU, for example if I'm using studio and doing notes ... if I talk with you, there is no need to pause bakes")

Built 26 Nov (engine f448c22). Settings' "Pause baking while I use the graphics card" (prefs pause_busy) pauses the running
bake or render, Priority ones excepted, only while Jano needs the card:

- The Studio's 3D view is in use: a move, click, wheel or key in a walk (Design / Outputs), the Exterior or the city frame,
  while it is shown and the Studio's window has the focus. The window sends "3D in use" (POST /api/gpu_use, at most every
  15 s); it counts for 60 s. The line reads "Paused · you're in the Studio's 3D view (Design walk)".
- Another program uses the card heavily: 30 % or more for 10 s (sysmon's per-app share), e.g. SketchUp, a game, a video
  editor: "Paused · SketchUp uses the graphics card". Never counted: the Studio's own processes (its window, bakes, jobs,
  Claude's looks), the Claude sessions and the Claude app, Windows itself.
- Measured 26 Nov, to set the thresholds: a walk being moved takes 85-92 % of the card (10-35 % while loading); the Claude
  app 0.2-11.5 %, a browser 3.5-7.7 %, the Windows desktop 5-7.4 %, Windows (system) up to 15 % for a moment, the Studio's
  window idle 2-2.6 %.
- Mouse and keyboard alone (typing in the Claude app, browsing, office work) and a conversation with Claude in the drawer never
  pause anything. A Blender started outside the queue still does.
- A bake paused so goes on by itself 2 minutes after the need has ended; no new line starts meanwhile. Pause this bake and
  Pause the queue stay as manual overrides; a bake paused by hand stays paused.
- Tested 26 Nov with A04's Draft views rendering: input on the computer ("0 s since the last input") - it went on; moving in
  the Design walk - paused 26 s after the first move (the helper answered slowly), and running again about 3.6 minutes after the
  last move.

## Decision, 26 Nov 2026: log how Jano uses the Studio, to rearrange the ribbon later (Jano: "can you track how I use the ribbon? Maybe you could after some time recommend changes. Some tools and buttons I may never use. Some frequently. So maybe we could rearrange later the ribbons")

Built 26 Nov (engine 12f7245, 9d0a56e); logging starts with the Studio window's next load on 26 Nov 2026. Local only - nothing
leaves the PC: `machine\ui_usage.jsonl` in the engine's folder, one line per action. It records Jano's own trusted clicks
(never a headless page, a test or Claude's looks; never typed text): ribbon tabs and tools, workspace and view tabs, the right
panel, the queue's buttons, the walk's own toolbar, switches and choices, Ctrl/Alt shortcuts - with the workspace, the ribbon
tab, the flat and how (mouse / keyboard / shortcut / input); plus what each ribbon view shows, for "never used".
`python tools\ui_usage.py [--days N]` lists uses per control, last used, never used since logging began, and what is used
together. The Master Session reviews it around 10 Dec 2026 and proposes a rearranged ribbon.

## Open items

- Black colour pass (26 Nov, A05's "with sun" bake of 15:58: its colour, emission and lamp passes all zero, the light pass
  fine - every light map black). Cause not found: a test at 256 px with and without the outside sun casters baked a normal
  colour pass (on the processor, and set to the card). Suspects: the card's state after the long light pass with 8.8 M caster
  triangles (shared memory), or the bake suspended mid-pass (that line stood paused ~5 h in all, before pauses were limited to
  real graphics-card use). Guards: the pass is baked again once and the bake stops if it is black twice; render-audit check
  26 fails near-black maps; Design never shows a failed set. When it fires, bake_flat records the device and Cycles' devices,
  the memory free (computer and card), the line's pauses (when, how long, why, which step) and the passes before it into the
  flat's log and `<set>\bake\black_pass.json`; the queue line's end says so. No full-size reproduction on the card unless
  Jano asks (it is a bake).

## Decision, 26 Nov 2026: the Audit tab (Jano: "it would be good if we had audit tab with table of standard categories and each
category would have cross or tick or spinner instead of a note"; the engine session builds it)

Not built yet.

- **Where**: a tab in the right drawer beside Notes (Jano's choice), for the flat in front. Home's "Audit needed / done" button
  and Output's audit status open it. The flats list shows two small icons per flat (Furnishing, Render): each one's worst state.
- **Two tables**, Furnishing audit and Render audit. Head: when it was checked and whether it is current, "9 of 10 OK", and
  "since last time: 2 fixed, 1 new". One row per category, one icon, one plain line. A row opens to its points: one sentence,
  "Show me" (jumps to the spot), a before / after still once fixed.
- **Icons**: tick = fine; spinner = being fixed now; clock = fixed in the model, confirmed after the next bake; person = waiting
  for Jano (a design choice, answered right there); cross = found, fixing not started; grey dash = can't be checked until the
  flat is baked. A row shows its worst point. A point turns to a tick only once the fix was seen in a still (the "after").
- **After a change** (Jano asked; the Master Session's rule): only the affected rows turn to "needs a new check" and only those
  are checked again by themselves; the rest keep their tick.
- **Categories, furnishing** (SALES_AUDIT.md's groups): Layout and walking through; Furniture in each room; Storage; Sockets and
  switches; Lighting; Heating and air; Cooling (AC); Service access; How the model looks to a buyer; Sales data and outputs;
  Your open notes.
- **Categories, render** (R1-R26 grouped): Colours and materials; Glass and mirrors; Sharpness up close; Edges and seams; Model
  faults (doubled faces, gaps, slivers); Dark and black spots; Grain and specks in the light; Shine and reflections; Picture
  against the reference; Sun and outside match. Rows that hold up a Publish carry a "blocks publish" tag.
- **History**: a drop-down of the last 10 runs, each shown read-only; in the current one, changed points are tagged "new" / "fixed".
- **Notes**: audit points stop being notes; the tab reads the audit's own files. The old audit notes (A01: 148-165, 167-169; the
  same in other flats) are hidden from Jano's notes list (his "yes"), kept as a hidden record. Only a "person" point is a real
  note of his at the spot, linked both ways. The ribbon counts apart: "N waiting for you" and "N being fixed".

## Decision, 28 Nov 2026: memory is held by measured need (Jano: "seems like memory is our bottleneck" - "for now only 1"; the engine session builds it)

Not built yet. Seen 28 Nov in the queue: 10 GB used of 31, 14 GB held for one running job, and six lines waiting "for memory" that
each ask for 7-15 GB. The lines wait on what a job is expected to need (`ram`, `JQ.RAM_DEFAULT`, `bake_ram_gb`, `BEST_RAM`,
`LIVE_RAM`, `NOTEVIEW_RAM`), not on what it takes.

- **Measure:** every job's peak memory (its whole process tree) is recorded when it ends, per kind of job and, where it matters, per
  flat and quality (a furnish build, a cloth trial, a render audit's model part, a live model, a bake at Draft / Publish).
- **Hold the measured peak:** a line asks for the highest peak of its kind's last runs plus a small margin, not the fixed estimate;
  a kind never run before keeps today's estimate. A running job holds its measured peak less what it has already taken.
- **Goal:** two or three processor jobs side by side on this PC where their real peaks fit.
- **Safety stays:** a job that grows past what it asked for is caught as today (the running bake pauses for memory, Windows makes
  room); its new peak becomes the kind's figure.
- **Shown:** a line that waits for memory says measured or estimated beside its figure.
- **Not now** (Jano): sending the heavy processor jobs (furnish builds, cloth trials, audits) to a rented machine with 64 GB or more.
  To be judged after the first step has run for a while.
- **Ruled out:** this notebook's 32 GB is soldered (four 8 GB LPDDR5 chips, read 28 Nov) - no upgrade. Jano's desktop and Optiplex
  have about 16 GB each and a weak graphics card: no use as helpers. Memory cannot be lent between computers; only whole jobs move.

## Rule, 28 Nov 2026: check stills without the exterior (Jano: "when you do interior stills for checks, can you always turn off whole exterior unless it's necessary for some reason (like sun or view)?")

Every interior still made to check something (page stills, audit stills, note checks) loads no exterior. That means no city tiles,
tree kit, outside file, Master-model parts, far panorama or window views. The sun inside the room stays. The exterior is loaded
only when the shot needs it (a window or view check, the outside, trees, the sun's disc or its shadows through a window), and the
still says so with an explicit flag. Why: a still of the whole walk page took 6-8 GB (28 Nov); the flat's own files are about 40 MB.

## Rule, 29 Nov 2026: check stills as light as the check allows, on the graphics card (Jano: "make it a rule ... if you are checking things like correct placement of furniture, isn't low quality enough? Or even live model?")

- Applies to every model: flats, the Exterior, the city / Master model and the selector (Jano, 29 Nov: "also for exterior and
  city model"). Exterior checks load only the parts the shot needs (no far city tiles for a facade detail).
- Placement, fit, gaps, collisions, skirting ends, sinks: the live model (`check_still` live=true, or the walk page `?ext=0`), seconds
  on the graphics card. No Cycles render.
- A Blender still is used only when the live model can't show the thing (a scratch .blend not loaded in the Studio): Eevee or
  Cycles at low samples (about 16, denoised), about 800 px wide, on the graphics card (HIP).
- Full quality (Cycles, high samples) only to judge render quality itself: light, materials, noise, seams.
- Audits (render audit, furnish audit, their re-checks and reference stills) never run on RunPod (Jano, 29 Nov 2026: "let's make
  sure that such slow audit don't run on runpod. it would be waste of resources"). A cloud bake's pod only bakes; it is released
  before any audit, and the audits run on this PC afterwards. Checked 29 Nov: cloudbake.py uploads only `audit/render_fixes.json`.
- Graphics card whenever no bake is running; processor only beside a bake (the 22 Nov exception). Why: 29 Nov, six A01 skirting
  stills ran 15+ min as CPU Cycles at 96 samples, 1100 px, while the graphics card sat idle.

## Decision, 29 Nov 2026: no window views in bakes - all at once, draft views until then (Jano: "So let's remove all HQ renders from baking. We decided it's more economic to render all HQ views at once. Btw, until high quality renders of HQ views are available fallback to draft renders in outputs and website")

- No bake renders the window views (HQ views) any more: not a Draft, not a Publish, not a cloud bake, not an automatic bake or a
  Publish round. The bake settings' "Window views (HQ)" row is always Reuse and can't be turned on (flatprogress.load_settings,
  LEVELS publish hq = reuse; hqviews.check gives "no bake renders them"). Bake lines, their plan line and their time estimate don't
  count window views. Engine commit of 29 Nov; `WALKS_HQ_IN_BAKE=1` brings back the old way.
- Window views are made only by "Render all views" (cloudbake hq-batch, all pending flats in one RunPod run), which Jano or Master
  queues, and by the hand-asked Draft views. The batch takes each flat's own sun.
- Fallback: a flat has one set of window views (`web\pano_hq.json`). Whatever is there - Draft views or the batch's Best - is
  what Outputs and the published walk show. Newer Draft views replace older HQ ones when what they see has changed; the batch's Best
  replaces Draft ones. On 29 Nov A01 has Best views (27 Nov); A02-A34 have Draft views (25-28 Nov).
- The website needs the flat's outside file (`web\outside\outside.json`) beside the views. Every bake's outside step makes it from
  the views there are, Draft ones included. On 29 Nov A01-A06 have one; A07-A34 get theirs at their next bake. Nothing is published
  by itself: the website gets the views at the next publish, which still needs Jano's yes.
- R22 (the sun) still compares the window views' sun with the room's. A Publish whose views were rendered at another sun is held
  (B) until Render all views renders them at the flat's sun. A bake can no longer fix this.

## Decision, 29 Nov 2026: no automatic Exterior bake, only our own building (Jano: "never run exterior bake automatically, except for bake of our own building - but in that case only bake our building, nothing else")

Why: the window views (HQ) are rendered from the models, the 3D selector's dusk never uses a bake, and the outside walk shows the
live model in Design; the Exterior bake only lights the outside walk's Outputs and the outside the flats' walks draw. So:
- The Studio never adds a full Exterior bake by itself. A full one runs only when Jano asks.
- The one automatic case: our own building (building.glb) changed. Then only our building is baked; no city, trees, roads,
  neighbours or other layers. The rest keeps its last bake or its live light.
- It follows the flats' queue rules (waits for nobody at the computer and for its notes, this PC only, not again after a hand
  removal until it changes).

## Rule, 29 Nov 2026: helper restarts - pause, let the running tasks finish, restart by itself (Jano: "make a rule: in cases like this pause the queue, wait for current tasks to complete and then restart automatically")

When a Studio change (engine commit) needs the helper (bakepanel), the keeper or the Studio window restarted to go live, the engine
session does it without asking Jano each time: it pauses the queue, waits for the running tasks to end (nothing is stopped), restarts
what is needed, resumes the queue and reports with a still of the change. Waiting lines keep their places. Jano's per-restart yes (rule
of 29 Nov morning) is no longer needed for this case. Master never restarts helpers itself.

Subtasks (29 Nov evening, Jano: "this needs to be fixed. if queue is paused then all subtasks also need to finish."): a paused queue
still runs the subtasks of running tasks - a job line a running line queued (its parent: a note run's rebuild or render, a job's own
job); only new, unrelated lines wait for the resume. The restart happens once no task outside the Claude lane runs and no running
task's subtask still waits (a held one excepted). A running Claude note run does not hold it back: it goes on through a helper restart.
(The 29 Nov deadlock: the queue paused for a restart, A02 note 91's run waited for its rebuild, which the pause held back.)
RunPod and light lines (30 Nov, Master: the pause held the whole queue ~42 min for A01's RunPod bake): a running RunPod line (a cloud
bake, a cloudbake.py job) and a light job (q.py --light) don't hold the restart back either - their runners are their own processes
and the new helper takes them up, as it does Claude's runs. While the queue stands paused for a restart, a light job may start.

## Rule, 29 Nov 2026: shimmer or flicker - first suspect two surfaces in the same place (Jano: "if this test proves right we should mark shimmering primary suspect conflicting surfaces. This is the first suspect in the future we should look at when shimmer appears again")

Render quality. When a model, a walk, the Exterior or the 3D selector shimmers or flickers as the camera moves, the first suspect is
two surfaces lying in the same place (depth fighting: two models or layers drawing the same ground, wall or roof). Check that before
the light, the light maps or the lights.
- Quick test (`flats\_selector_test\flicker.mjs`, headless, graphics card): a still, the camera and its target moved 1 cm to the
  side, a still, and count the changed pixels (any channel > 8 of 255). Then once with one of the two suspect layers hidden or drawn a
  hair farther (polygon offset): if the count falls to the plain model's, they fight. Measure from the real view (the page's start
  view), with "same view twice" = 0 and nothing still loading or moving (the dusk sun's glare probe moves after each step: leave it out).
- Found 29 Nov on the 3D selector's dusk bake (15 Nov, `?nightbake=dusk`): its own ground and site lay in the same place as the city
  layers' roads, ground and lawns. Start view, 1600x900, all lights but the sun: live page 105,442; bake 141,069; bake with the city
  layers a hair farther 110,775. The light map itself was not it (blurred, half or quarter size: 133-137k against 137k), nor any
  single live light (each alone on the bake: 122-155k).
- The fix (Jano, 29 Nov: "keep only the highest one"): where layers overlap, the higher one stays and the lower one is cut away:
  1 our Master model, 2 Compass, 3 the city layers. Never cut ours for the city. Details selector.md "overlapping layers".

## Rule, 29 Nov 2026: a note's reply carries its still (Jano: "if notes are doing rendered stills of some fixes I request can you attach them to the replies so I immediately can see if I'm satisfied without need to bake first")

Every reply to a note that changed something carries the still that shows the change. It is shown in the note's thread in the
Studio and opens big on a click, and it is taken from the note's own viewpoint on the live model, or the Blender check still when
the live model can't show it. Jano judges the fix from it before any bake. A reply without a change (a plain answer) needs none.

## Rule, 28 Nov 2026 (changed 29 Nov): the furnishing audit sets and lowers "Pripravené na bake" (Jano: "let's automatize Pripravene na bake. If furnishing audit passed, automatically mark it ready for bake" - 29 Nov: "can you make sure that Ready for bake if automatically disappear if new furnish audit doesn't pass?" - "I mean to lower the state")

- Passed (no open point of the publish gate's severities, no note for Claude open or queued, no question waiting for Jano): the flat goes up
  to "Pripravené na bake", unless it is there already or above it. The status before is recorded in flats\_design_auto.json.
- Not passed: a flat at exactly "Pripravené na bake" goes down, whoever set it, Jano by hand too. It goes to the recorded status before it
  if one is known and lower, otherwise to the status just below. Statuses above it (agent review, sale ...) are never touched.
- Every change is written with its reason in the history (the tooltip, the Units list's Changed cell). Passing again raises it as before.
  Engine bakepanel.fa_status_auto.

## Rule, 28 Nov 2026: service access panels as in A01 (Jano: "when adding manifold and water panels, they need to be removable panels with tiles as in A01. also manifold needs to be close to the floor")

Every flat:
- The underfloor-heating manifold box and the water meters / main valves are reached through removable access panels, flush with the wall
  and faced with the wall's own tiles (as in A01). They are not plain white doors.
- The manifold box stands low, on the raw slab: its panel starts about 0.10 m over the floor (A01: 55 x 70 cm, 0.10 - 0.80;
  `MANIFOLD_BOX` in `a01_params.py`). The water panel is low too (A01: 40 x 40 cm, 0.10 - 0.50; `REVISION_DOOR`).
- Both stay reachable without moving furniture or appliances, for example behind the open bathroom door, as A01's note 69 settled.
- The furnishing audit checks this in every flat. A flat that differs is fixed by its own session: one audit point, not a note for Jano.

## Decision, 29 Nov 2026: a test of a baked 3D selector at dusk (Jano: "our 3D selector is not baked because baked version looked worse than live model. Can we return to this?" - "yes, do the test")

Not built yet. A test only: nothing is published and the live page stays the default until Jano has seen both side by side.
Background (selector.md, 12-13 Nov): the dusk bake shimmered (brick, hall B's roof, lawns, sidewalk; a grid on the lawns; a 1 cm
camera move changed ~11,000 pixels with the bake, 357 without), the cause was never found, and it held only sky, afterglow and
moon - lamps, windows and floodlights stayed live.

1. **Find the shimmer first, on the bake that exists** (no new bake): `flats\exterior\dusk` (15 Nov) still loads with
   `?nightbake=dusk`. Jano's idea ("maybe the live lighting was the cause of the shimmering? maybe we can disable the selected
   live light for the test?"): count the changed pixels of the 1 cm camera step with each live part switched off in turn - the
   sun and its shadows, the moon and its shadows, afterglow, window light on the facade, floodlights, street lamps, the selected
   flat's light, bloom, reflections - and with the light map alone (no live light at all), then the light map drawn smoothed /
   at half size. The part whose removal brings the count to the live page's ~357 is the cause. Guesses, not checked: grain in
   the light map at dusk's low light, a light map drawn without smoothing at distance, the live light's shadows on top of baked
   ones, or the bake's own model lying on the live one.
2. **Only when step 1 names the cause: one layered bake of our building only** (building, site, ground, roof; no city), each
   light in its own map so the Light panel's sliders keep working: sky with afterglow, sun, moon, street lamps with floodlights,
   windows all on. The page multiplies each by its slider. Live stay: glass reflections, glow, the selected flat's light, windows
   lit by sale status, the sun's disc and flare.
3. **Same model:** the maps go onto the model the live page draws (a second UV set in building.glb), not a separate
   exterior.glb, so a model change never shows an old bake; the 29 Nov "only our own building" automatic bake then refreshes them.
4. **Judged** side by side in the Studio (bake | live, the same view): the flicker count at fixed spots must be no worse than
   live, stills from Jano's start view and three more bearings. Jano decides; only then anything about publishing.

If the bake wins, the 29 Nov decision's reason "the 3D selector's dusk never uses a bake" changes with it.
Who: step 1 the "3D selector and Exterior" session (its page); the layered bake target the engine session; Jano starts the bake.

## Decision, 29 Nov 2026: a task releases the memory it will no longer need (Jano: "if for example a task has reserved 4GB for loading a model, but everything has been already loaded and it's e.g. half that size, could the task release those remaining 2GB if it knows they will never be consumed by the task?" - "yes, write it down and pass it on")

Not built yet. It adds to "memory is held by measured need" (28 Nov). Seen 29 Nov in the queue: "Streets rebuild" running 7 min at
0.3 of 4.0 GB - a kind never run before holds `JQ.RAM_DEFAULT` to its end.
- **The task says it:** each local script reports "everything loaded" at the point it knows it (a Blender build once the model is
  in, a page test once the page and its models are loaded, a rebuild once its inputs are read), with what it still needs from
  there. The way exists: `jobq.phase(text, ram=...)` / `ram_now()`; today only the cloud runs use it (14 GB while listing here,
  1.5 GB once the machine works).
- **The queue then holds** what the task's process tree uses now plus about 1 GB, not its first figure. A script that knows a
  later step grows (a render after the load) says that step's figure instead, or says nothing until then.
- **No guessing:** the queue doesn't lower a hold by itself from a flat memory line; some tasks grow again later.
- **Safety stays** as on 28 Nov: a task that grows past what it holds is caught, and its peak becomes its kind's figure.
- **Shown:** the card's "Memory: in use / held" follows the lowered figure, so Jano sees the release.
- First the scripts that run most and the kinds with the largest gap between held and used (the queue's own records show them).

## Rule, 30 Nov 2026: a flat's bake waits until its jobs are done (Jano: "all rebakes should wait until all jobs are done for those flats")

Seen 30 Nov: A04's bake q3464 ran on RunPod while the A04 lift test still waited, so the fix missed that bake.
- A flat's bake - here or on RunPod, a Draft, a Publish or an automatic one; the Exterior's the same way - does not start while any line
  of that flat is queued or at work: a note run (as since 26 Nov), a furnish or build, an engine test or fix job made for that flat (the
  job's flat, `q.py --flat`).
- Not counted, so nothing waits for itself: the bake's own pre-bake check (a running one keeps its own wait: its fixes go into the bake),
  the render audit after a bake, a bake's own jobs, a line set to follow the bake, a held line.
- The card says why: "waits for A04's jobs: <the job> - a bake waits until its place's jobs are done".
- Engine commit of 30 Nov (bakepanel `_notes_wait`).

## Rule, 30 Nov 2026: every queue line gives back the memory it no longer needs (Jano: "yes" to bakes giving back their memory once the heavy part is done - "it applies to anything in the queue")

Seen 30 Nov: q3446 (A06's Draft) held 13 GB on its last step, the website's outside, using 0.4 GB, for about 10 minutes. Built on
"memory is held by measured need" (28 Nov) and "a task releases the memory it will no longer need" (29 Nov). Engine commits 1f4d60e, 68c6299
and the one after it (mempeak.py, bakepanel.py).
- **Each running line's step is followed** - by the queue, with no change to the scripts:
  - a flat bake: its progress stage. The light phases after the Blender part are post, audit, sunfree.post, gloss and outside;
  - a job: the step its own script names (`jobq.phase`), else the n-th program its command started, one after another (a `.cmd`
    wrapper's commands, a script's Blender runs);
  - an Exterior, retone or pano line: its progress stage.
  - a line with one program and no steps of its own (a furnish or a build, the 3D selector's dusk bake, a page still): how far into
    its run it is - its kind's earlier runs' memory from the same share of their length to their end (read 10 % early).
  - Claude's note runs hold nothing beyond what they use (as before).
- **Measured per step:** each step's peak (its whole process tree, the 0.5 s sampler) is kept on the line. A finished run files them
  per kind of line (`machine\mem_peaks.json`: `bakephase|<phase>|<level>` for bakes, `profile|<kind>` for the rest, `tail|<kind>` for the
  memory from each 5 % of a run to its end).
- **The hold follows the step:** a running line holds the highest measured need of its step now and every step after it (its kind's
  last runs), plus the margin. It never holds more than its whole ask. A step never measured, or a heavy stage still ahead (a bake's
  second sun set), keeps the whole ask: the first run of a kind measures, and the runs after it give back.
- **A script that knows better says it:** `jobq.loaded()` / `jobq.phase(ram=)` come first (29 Nov).
- **Safety stays** as on 28 Nov: a line that grows past what it holds is caught, and its peak becomes its kind's figure.
- **Shown:** the card's "Memory: in use / held", the footer's held part and a waiting line's "of it ... held for" follow the hold now.

## Decision, 29 Nov 2026: furnishing audit of many flats at once (Jano: "can we do furnishing audit of A03-A09 so I don't have to click it flat by flat?" - "yes, write it down and pass it on")

Not built yet. Adds to "the Audit tab" (26 Nov) and "Audits in the ribbon". Until now the audit starts per flat only; on 29 Nov the
A03-A09 batch was queued by hand as seven forced runs.

- **Audit all / chosen flats:** a button in the Audit tab. He ticks flats (or all); each flat's furnish audit is queued, one after
  another in the notes lane. A flat that is current is skipped, one with no furnished model is named as skipped.
- **One summary table across flats:** flat, when checked, passed or N points open, how many design choices wait for him; a row
  opens that flat's own table. So a batch is read on one page, not flat by flat.
- **A rule change marks every flat "needed":** today "current" knows only the model (the model signature), so a flat shows "done
  for this build" though SALES_AUDIT.md gained rules since (29 Nov: F12 skirting ends and the floor joint, F13 between two
  cabinets). The audit's record also keeps the standard's version; a change of the standard makes every flat "needed" - best
  only for the categories whose text changed, as the scoped re-check after his own change does.
- A batch of full runs is long (29 Nov, from the queue's log: a full run with its own fixes about 2-3 h from add to done, a scoped
  re-check 5-10 min) and each is a Claude run, so the button says how many flats and about how long before it queues.

## Rule, 30 Nov 2026: a job made of steps says each step's memory (Jano, on "3D selector: Jano's edits in Compass's layer" showing "finishing ... Memory: 1.2 / 7.0 GB" after 1 h 10 min: "apparently this job is at the finish. Why it still haven't released full 7GB?" - to the rule below: "yes")

Adds to "a task releases the memory it will no longer need" (29 Nov; `jobq.loaded()` / `jobq.phase(text, ram=)` exist). That
release works only for a job that speaks; a session's one-off chain (a `.cmd` or script running several programs in a row -
here city scripts, the selector's rebuild, a Blender check, browser stills) said nothing, so the queue held the line's whole
figure to its end. The queue is right not to guess: "finishing" is only its time estimate run out, and a chain's last steps
may need memory again.

- **Every session's job that runs more than one program** announces each step as it starts, with what that step needs:
  `jobq.phase("<step>", ram=<GB>)`, or `jobq.loaded()` once a step has everything in memory. The held memory then follows the
  step the job is in - up as well as down.
- **From a `.cmd` chain too:** it needs a one-line way to say a step (a small command-line helper beside `tools\q.py` - the
  engine's to add; searched `tools\` for one: none yet), so nobody has a reason to skip it.
- **The line's own figure** (`ram_gb` when queued) is the largest step's, as now; the steps only lower or raise the hold inside it.
- **Seen in the card:** the step's name in place of "finishing" and "Memory: in use / held" following it.
- A chain that says no steps still runs, held at its whole figure - the rule is for whoever writes the job, not a check that stops it.
- **Built 30 Nov (engine 3a75bae):** `python tools\q.py phase "<step>" [--ram N]` and `python tools\q.py loaded ["<step>"]` from a
  `.cmd` (they read WALKS_QUEUE_JOB; outside the queue they do nothing). A step without `--ram`, or a chain that says nothing and has
  no measured profile: the queue holds its use + 1 GB once its program's memory has stayed flat for 3 minutes.

## Rule, 30 Nov 2026: only a step that renders holds the graphics lane (Jano: "is it expected that 'building' goes to GPU? I thought only render or bake should go there.")

A job used to sit in one lane for its whole run, the lane its label and command suggested: a chain whose last step takes stills
(a scratch build + furnish + live model + walk stills; the selector's rounds) held the graphics card's lane through all its
building, and every bake and still behind it waited.

- **A chain is queued in the processor lane** (`q.py --lane cpu ...`) and **each step that draws on the graphics card says so**:
  `python tools\q.py phase "<step>" --lane gpu`. That step waits until nothing else running holds the card (a bake, Draft views,
  another job's gpu step), then holds it; the next step with `--lane cpu` (or without a lane) lets it go. Build, furnish and
  live-model steps are cpu. (Engine d6e6071; the waiting step says in its log for whom it waits.)
- **A job that says no step lane** stays in the lane it was queued in, as before - so a session that can't mark its steps splits
  the work: the build / furnish part as one job in the processor lane, the stills as a second job in the graphics lane set to
  follow it (`/api/queue/after`).
- **Every wait in a job has an end** (30 Nov, q3650: a stills step waited 80 minutes for a page that was gone, the graphics lane
  and all behind it held): a session's job never waits on something without a time limit.

## Decision, 30 Nov 2026: up to five jobs side by side in the Processor lane (Jano, with the processor at 30-50 % and 34 rebuilds waiting behind 3 running: "can't we run more jobs on CPU at the same time? ulitization currently is like 30-50%" - "yes")

Not built yet. Changes the 28 Nov "two or three processor jobs side by side ... where their real peaks fit".

- **The limit goes from 3 to 5** (`measured_slots`, default 3 in bakepanel.py; not set in machine\prefs.json). The memory still
  decides: a job starts only when its hold plus the spare fits.
- **The limit alone changes little:** seen 30 Nov 18:55, three jobs held 6.0 + 5.1 + 5.1 = 16 GB of 31 while using 3.2, 0.1 and
  1.5 GB - a fourth 5 GB hold doesn't fit beside them and the rest of the PC. So the all-flats rebuild lines (build, furnish, live
  model, F11, M7, scoped audit) and the other common chains say each step's memory (the rule above): a rebuild holds its 5 GB only
  in the step that needs it.
- **The processor is not the limit:** 8 cores / 16 threads, a Blender build or furnish uses one or two of them most of the time.
  If five side by side push it to 100 % for long and the Studio's own page turns slow, back to 4.
- A heavy job whose need is only estimated (never measured) stays one at a time, as now.
- Claude's guess, not measured: the waiting rebuilds finish in a bit over half the time.

## Decision, 30 Nov 2026: live lamps in Design (Jano: "can we add live artificial light in design view? same as we have live sun?" - to the two parts below: "ok")

Not built yet. Adds to "Design shows the draft: the plain live model while editing, the draft bake's light once it is current,
always with Live sun" (26 Nov).

- **Plain live model: the flat's lamps light the room in real time**, with an on / off switch in the Light tab. Each fixture
  (track heads, ceiling lights, pendants, the mirror's light, under-cabinet light, bedside and floor lamps) is a real light at
  its place, aimed as the fixture is; moving a lamp or a track head moves its light at once.
  - The limit, said to Jano: the sun is one light with one shadow, lamps are many - shadows only from the two or three lamps
    nearest the eye, no bounced light (a soft fill stands in). It shows where light falls, not the final mood.
  - With the sun wheel at night the lamps are what lights the room, as in the baked walk.
- **Baked light: a lamps dimmer.** Every bake since 27 Oct keeps the lamps as their own light layer (bake_flat.py's lamp pass,
  sf_<g>_lamp.jpg); the Light tab gets one dimmer over it (off - full), for Design's draft light and for Outputs. One layer for
  all lamps as now; a layer per group of lamps (so the track and the bedside lamps dim apart) only if he asks - it costs a bake
  pass each.
- This PC's card (Radeon 780M) decides how many live lamps and shadows are drawn; if the 3D view turns slow, fewer shadows first.

## Decision, 30 Nov 2026: no exterior in a flat's model (Jano, A11, the flat's own outside strip seen with the outside switched off: "shouldn't we remove this building part outside from our flat model and show there our exterior 3d model building?" - "can we delete this exterior part of the flat if it doesn't show anyway?" - "no. I meant to delete it. Exterior has no place in interior")

Not built yet. Follows 14 Nov (A11 note 26: "Why are you rebuilding this if it's already ready in Exterior model?"), when the
flat's IFC strip (group `ctx`) was only hidden once the outside had come.

- **A flat's model holds the interior only.** The strip of our own building round its windows (`ctx`: facade pieces, balcony
  slabs, the neighbouring wing) is no longer built into the flat, shown, baked as a group or exported
  (`flat_raw_ctx.glb`, the `lm_ctx` maps). The outside is the Exterior's model, everywhere - or nothing, when it is switched off.
- **The bake still needs our building's shade** (balcony slabs and walls round the windows shade the room and bounce light in):
  the flat's bake scene takes it from the Exterior's model (`flats\_export\selector\building.glb`, where it helps the neighbours
  too) as shadow casters only - never seen, never baked, never saved into the flat. Without that the light inside would change.
  This was Claude's condition, told to Jano; the way is the engine's.
- **What belongs to the flat stays:** its own windows, frames, glass, sills and reveals, its balcony's or loggia's floor and
  railing where the flat has one (walked on from inside) - the engine draws the line and says where it put it.
- **Before anything is deleted:** which pages still draw the strip (the published walks with the window-view pictures); each gets
  our building from the Exterior's model or its pictures first.
- Gain: one bake group and its maps less per flat, a smaller walk, and one building, not two that can disagree (the guard at
  A13's window, 30 Nov: the walk's frame and the Exterior's stood 10 cm apart).

## Blender pipeline (`flats\`)

**Since 20 Oct 2026 Zieger Mill runs in the common Walks Studio** (Jano: "go ahead with both switches"; plan
side-session-notes\local_1029c5d2-...\walks-engine-plan.md):
- The Studio program (bakepanel.py, walker.html, studio.html, bake_flat.py, post_flat.py, build_flat.py, build_ifc_flat.py,
  furnish_flat.py, flatlib.py, flatfurn.py, export_web.py, run_pipeline.ps1 ...) lives ONLY in
  `C:\Users\PC1\Documents\walks_engine` (local git, owned by the walks-engine session; README.md, CHANGES.md there). Engine
  changes go to that session; it makes them once for every project (Mudroňova runs in the same Studio). Where this file
  below names `flats\<engine file>`, read `walks_engine\<engine file>`.
- `blender_scene\` is the project folder: `Zieger Mill.walks` (the project file: port 8790, brand, features, paths,
  publish), `hooks.py` (publishing: r2publish.py / sitepublish.py as before), `brand\` (Google Sans + the logo for the TV
  screens and door plates). The flats, notes, params, recipes, bakes and exports stay in `flats\` (output_dir flats).
- ZM's old engine copies are in `flats\_engine_old\` (rollback only - never run or import them). `studio\plans\` is
  now `flats\_plans\`. The build_ / furnish_ / pano_ wrappers run the engine's recipes (`ENGINE = WALKS_ENGINE or
  walks_engine`); the standalone furnish_<flat>.py start with the engine's bootstrap; the gen_*.py write wrappers that way.
- Start: `blender_scene\Studio.cmd` or `Studio app.cmd` (one Studio program for both projects, each on its own port -
  8790 Zieger Mill, 8791 Mudroňova - with ONE bake queue for the computer; the other project's lines show greyed).
- Scripts started by hand find the project upwards from where they run (the .walks file) or from `WALKS_PROJECT`; trial
  builds: `WALKS_BUILD_OUT` / `WALKS_FURN_OUT` (the old `ZM_BUILD_OUT` / `ZM_FURN_OUT` still work).
- The exterior's scripts (bake_exterior.py, extsurround.py, extbake.py, ext_*.py, panorama_build.py) and the publishing
  scripts stay in `flats\` (they are Zieger Mill's); the selector session's files were not touched.

Each flat has:

- `<flat>_params.py`: geometry, doors, devices etc. Driven by the notes.
- `build_<flat>.py`: building shell. A32 and A25 use `build_flat.py`; BYT 01 uses `build_ifc_flat.py`, taken whole
  from the IFC.
- `furnish_<flat>.py`: furniture. Shared code is in `furnish_flat.py`, with `flatfurn.py` (furniture library) and
  `flatmats.py` (materials).
- Blend files: `<flat>\<flat>_arch.blend` and `<flat>\<flat>_furn.blend`.
- `bake_flat.py` and `post_flat.py` (Jano only), then `export_web.py`.

Running things:

- `run_flat.ps1 -flat X -what build|furn|all` does the model steps without baking.
- `run_pipeline.ps1 -flat X` runs build → furnish → bake → post → export. This is Jano's bake; started from the studio.
- `export_web.py flat=X` writes `flats\_export\X\` and `X_walk.zip`. The page template is `flats\studio\walker.html`
  (mobile controls: left thumb walks, right half looks). The A32 ⇄ A25 switch top right is off since 13 Oct
  (Jano: remove it from production; `export_web.py` `SWITCH = []`).
- Previews (no bake): `preview_flat.py -- flat=X quality=quick views=<json> pv=<dir>`.
- Live gloss (14 Oct, Jano: wood "like from 2005 video game", "no reflective surfaces"; then "make gloss default ... no
  button"): `gloss_flat.py` (blender -b <flat>\bake\bake_scene.blend --python gloss_flat.py -- flat=X; reads, never saves;
  ~8 min on CPU, less on the GPU) writes `<flat>\web\gloss\`: gloss.glb (the B_<group> meshes + normals, split by gloss class
  from material names: floor, wood, satin, ceramic, tile, blackgloss, screen, metal, mirror, leather, art, plastic, matte),
  probe_<i>.jpg (360° renders from flat.json's places + EXTRA rooms, box-projected), the wood's normal / roughness / diffuse
  maps at 1K, mirrors' rectangles, gloss.json (per class F0 / roughness / strength / detail - editable without Blender).
  walker.html loads gloss\gloss_glb.wasm instead of flat_glb.wasm when gloss\gloss.json exists (no button): baked picture +
  Fresnel x probe, wood grain detail + relief, glass and the TV picture reflect, mirrors are three.js Reflectors.
  A gloss belongs to one bake: bakepanel `gloss_stale` (web\flat.glb newer) -> 404 for gloss\ (plain bake), `gloss_soon` after
  each bake, `gloss_run` before a publish; export_web.py copies gloss\ only when fresh. A32 done; other flats: run it once.
  14 Oct evening: walker.html reads the baked picture with a B-spline (bicubic) filter where a light-map pixel is bigger
  than a screen pixel (`smoothBake`; Jano: "low resolution squares" close up); room probes blend over the last 30 cm of
  overlapping boxes, smaller rooms first (A32 note 167: a hard line where the entrance's box ended on the worktop). In the
  Studio `window.__walk` = { player, camera, smooth (gSmooth 0 = plain read, for comparing), scene }.
- Notes deleted in the Studio stay on disk as `{"deleted": true}` tombstones: skip them when scanning `<flat>\notes\`.
- Website common areas (15 Oct, Jano: "make published version ... common spaces walkable"): export_web.py writes a flat's
  entrance door into its flat.json as `exit` (bakepanel.exits), so on the website that door opens
  `../common/index.html?at=<flat>`; the common export carries `plates.json` (bakepanel.plates, price list at export time -
  re-export common after price changes); door links use `../<flat>/index.html` (R2 has no folder index: `/walk/a32/` is 404).
  The selector's way in (a button to /walk/common/index.html) is the selector session's.
- Trial builds (no bake, nothing real overwritten): `ZM_BUILD_OUT=<dir>` for `build_<flat>.py`, `ZM_FURN_OUT=<dir>` for
  `furnish_<flat>.py`; the bake pipeline rebuilds and refurnishes anyway, so params / script changes show at the next bake.
- Added 13 Oct (notes rounds): `flatmezz.build_L` - an L stair with winders for the IFC ateliers' timber mezzanines
  (MEZZ["stair"]["L"] = dict(low_n, low_going, winders); A29), no guard; `furnish_ifc_min.py` reads `WARDROBES` /
  `BEDS` from the params (A29); BYT 01's params have `FANS`, `ACS`, `HALL_TILES`, a 5th "sw2" (double switch) on
  `SWITCHES`; A32-only overrides in `a32_devices.py` (`ACS`, `VENT_AT`, `FANS`, `TOWEL_RAILS`, `PLANTS_AT`, `CEIL_BOXES` (lowered ceiling / bulkheads hiding the services' ducts, note 169),
`WARDROBE_H`) read by `furnish_flat.py`. Services geometry that needs a ceiling or lining must have it built in the flat too.
- Formwork concrete panels (A01 note 12, 15 Oct: "keep always the same size as in A32. In all flats"): 1.15 x 2.75 m everywhere,
  `flatmats.BOARD_PH` via `FM.board_ph(P)` (was half the storey: 1.30 m on 2NP/3NP, 2.575 on 4NP/5NP; A32-A34, BYT unchanged).
  Every build / furnish script - also a standalone `furnish_<flat>.py` - passes `FM.board_ph(P)`, never `(ZC - Z0) / 2`. The
  common areas' 1.465 m (build_ifc_flat.py CONC) is not a flat's and was left.
- A01 round 1 (15 Oct): `furnish_a01.py` is standalone (as A11 / A34); a two-seat sofa from S01 (cut + mirrored, `sofa2_prep`),
  an oak slat floor-to-ceiling room separator with planters (built in the script).
- A02 round 1 (17 Oct, notes 1-4): `furnish_a02.py` is standalone (was furnish_ifc_min). A33's east wall (tall units, grey counter, TV sideboard + TV, planters) is built as furnish_flat.py builds A32's on u 0 and then mirrored at object level about the centre line (as flatmirror.py; bake flips negative-determinant normals) - A02's east wall has A33's 44 cm corner pier, so A33's v values apply as they are. Bed on the bathroom block's south face, A01's sofa2 + coffee table on the west wall facing the TV, A01's LIGHTS mirrored (u -> 4.73 - u, ADJ_SPOTS). a02_params TV = None.
- 17 Oct evening notes: A01 43-49 (KITCHEN_REST_AT window + KITCHEN_REST_KIND door; kitchen2 wall dict single_to = one wall-cabinet door up to that width; TV_UNIT sideboard v range; PLANTS only P02 on the south pier; SEP_PLANT_ON_SOIL), A02 5 (SEPARATOR = (free end u, wall end u, v), mirrored when the wall is west), A10 11 (DESK in the south room corner), A11 8 (SOFA + COFFEE as A01), A32 176/181 (mep_model: ETA4 gone, ETA3 120 m3/h as a wall grille over bathroom 1 door, COWL over the riser shaft COWL_AT, EHA straight east; a32_devices: hall bulkhead removed, VENT_MORE grilles drawn by furnish_flat). A01 44 open: the swapped 3.01 m sofa does not fit between the separator and the south wall (2.60 m).
- Live sun (17 Oct, Jano: "try option #1 ... keep option to switch back ... alternative bake per flat + sun gizmo. Let's try on A32"): `flats\sunfree_bake.py` re-bakes ONLY the irradiance pass of `<flat>\bake\bake_scene.blend` with the sun hidden (fresh copies of the original materials - bake_flat's alpha pass leaves furn/plants wired to emission and sheer opaque), into `<flat>\bake_sunfree\`, never saving over the bake scene; `sunfree_post.py` denoises it like post_flat and writes `<flat>\web\sunfree\` (sf_<g>_lin.jpg log-encoded linear light x colour + emission, sf_<g>_alb.jpg, sf_<g>_nrm.jpg, sunfree.json with bounce_ref = median(normal irr / sun-free irr) - 1 and glb_bytes). Walker (Studio only): Sun button -> sun-path dome gizmo with a calendar ring round it (Jano: no half-year switch): drag the ring = the day (Dec wraps to Jan), drag in the dome = the time (the sun slides along that day's arc), wheel = the day, Baked light / Live sun; live = sun-free light toned in-page (agx_lut) + direct sun strength x colour / pi (measured: the bake's light is strength x cos / pi) with a 4096 shadow map + bounce scaled by the flat's glass area the sun reaches vs the baked sun. The sun is also in the sky (Live sun only): a disc + halo sprite 250 m out along the sun (inside the sky sphere, so walls, frames and nearby buildings hide it), and a screen-blended glare quad whose strength = the share of the disc the eye sees (a 32 px magenta probe render 12x a second; sheer curtains dim it) x how straight you look at it; the same quad draws a lens flare (6 ghosts on the sun-centre line, rainbow ring, starburst, streak) from ~50 deg off the sun. Default (Jano 17 Oct: "use it as a default for all flats"): the walker opens in Live sun once the flat is loaded when its sun-free bake is current (?light=baked forces the bake). Since 17 Oct evening (Jano: "any new bake I do in the studio from now on will automatically be sun-free") run_pipeline.ps1 runs SunFree after post: sunfree_bake.py auto=1 progress=1 (the groups this bake changed; reused groups keep their sun-free map when its source sig matches) + sunfree_post.py, steps sunfree.<g> / sunfree.post in the bake panel (flatprogress.plan_stages), a failure only logged; off with studio_prefs.json sunfree_after_bake false. The queue was stopped (only A03 and A32 have sun-free bakes from before). 19 Oct (Jano: "don't bake in background. I will bake on my own in the studio"): no sunfree_queue.py runs - sun-free maps come only from his Studio bakes. flats\sunfree_queue.py does every flat: one group per Blender run, waiting before each while run_pipeline.ps1 / bake_flat.py / post_flat.py run, resumes groups already baked from the current bake, then sunfree_post; status _sunfree_queue.json, log _sunfree_queue.log; runs once through the list (re-run after re-bakes). Live sun is disabled if flat.glb's size changed (re-bake -> re-run both scripts). 18 Oct: (1) the sky HDRI (kloofendal puresky) has its own sun (~48 deg up, fixed direction, E ~4.35 = as strong as the Sun lamp, about half the sky light): every bake had two suns. sunfree_bake.py clips the world environment at 10 (flatlib.sky_without_sun), records sky {dir, E, alt} in sunfree_meta/sunfree.json; the walker splits bounce_ref between the lamp and the sky sun by their lit glass. sunfree_queue.py treats a sunfree.json without sky as stale. (2) Sun panel: no Baked light / Live sun / The baked sun buttons - Live sun is simply on where current; Set as start writes <flat>/web/sunfree/start.json {day, H} via POST /api/sunstart (bakepanel - needs a Studio restart), the walker reads it at load. (3) Live sun + the outside: the street model loading after Live sun replaced the ctx strip's shader (white facade/railing) - loadOutside now clips the baked material (sunOf) and the sun material clips itself (keepMin/keepMax). (4) sofa2_prep: bmesh.ops.mirror keeps the winding, the mirrored half faced inwards (black in the bake) - reverse_faces on the mirror result (A01, A02, A11). Found while building it: in bake_flat.py the groups baked after furn's alpha pass (win, relief, sheer) bake with the furniture glowing white (A32: relief +26 %, sheer +41 %, win +4 %) - reported to Jano, not fixed (his script) - fixed 19 Oct with the sun-off change (bake_flat relinks each material's own shader after the alpha pass).
- Live sun on the website (19 Oct, Jano: "yes, live sun on the website"): sunUI runs on the published walkthroughs too - a round
  Sun button (#sunChip, under Measure; the Studio keeps its toolbar Sun), the panel in the visitor's language (sk/en, ST texts),
  no Set as start, no technical notes; phones (touch) load sf_<g>_*_m.jpg (half size, sunfree_post.py writes them from now on)
  and use a 2048 shadow map with 3x3 PCF (desktop 4096, 5x5); the shadows are drawn again only when the sun moves (the Studio
  also every 3 s). export_web.py copies web\sunfree\ + agx_lut.json only when sunfree.json is from this bake (glb_bytes) and
  has no sun of its own (sky clipped or sun_off) - else the page shows the bake; it warns when a sun-off bake has no sun-free maps.
  On 19 Oct only A11's maps qualify (the others' were made before the sky clip): the rest get Live sun with Jano's next bakes.
  Publishing (re-export + r2publish.py) is Jano's call.
- Studio layers (19 Oct, Jano: "our studio needs turning on/off layers ... We definitely need to be able to turn on/off furniture"):
  walker.html layersUI, Studio only - Layers in the toolbar: Furniture (furn + moved), Plants, Curtains (sheer), Windows and doors
  (win + glass), Outside (ctx + the street model), Services (the x-ray). A hidden part is out of pickables (notes, swap, measure)
  and its earlier visibility is kept (userData.layVis); remembered in localStorage layers.off. Baked shadows of hidden furniture
  stay in the light maps.
- Ported from the Mudroňova Studio (19 Oct, its port_note_mudronova_to_ZM_19oct.md): bakepanel _params cached per params
  file mtime (+ params-warm thread: quick swap / queue clicks); moves keep prev, Undo re-activates it; the walker's moveUI
  starts a piece from its baked move (no jump); gloss_flat.py lod / lm_texel per textured class, 2K colour, class deck, out=;
  the walker's grain detail in colour against the texture blurred to gLod; run_pipeline.ps1 Gloss (gloss_flat.py) as the
  last stage before ExportWeb (flatprogress "gloss"); the live-sun shadow map fitted to SF.box + 25 m (near 80 m up-sun);
  bake_flat.py SMOOTH_BENDS (20 deg, shell + ctx shaded smooth; 0 = off) and post_flat.py stitch_seams() (STITCH_SEAMS = False
  = off; on A32's shell it finds nothing to stitch); flatfurn.load_asset takes thick curves as meshes; furnswap prep flip_z
  (catalog item "prep", passed on by furncat).
- Swap preview (19 Oct, from the Mudroňova Studio): showGhost turns the candidate as furnswap.py does (its own width across, depth
  along; WIDE_CATS quarter turn at 1.3x) - before, a bed only 14.7 % deeper than wide showed turned 90 degrees.
- Bakes without the sun (19 Oct, Jano: "all the bakes from now on are baked without sun. Sun is added later and is realtime based on sun wheel"): bake_flat.py hides the Sun lamp and clips the sky photo's own sun (flatlib.sky_without_sun) unless studio_prefs.json "bake_sun": true, and writes <flat>\bake\bake_sun.json {sun_off, sun (the lamp's dir/strength/colour: the Live sun's reference), sky}; the first sun-off bake reuses no group baked with the sun. run_pipeline.ps1 SunFree then skips sunfree_bake.py (the bake IS the sun-free light) and runs sunfree_post.py straight on <flat>\bake (denoise to *_sfdn.exr, not post_flat's *_bdn4.exr; an old bake_sunfree\sunfree_meta.json is removed so it can't win); flatprogress shows only sunfree.post. With no sunny bake to compare, sunfree.json has sun_off true, bounce_ref null, esky (mean shell sky light over cov & albedo > 0.05) and aroom (2 UW VF + 2 (UW+VF)(ZC-Z0)); the walker's bounce = 0.35 x (strength x k / pi) x lit glass / (aroom x esky) - 0.35 matched to A32's measured bounce (esky 0.0848, aroom 216.9). So the normal web lightmaps (and ?light=baked) are sunless from now on, and the public website (no Live sun yet) shows flats without sun once re-baked/exported. Never bake in the background (Jano 19 Oct): flats get this when he bakes them in the Studio.
- Studio: `Studio.cmd` starts `bakepanel.py` on http://127.0.0.1:8790, local only (it runs hidden; starting
  `Studio.cmd` again replaces an older running copy).
- IFC flats' windows (10 Oct, A34 note 5 "the handle can't be on the glass. And I guess only one side will be openable";
  BYT 01 note 63), in `build_ifc_flat.py` / `flatwin.py`, for every IFC flat:
  - The IFC's own lever handles (its windows' "Kov" parts) are left out; they stood on our new glass.
  - A field crossed by the steel transom (the UPN proxy, < 0.35 m tall) is two fields, to the transom's faces.
  - A lower door field wider than 1.30 m (`flatwin.SPLIT`) is one sash and one fixed light. The sash is on the side
    where the IFC had its lowest lever, hinged at the outer jamb, with the handle by the middle. Upper fields stay fixed.
  - Per window: `SASH_HINGE` [dict(el, hinge "e"|"w"|...)] picks a closed sash's hinge side; `OPEN_SASH` without "us"
    swings only our flatwin sash (BYT 02 notes 31, 32, 38).
  - The door field's threshold runs the IFC frame's full depth (WINS "t"): at 9 cm it left a slot outside every
    balcony door, and the walk grid stopped there (BYT 01 note 62, 10 Oct).
- IFC wall joints (BYT 01 note 64, 10 Oct: blotchy strips Jano took for steel "transpiring"): where an IFC wall's end cap
  lies in another wall's face, the two faces bake as a strip. `IFC_CUT` [(key, axis, "min"|"max", model coord)] moves
  that end into the other wall (plain 12-triangle boxes). BYT 01 has 4, found by scanning its wall boxes for such caps;
  other IFC flats likely have them too.
- Atelier recipe (`build_flat.py` / `furnish_flat.py`, A23-A27, A32, A33), 10 Oct (A33 notes):
  - Kitchen track spots sit 3.5 cm past their lens (they were inside the head and lit nothing).
  - Decor on the TV sideboard stands past the TV's end; the living group (plants, coffee table, rug, ottoman) shifts by
    `DWIN` in the deeper copies; the nook's lights follow `VN2`.
  - Mirrored copies (`MIRROR`: A24, A26, A33) are built in A25's / A32's orientation, but their IFC context isn't
    mirrored: anything matched against the context (the IFC glass dropped from the balcony door) must use `UW - u`.
  - `gen_a32_copies.py` fits A32's hand-placed devices and the nook bathroom (B2_V1, B2_DOOR_V, a partition instead of
    A32's shaft boxes) to A33's walls; it reproduces the A33 files exactly, so change it and rerun, not `a33_params.py`.
- Common areas, 10 Oct (notes 16-22), all via `gen_common.py` (rerun it; it reproduces `common_params.py`):
  - The corridor door plates sit on the leaf (`FLAT_DOORS` moved 7.5 cm in).
  - Stair hall: 5 mm skins over the recessed west-wall piece (the line "still there"), and the 2nd floor's open joint filled.
  - D14's leaf turns whole (`OPEN_DOORS` with the leaf range); before, its stiles stayed standing.
  - The garage (1.PP) is a view-only volume behind door D26, with 8 lights.
  - Lifts and railings are brushed stainless (a node albedo), because the plain light-grey chrome baked as white paint.
  - 15 Oct (round 5, notes 28-35):
    - The flats' wooden front doors (leaf and frame) are in the flats' entrance-door finish `M_I_DoorEntrance`, the dark
      grey of furnish_flat's door unit inside (`build_ifc_flat.py`, common only).
    - Lifts: two leaves with a 10 mm joint per door. `furnish_common.py` adds, from `LIFT_*` in the params, on every stop:
      the rubber joint, a black floor display over each door (-1 basement, 1 ground, 2-6, Google Sans in brand orange) and
      a call panel on the pier between the lifts.
    - View-only volumes (not walked): the ground floor's double-height rooms 1.04 / 1.05 behind the 2nd-floor lobby's
      windows, the ground floor's south half behind them, and the basement corridor -1.04 behind D27.
    - Concrete fills (`FILLS`) close the trenches at window sills and door reveals. `scan_common.py` passes 2-3 write
      `common\patches2.json` (`ZM_SCAN_OUT`); a new pass into patches.json would drop the first pass's patches.
  - 15 Oct (round 6, notes 36-37): the garage is walkable.
    - D26 (double), D27 and D28 (solid) stand open. `OPEN_DOORS` takes a 5th item, the leaf's depth band, for doors
      without glass.
    - The whole basement is in volumes up to -0.30. Over the bands, -1.04 and -1.06 the ceiling is the ground floor slab
      (-0.48); only the courtyard part has the -1.10 slab.
    - Also in: the car ramp's first leg, seen only.
    - A "Garage" place.
  - 15 Oct (round 7, notes 38-42):
    - Only D26's east leaf is open (`how` "double_r"; "double_l" also exists).
    - The garage under SO 01B (-1.07, spaces 28-42) is walked to its stair room. `SO01B_EXTRA` adds the columns and end
      wall the IFC lacks there.
    - Seen only: stair room 2.06 behind D18 and SO 01B's hall to x 42.6 (as far as the IFC roofs it).
    - The roof round the housing is in, walkable through the open D35.
    - `WALK_BOX` x -8.7..70.9, y 0.2..28.9, about 10x the old walk grid.
  - 16 Oct (round 8, notes 44-47):
    - SO 01B's hall is in whole. `SO01B_EXTRA` adds its end wall and a flat roof past x 42.55; the IFC has neither.
    - The garage ramp: the IFC has only the OM01 retaining walls. `RAMP` in the params holds the cross-sections (from those
      walls, T-10.01). `furnish_common.py` builds a 20 cm concrete slab, -3.65 to -0.10, about 20 %, walkable.
    - The tender has no transport or signage part. The garage door DB is not in the IFC.
    - The corridor's three infilled openings are on the architect sheet (point 30).
  - 17 Oct (round 9, notes 48-52):
    - The railings (kind "rail") are black matte paint, `M_C_RailBlackMatte` (gloss: satin). The tender leaves the colour open
      (E.20). The lift doors' boxes take the lift frame's finish (HYDRANT `|43330|` -> `M_C_LiftSteel`), not a railing part's.
      The roof housing's "Ocel - konstrukční" posts are not rails: they keep `M_C_Chrome`.
    - `OPEN_DOORS` "double*": faces spanning the door's middle (the frame head's stop) stay in the frame. Before, a 1.9 m sliver
      stuck out at D21's head.
    - A narrow patch face (4.5 cm, 5 m tall) can bake dark (texels rebuilt from other islands). Cover it with a wide 2 mm skin
      (`SKIN51`, 4th floor west wall).
    - Corridor windows O28 (4NP) / O33 (5NP) run past the slab of the flat's mezzanine over the corridor, leaving an open slot.
      It is on the architect sheet (point 31).
- IFC flats' entrance door (Jano 15 Oct, "Front doors - keep gray"): the `IFC_KEEP` door gets kind `door_ent`, so its
  wooden leaf and frame are `M_I_DoorEntrance` in the shell and the context (`build_ifc_flat.py`).
  - Applies to A01-A22 (not A10), A28-A31, A34.
  - A19: the IFC puts its door (|70635|) a floor too high. `a19_params.py` has `IFC_MOVE` -5.48 m, `IFC_KEEP` and
    `OPENINGS` (the 4th floor wall had no opening, so before that a white wall stood in front of the moved door).
- Architect tab (Jano, 10 Oct: "non-PDF version in the Studio where I can update, add, remove the comments and then when
  final, export it to PDF"): `studio\architect.html` at `/architect`.
  - Every floor plan sheet of the drawing set, cut as in the PDF (`_architect\sheet\*.png` and `pages.json`, made by
    `make_pdf.py pages`), with the points of `_architect\notes.json`.
  - Add point, then click the spot. Drag a pin to move it. Titles and texts are edited in place in the PDF-like panel and
    saved as you type, one change at a time (`/api/architect/notes`). Delete renumbers the rest.
  - Export PDF runs `make_pdf.py` (Python 3.14, the one with pymupdf), so the PDF looks as before. Edits made in Acrobat
    are still read back: by each point's id (`/NM zm:<id>:spot|title|text` on its PDF comments), so renumbering is safe.
- Studio app (Jano, 10 Oct: "go to option 2, but keep current browser version as a backup"). `flats\Studio app.cmd`
  runs `studio_app\studio_app.py`, a window of its own (pywebview 5.4 on Edge WebView2) on the same helper.
  - The browser version, the phone over Tailscale and "Shared version" keep working, also at the same time.
  - It starts the helper as Studio.cmd does (with `--no-browser`). Closing the window stops the helper only if the app
    started it fresh and nothing runs; while a bake, upload or preview runs, it asks first (keep it in the tray, quit, or
    stay).
  - Tray: Open, Reload, Bake queue, Open in the browser, Quit.
  - Reload (10 Oct): F5 / Ctrl+R, and Ctrl+F5 / Ctrl+Shift+R past the cache. pywebview turns WebView2's browser keys off
    outside debug mode; the app turns them back on (`AreBrowserAcceleratorKeysEnabled`). The helper sends `no-store`, so
    a plain reload already picks up changed `studio\*.html`. Reloading never touches the helper or a bake.
  - Notifications from /api/queue: bake done / failed / stopped, website upload done / failed / GitHub login missing,
    the sleep / shutdown countdown.
  - Its own Python: `studio_app\.venv` (Python 3.12, `requirements.txt` pinned, made by `studio_app\setup.cmd`).
    Window data in `studio_app\webview`, a log in `studio_app\app_log.txt`. No Start menu entry, autostart or registry.
  - Layout (Jano, 9 Oct): the big switch top left is **Interior | Exterior**. The UI says "Exterior", not "Exteriér".
    - Interior: the flat picker, then the tabs Walk & notes, Bake (`/bake?part=interior`: the flat's quality,
      progress, previews) and Flats.
    - Exterior: the tabs 3D walk, 3D selector (both `/walk/exterior/?light=walk|selector`) and Bake
      (`/bake?part=exterior`: the exterior card only).
    - The bake queue window is shared by both sides.
    - The status pill follows the side; the "Shared version" link is interior only.
    - Remembered per browser: `studio.side`, `studio.tab.interior`, `studio.tab.exterior`.
  - Walk & notes: the latest bake, with review notes in `flats\<flat>\notes\`, API `/api/notes?flat=X`.
  - Exterior (8 Oct): `studio\exterior.html` at `/walk/exterior/`, a free-fly view of the selector's master model
    (`_export\selector\building.glb`, read only). Its notes are flat `exterior` (`flats\exterior\notes\`, same API and
    format); `pos` = glTF y-up coordinates of building.glb, `cam` = {x, y, z, yaw, pitch}.
    Its light is baked from Exterior → Bake (Jano starts it, as every bake). Two targets (`extbake.py`), each with
    its own quality and brightness:
    - 3D walk: the flats' sun and sky (kloofendal HDRI, SUN_DAY/SUN_HOUR of A32). Round the building it adds
      the street, the neighbours, trees, planting, cars and people (`extsurround.py`). These rebuild the layout of
      `build_scene.py` / `lib_traffic.py` from the same libraries; scene_v1.blend is never opened.
    - 3D selector: an even sky with no sun, small maps, the building alone.
    `bake_exterior.py -- target=walk|selector` writes `flats\exterior\<target>\`:
    - exterior.glb with a second UV set.
    - lm_*.jpg maps. kind "light" is multiplied with the model's colours; kind "colour" (street, neighbours) has the
      colour baked in.
    - trees lit per vertex.
    - beds.jpg: the planting seen from above.
    - sky.jpg.
    - Publishing (13 Oct, Jano: "yes"): extbake.ON_WEBSITE["selector"] = True - a 3D selector line with "After bake commit
      & push" goes to R2 (`r2publish.py selector-bake` -> walk/selector-bake/ on 3d.ziegermill.sk; bakepanel `_r2_publish`),
      not the website repo. r2publish needs boto3: bakepanel runs it with `flats\_publish\.venv\Scripts\python.exe` when that
      exists, else its own Python (which has no boto3 - the publish then fails with that message).
    - The master parts baked are named in bake_exterior.py GROUPS; exterior.json "parts" lists them (13 Oct). A new part
      of zm_master.py's building.glb must be added there, or a page that draws the bake instead of the model (the selector's
      version B) loses it - as HallBWindows, GroundFill and SiteMarks were (Jano, 13 Oct). SiteMarks stays live on purpose
      (paint on asphalt would go as a stacked face).
    - people\ cut-outs.
    - exterior.json.
    Test without baking: `-- dry=1 out=<dir>`, plus `shots=<dir>` for three quick renders.
    A target not baked yet shows the even light (its tab says "not baked"). On its own, the page keeps its light
    button.
    Commit & push for exterior lines: only targets a website page uses (`extbake.ON_WEBSITE`, both False for now).
    Until then the queue line's checkbox is off and greyed out, with the reason (`WHY_NOT`).
    - 9 Oct: the first 3D selector bake went up before this rule, as commit c9adeab (`public/walk/exterior/selector`,
      about 2 MB, unused).
    - Set the target True once the selector page or the published walkthroughs load
      `public/walk/exterior/<target>/`.
    When the selector rebuilds building.glb, the card says the bake is older than the model.
    The Studio's walker shows the 3D walk bake instead of the window panorama:
    - It uses `/api/outside?flat=X` (frame + CTX box).
    - The shared outside is cut away inside the flat and its CTX box. The flat's own ctx is kept only inside that box.
    - It is toned with `agx_lut.json`, using the flat's exposure and shadow lift.
    - The website export does not have it yet.
  - Bake: Interior → Bake has the quality per flat, progress and previews; Exterior → Bake has the exterior card.
    Their start buttons add lines to the bake queue.
  - Flats.
  - Bake queue window (9 Oct, Jano), in `studio.html`, bottom right on every tab; it can be made small.
    - It appears when a bake is started. While it is open, every start button says "Add to queue": Start bake, the
      brightness run, Exterior → Bake. Each line is a flat bake, a brightness run or an exterior target.
    - Lines run one at a time from the top. A flat line reads its quality settings, and an exterior line its target's
      quality, when the line starts.
    - Per line:
      - drag the handle (or press the arrow keys on it) to reorder the waiting lines;
      - "After bake commit & push" (see Publishing; the last choice is the default for new lines);
      - × removes the line. On the running line, × asks once ("Stop"), then stops the bake.
    - At the bottom: "When the bakes finish" (nothing / sleep / hibernate / shut down). It is a 2-minute countdown
      after the last line, waiting for uploads.
    - Close (×, only when nothing waits) clears the finished lines.
    - Pause (10 Oct, Jano: "ok, 1 and 2"), two buttons under the list; "Paused" in the window header and status pill:
      - ⏸ Pause the queue: the running line finishes, and nothing new starts until ▶ Resume (`studio_jobs.json`
        `paused`). "When the bakes finish" waits while lines wait.
      - ⏸ Pause this bake: `queue_pause` suspends the line's whole process tree (`NtSuspendProcess`: run_pipeline.ps1,
        its Blender, any step). The processes are kept on the line as [pid, creation time, name], so Resume works after a
        Studio restart and never resumes a reused pid.
      - While paused, the bake's `progress.json` carries `paused.at`, and the estimates (page, Bake tab, `_pct`) stop
        there. On Resume, the running stages' `start` shifts by the pause (written while still suspended), so the
        learned rates leave the pause out. `took` leaves `paused_total` out.
      - A paused bake keeps its graphics memory. A restart or shutdown loses it, and sleep may too. Its runner keeps
        holding the computer awake (run_pipeline.ps1's own SetThreadExecutionState).
      - Pausing between bake stages, so a bake survives a restart, is for later.
    - Server (`bakepanel.py`):
      - `studio_jobs.json` holds the `items` (id, kind bake|retone|exterior, flat|target, status, publish, pub).
      - Reading: `GET /api/queue`.
      - Changes: `POST /api/queue/add|remove|order|publish|clear`, plus `/api/after` and `/api/after/cancel`.
      - `/api/start`, `/api/stop` and `/api/exterior/start|stop` go through the queue.
      - The old Bake-tab queue card and the export / publish checkboxes are gone.
    - One GPU job at a time: a line waits for previews and for bakes started some other way.
  - Replies to notes are posted with a small script like `_stage28\r19r_reply.py` (PATCH reply + round, status done).
  - Conversations on notes (13 Oct, Jano: "reply to your notes ... when you ask additional questions, or when I disagree"):
    every notes view (walker.html, exterior.html, the live selector's selnotes.js) has Reply under Claude's answer.
    `data.thread` = [{by: "claude" | "user", text, at, round}]; `data.reply` stays Claude's latest answer and is shown
    after the thread while it isn't in it. Jano's reply sets status open. A note whose last entry is by "user" waits for
    an answer: answer with the same PATCH {reply, round, status} - the Studio server keeps the replaced reply in the thread.
  - Note tools, shared (19 Oct, Jano: "architect should be able to reply to my comments - we should implement new notes
    functionality (arrows, lines, pasting pictures, etc.) from Mudronova Session"): `flats\studio\notetools.js` (ES module,
    importmap "zm-notes" -> /studio/notetools.js; export_web.py rewrites it to ./notetools.js and copies the file).
    walker.html and exterior.html build their whole notes UI with `NT.createNotes(host)` (host = camera/picking/go-to-view);
    selnotes.js shows marks, photos and architect replies read only. Format (also for the architect review page /review on
    C:\ZM-WEB, session architect-review): data.marks [{k B.., type pin|arrow|line|poly, pos | a,b | pts, len, area, text, snap,
    reply?}], data.photos [{file <id>_ph<k>.jpg, at, url?}], data.still {file <id>_still.jpg, w, h}, thread[].by 'architect' (+name),
    thread entries' marks/photos lists. Deep links: ?note=<id> (Studio), ?nv=<base64url {v,flat,id,n,text,pos,cam,marks}>
    (anywhere, read only), &still=1 (&w=) -> window.__noteStill + postMessage {zmNoteStill}, saved as data.still in the Studio.
    Also #zmr= / #nv= (the same JSON in the fragment, + label, title), walker ?cam=x,z,feet,yaw,pitch (host.camKeys), and
    window.__walk = {ready, shot(w)} for architect-review's headless stills.
    Each listed note has Copy link (the website ?nv= link). bakepanel: POST /api/note-photo | note-photo-remove | note-still
    (nflat: flats and exterior), GET /note-photo/<flat>/<file> - these need a Studio restart. The marks header row is .mrow
    (timetrack.js puts its picker above the panel's first .row). Interface note for architect-review:
    side-session-notes\local_137a1f48...\walks-studio_note_tools_interface.md. Mudroňova gets every Studio feature too (Jano 19 Oct:
    "both studios should be synchronized"): port note port_note_notetools_from_ZM.md in its notes folder.
  - Time log (18 Oct, Jano: "Can't studio help me tracking where do I spend my time?" - to bill IFC errors and client
    changes when the Studio becomes a service). Local only, nothing is sent anywhere. Needs one Studio restart.
    - Heartbeat: bakepanel adds `studio\timetrack.js` to every page it serves (shell, walker, exterior, architect, bake,
      plans, flats, the live selector; never the published walkthroughs). The top window posts `POST /api/activity`
      {flat | exterior | selector | architect, tab, kind, note} every 30 s while visible + focused + used within 2 min;
      framed pages only tell the top window (no double counting). `timelog.py` appends to `flats\_timelog.jsonl`
      (t, flat, tab, kind, note, cat, client = studio app / browser / phone).
    - Counting: beats < 5 min apart are one session; the gap goes to the earlier beat. Category = the note being written or
      read (focus in a list item, the new-note panel, the highlighted note), else Architect tab = ifc_error, else the tab.
    - Note categories: `data.category` = design (default when missing) | ifc_error | client_change | studio_bug | other.
      Picker in the new-note panel and on each note in walker.html / exterior.html / selnotes.js (only where
      `window.zmCat` exists, i.e. in the Studio). Claude can set it with the same notes PATCH `{category}`; the Time view
      reads categories fresh, so past time moves with a later change. A category PATCH keeps `done_at`.
    - Time tab (interior, `studio\time.html`, `GET /api/time?from&to&est`): per day / week / flat / category, flat ×
      category, notes with the most time, sessions; "IFC errors · evidence" (ifc_error notes with Claude's rounds + the
      architect sheet's points) and "Possibly IFC errors" (uncategorised notes mentioning the IFC / architect, one-click
      category). CSV: `/api/time.csv` (; separated, decimal comma) and `?what=evidence`; in the Studio app's window (no
      downloads) `POST /api/time/export` saves it to Downloads.
    - Estimate (hatched, "estimate" in the CSV) for the time before the first beat: sittings from the notes' created /
      edited / your replies' times (gap ≤ 20 min, +5 min lead, +2 min tail), bake starts only inside a sitting (queued
      bakes start much later than the click), the architect sheet editor's points 10 min each. About 29 h for 4-18 Oct.
  - Furniture swaps (8 Oct): the walker's "Swap" button (studio only). Library `furnlib.py` (thumbnails
    `furnlib\thumbs\` by `furnlib_thumbs.py`); slot id = the furnish's object name (A32_Sofa ...). Requests in
    `flats\<flat>\notes\_swaps.json`; every furnish build applies the active ones (`furnswap.py`, called from
    `furnish_flat.py`) and writes `flats\<flat>\furn_slots.json`. They show in the walkthrough after Jano's bake.
    Trial furnish elsewhere: env `ZM_FURN_OUT=<dir>` (and `ZM_SWAPS=<file>`).
    - 9 Oct, everything we have. The library covers 26 kinds: also desk, nightstand, sideboard, shelving, wardrobe, TV,
      art, books, curtain, hanging plant, dining table, balcony set. The Studio works out a slot's item from its `src`,
      even before the next furnish build.
      - `swap_to=False` items (made to measure) are only what a swap starts from; they are never offered elsewhere.
      - `pick` "~end" matches a name ending.
    - Catalogue, `furncat.py`. The swap panel has the sources Library | Poly Haven | BlendKit free | BlendKit paid,
      with a search.
      - It lists pictures only (`GET /api/furncat`): Poly Haven from `catalog\ph_models.json`; BlendKit live from
        its public search, cached a day in `flats\furnlib\cache\`.
      - Picking a free one downloads it then: Poly Haven 1k .blend into `assets\models\<id>\`, BlendKit's 1K .blend
        into `assets\bk\x<id8>\`. It becomes a library item `phx_…` / `bkx_…` in `flats\furnlib\catalog_items.json`,
        and the next furnish build places it. Log: `flats\furnlib\download_log.txt`.
      - Picking a paid one only records it as "wanted": nothing is bought. Jano may take a ~€10 BlendKit month later;
        then the wanted ones download.
      - Fronts: seats from the backrest, the rest -y.
      - Related (11 Oct, Jano: "I want to see related assets so they can be combined"): BlendKit has no collections in
        its data, but each item carries `author_id`, `tags` and `brand` ("Designer : …" in its description). The Large
        view offers "More by <author>", the brand and a few telling tags.
        - The choice stays on from piece to piece (`author_id:<id>` or the word, added to the search).
        - "All kinds" adds `kind:all`, which `furncat` turns into "no category": the whole set, to look at only. Each
          one is picked in its own piece.
      - Not yet done: a real download plus a furnish trial with a catalogue model.
- Exterior bake light-map unwrap (9 Oct): the first real bakes were 94 % black. The model's loose triangles each became
  an island, and a fixed 3 px gap left them no room. Now it works like `bake_flat.py`: weld at 0.5 mm, smart project,
  pack with all faces selected, and narrow the gap (4, 2, 1, 0.5 px) while the islands keep 85 % of their size. The
  selector building map uses 39 %. Both targets need baking again.
- Exterior bake, second fix (9 Oct, after the 09:34 selector bake): the light is baked from both sides of every face and
  the lighter result is kept. SketchUp's reversed faces (about 1,400 m² on the building) looked into their own wall and
  baked black. The light stage takes twice as long, and the estimates know it. The empty texels between islands are
  filled with the neighbours' light (mask from the normal bake), so the mipmaps no longer pull black seams into edges.
  The Studio's 3D walk / 3D selector view now reloads when its target has a newer bake. Before, it kept showing the old
  bake until a page reload.
  - Not done: faces hidden inside walls, between floors and under objects still take about a third of the building's
    map. Dropping them would give the visible faces about 1.5× more texels.
- Exterior bake, third fix (9 Oct, after the 11:12 selector bake still had black stripes): about 10,000 faces lie
  within 2 mm of another face. Some are back to back (hall B's roof: top and underside in one place), some face the
  same way (reveals flat on frames). Each pair blocks its own light, so both baked black, and the page drew them
  flickering into stripes. `drop_stacked()` keeps the larger face of each pair. Pages draw the exterior double-sided,
  and the light is baked from both sides, so the one left stands for both. Only the bake's own copy changes, never the
  master model. Only a face lying wholly on the other one goes. A first try that also dropped partly covered faces
  left 790 m² of holes in the plaster and the zinc roof. Dry run (selector): 10,144 faces / 656 m² dropped on the
  building, 264 on the site. Sampling the old surface finds no holes beyond the check's own noise (about 13 m² of
  39,000).
- Exterior bake, fourth fix (9 Oct, the 18:21 selector bake still had black stripes): close up, they are hairline
  cracks between facade pieces and half-overlapping faces. Through them the page shows faces no light reaches, which
  bake black. Now texels under 2 % of the map's top light get the 80th percentile of the lit texels, so a crack reads
  as plaster. `exterior.html` makes window panes opaque in the baked views: dark with the sky's reflection (3D walk)
  or a flat grey-blue (3D selector). Otherwise the now-lit inner faces show behind the glass as pale patches. Tested
  on the 18:21 selector and 18:40 walk maps through a test proxy; needs a new bake of both targets.
- Exterior bake, fifth fix (9 Oct, the 18:58 selector bake: streaks on hall B's zinc roof): every m² got the same room
  in the light map, 15 cm a texel, but only 7,300 of the building's 38,400 m² can be seen from outside. The rest is
  floors, partitions and the inside of walls. Before the unwrap, each face is tested with 12 rays a side (glass stops
  them). Only faces that see the open sky are unwrapped and packed; the unseen ones all point at a strip at the map's
  right edge (u > 0.985) that gets the 80th percentile of the lit light. Dry run: about 11 cm a texel at 2048. Selector
  Final now uses 4096 for the building (about 5 cm), and walk Final was 4096 already. Light stage roughly 3× longer for
  selector Final.
- Exterior bake, sixth fix (9 Oct, the 21:04 Best selector bake: roof streaks, grey hairlines). Two causes:
  - A few badly scaled islands squeezed the rest. Every island is now averaged to the same texels per m² before
    packing (`average_islands_scale`). Hall B's roof (RoofB, RoofB_caps) also has its own map, "roof", last in the
    groups; `extbake.py` presets end with its size (selector Final 2048, Best 4096; walk Final 2048).
  - Dry run: building map 37 % used (was 17), roof 35 % (was 4 % on its own). Both about 3 cm a texel.
  - `exterior.html`: logarithmic depth buffer (panels millimetres apart flickered at distance), and `?cam=x,y,z,yaw,pitch`
    to open at a viewpoint (checking spots).
  - Hall B's long facade has no glass or frames in the master model (empty openings, white in even light). That's
    zm_master.py's model, owned by another session, so it isn't changed here.
- Exterior bake: progress writes retry for 2 s (a 3D walk bake died 29 min in when Windows refused to replace
  progress.json while the Studio was reading it). The final folder swap retries for 10 s, then copies the new files
  over the old ones.
- Exterior view: the mouse wheel flies forward and back where you look (Jano, 9 Oct): a notch is half a second at
  the set speed, ×4 with Shift. The speed is set with + / − only.
- Exterior view, Walk or Fly (Jano, 9 Oct): buttons in the speed box, or F. Walk keeps the eyes 1.65 m above what is
  underfoot (street, paving, terrace, roof). It steps up to 0.5 m; walls and glass stop you and you slide along them;
  trees and people don't. Moves go in steps of 20 cm at most. 1.5 m/s, + / − for 0.8–6, Shift ×2.5. "Street level"
  walks, the other views fly. Rays use three-mesh-bvh 0.8.3 (jsdelivr); without it, three.js's own rays (slower).
- Exterior swaps (Jano, 10 Oct: "add swap object functionality also to exterior, e.g. replace cars"). In the 3D walk
  bake's view, Swap → click a car, a street tree or a lamp → pick another one.
  - One shared surroundings model (16 Oct, Jano: "always use same models for all views ... it should move it everywhere"):
    `ext_surround_export.py` builds them exactly as the 3D walk bake does (`extsurround.build(parts=True)`: same seed,
    same swaps) and writes `flats\_export\selector\surround.glb` (Draco, page y-up like building.glb, ~4 MB; top-level
    groups Street, Neighbours, FarBlocks, Trees_street_1, Trees_street_2, Trees_lawn, Lamps, Cars; the trees share one
    mesh per kind, textures <= 1024 px) + `surround.json` (groups, each lamp's lens point, the swaps). The Studio re-runs it
    5 s after every exterior swap change (`bakepanel.surround_soon`). After changing extsurround.py's layout (a note that
    moves a lamp, a tree, a car), run it by hand: `blender -b --factory-startup --python ext_surround_export.py`. The
    selector session loads it in the selector's views (its night view's lamps).
  - The street is the 2025 easements plan's (17 Oct, Jano: "why can't you just draw the cycle path and all the streets
    according to this picture?"). extsurround `street()` draws `flats\_ref\panorama\plan_streets.json` (the selector
    session's trace: road / cycle / walk / grass shapes, model metres, later on top) in `STREET_EXT` (x -64..150, y -31..-12).
    - The road is at the model's level (-0.36, in the model's own `S_asphalt`). Cycle path, sidewalk and grass sit at
      -0.235 / -0.22 / -0.25 with walls down.
    - The plan's gaps are filled: narrow ones (up to 1.2 m) as kerb concrete at -0.21, wide ones as grass at -0.30.
    - Nothing is drawn where the site model has a surface (a BVH of SitePaving / SiteTerrain / GroundFill).
    - Dashed centre lines run on the road (outside the model's road) and on the cycle path.
    - `Plan.section(x)` gives the road, cycle and walk bands at any x. It places the street tree row (between road and
      cycle path), the cars (on the plan road's lanes, turned along it), and the people and cyclists (on the plan's
      sidewalk and cycle path).
    - The old strips (`street_old`) and the street planting bed (`BED_GONE`) are gone. Bed 0 still draws its random
      numbers.
    - `STREET_EXT` goes to surround.json as `street_ext`. The panorama keeps its ground and roads below it there
      (selector session).
    - Anything added to the layout draws its own random numbers, so the existing trees, cars, people and swap slots
      keep their places. The extension's 7 street trees use `Random(1201)`, its bed plants `Random(1202 + bed)`.
    - A far block that reaches the street is cut back after its random draws.
    - Street kit (4 Nov, Jano: BlendKit's "Realistic Unmodified Street Floor" on our sidewalks and kerbs, "reversible without
      errors"; then "switch - yes"): `extsurround.STREET_KIT` (on; `ZM_STREET_KIT=0` gives the old street, identical to the vertex;
      old script `flats\_bak\extsurround_1103_before_streetkit.py`).
      - From x −36 to 132 the south street is clean straight bands, fitted to `Plan.section` (`_kit_lines`, a knot every 10 m), instead
        of the traced pieces (`_kit_bands`). North to south:
        - the road kerb: separate stones, 1 m × 15 cm on edge, 15 cm over the road, rounded on the road side;
        - a lawn strip;
        - the cycle path between 10 cm edge stones, in green-dyed `clean_asphalt`;
        - a lawn strip;
        - the sidewalk between 10 cm edge stones.
      - The pavers are the model's Poly Haven sets (CC0, in `Library\assets\tex`): `patterned_brick_floor_03`, with its height map as
        the bump (`_relief`), and `concrete_layers_02` as kerb stone. The model's own geometry (a bent slab) is not used.
      - The lawn strips are `M_Grass`, so the bake's `lawn_split` gives them the lawn carpet.
      - Trees, lamps, cars and people are still placed from `Plan.section`; the street tree row stays off (`street_by_layer`).
      - Compass's model has no street along our south side: its ground ends at x ≈ −30.
      - Checked with a CPU dry run of the walk bake.
  - The invented neighbours are gone (17 Oct, Jano: "replace the 3D walk's invented neighbours with the real planned
    buildings").
    - extsurround no longer builds the block across the street, the glass tower, the brick block or the background
      blocks. The background blocks are drawn and dropped, so the random layout stays the same. `ZM_EXT_NEIGHBOURS=1`
      brings them back.
    - The panorama's `Planned` and `Buildings_low` stand there instead. exterior.html and walker.html show them only
      when the walk bake's `LM_context` is under 15 m high; an older bake still holds the 106 m tower.
    - surround.glb no longer has the Neighbours and FarBlocks groups.
- Night selector interiors: `flats\interiors_export.py` writes `_export\selector\interiors.glb` and `interiors.json` (16 Oct, Jano: "it
  should look like real interiors, only made much simpler ... stairs, mezzanines, furniture roughly visible").
  - Source: each flat's `<flat>_furn.blend`, read only.
  - What it keeps (17 Oct round, Jano: "this is not rough furniture. This is some nonsense inside"):
    - The shell: merged flat faces. No glass, railing bars, transom boxes (`SKIP_ARCH`), or wall faces that look straight
      at a window pane within 30 cm.
    - Furniture only by `KEEP_PIECES` (bed, sofa, tables, desk, kitchen, island, tall units, stairs, wardrobes,
      bookcases, shelves, TV unit, nightstands, ceiling boxes). Pieces up to 600 triangles stay as they are; a piece of
      4 or more parts becomes one box per part (more than 80 parts: one box); a big one is cut down to about 220
      triangles; anything else becomes a hull.
    - Loose bits under 0.05 m2 go.
  - What it leaves out: windows, context, fittings, lamps, plants, decor, chairs, doors, TVs, curtains, drapes, pieces
    under 45 cm, and anything outside the flat's plan (balconies).
  - Colour: shell triangles are split to 1.8 m or less. The flat's own Lights plus corner shading (14 ray casts per
    vertex, 1.4 m reach) go into COLOR_0, kept under 1.
  - `<flat>_back`: a backstop box round the shell, faces inward, material `M_InteriorBack` (one-sided). The main
    material `M_Interior` is double-sided.
  - The glb has one node per flat (a01..byt03), about 110k triangles, 1.6 MB. The selector session shows it at night,
    scaled by status.
  - 13 Nov (Jano: "I see opportunity in flat interiors"): exported without normals (the selector draws them unlit) and colour at 8 bits:
    2.44 MB -> 1.99 MB, with the newer furnishings now in (154,586 triangles). The 13 Nov copy before it is in that session's scratchpad.
  - Re-run it with `python interiors_export.py` after flats change. It caches per flat in `_export\interiors_cache` by
    the furn.blend's time; `force=1` redoes all.
- Swap size preview (17 Oct, Jano: "when swapping assets, is it possible to visually show their new sizes?").
  - In the walker's Swap panel, the piece shown in the large view or pointed at in the grid appears in the room as a
    blue box at its real size, next to the current piece's oak outline.
  - The box is placed by furnswap's rules: the category's fit, back to the nearer wall or centred, standing or hanging,
    its long side along the current piece's (for a near-square piece, along the nearest wall).
  - A caption gives both sizes and the differences in cm.
  - Sizes come from `furnlib.public()`: the thumbnails' measures (thumbs.json), a downloaded catalogue model's own, or
    the cars' (`CAR_DIMS`). Categories carry align / vert / fit.
  - BlendKit paid download queue (17 Oct, Jano: "if we haven't bought an asset yet, Swap to this button should be
    replaced by something like save to download queue").
    - In the Swap panel, a paid BlendKit model not bought yet (state not `ready`) offers "Save to download queue",
      also on a grid click. It is kept as `wanted` in furnlib\catalog_items.json, and no swap is made.
    - Once queued, the button says "In the download queue · remove" and takes it off again.
    - Endpoint: POST /api/furncat/queue {item, cat, remove}. Queued models download once there is a BlendKit plan;
      then they are swapped to like any other.
  - Swap anchor (17 Oct, Jano: "choose where to lock alignment relative to the original asset").
    - Control: "Keep in place", a 3×3 plan grid (wall side up: back / middle / front × left / middle / right as seen
      from the piece's front) and Floor / Top. The default is the category's rule.
    - Saved with the swap as `anchor` {f, s, v} (POST /api/swaps; `anchor_only` changes the active swap's anchor).
    - furnswap.swap_one places by it. In furnswap terms, left as seen from the front = min along `lv`.
    - furnswap.index records each slot's `front` (model x/y) in furn_slots.json for the page. Until a flat is furnished
      again, the page guesses: the side standing against a wall (a gap under 35 cm) is the back - a bed's head, a
      sofa's back - and the front is the other way. Only a piece free in the room faces by its short side. (17 Oct,
      Jano: "Bed should have top other than it is": the short-side rule took a bed's long side as its front.)
    - A near-square current piece gets the new piece's long side across its front.
  - Swap pins (17 Oct, Jano: "there should be indicator near it, that it's changed, until it's baked").
    - The walker shows a blue ⇄ pin over every piece with an active swap whose state is not `baked`. It's always on,
      in the Studio only. Failed swaps get a red pin.
    - Pointing at a pin shows a tooltip: the swap and its state (saved, in the model, downloading, wanted, failed).
    - The pins are rebuilt on every `/api/furnlib` load.
  - Move furniture, step 1 (17 Oct, Jano: "can we also build moving objects around? ... move around freely - take and
    place"). The walker has a Move button (Studio only) next to Swap.
    - Click a piece: its triangles are lifted out of `lm_furn` / `lm_plants` / `lm_sheer` (smallest piece box per
      triangle, as the swap pick) into a group pivoting at its footprint centre on its floor level. The piece follows
      the pointer on that level; R turns it 90°, Shift+R 15°. A click puts it down and saves it; Esc puts it back.
    - Saved in `notes\_moves.json` (bakepanel `move_save` / `move_cancel`, POST /api/moves and /api/moves/cancel). A
      move is the total turn `rot` (degrees, counter-clockwise from above, about the footprint centre) and shift
      `dx` / `dy` (model) from where the furnish puts the piece. A new move replaces the old one (status
      replaced / cancelled, `tu` = when).
    - furnswap `move_one` applies the moves after the swaps, about the piece's own footprint centre, and records them in
      furn_slots.json "moves".
    - /api/furnlib gives `moves` with their state and `move_base`: per piece, the move in force when the walkthrough was
      baked (what its geometry already shows). The page shows every piece whose wanted move differs from its base,
      moved; a blue ↔ pin marks it until baked.
    - Carrying: the piece follows the pointer on a level plane at the height it was grabbed (clamped to its floor
      +1.6 m).
    - Walls (17 Oct, Jano: "can collide with interior side of the wall", "can't go outside to exterior"): a piece may
      touch and overlap walls. Only its middle must stay over the flat's own floor (`inside`: a shell surface within
      0.6 m below its floor level +0.3). When pointed outside, it stops at the last point still inside (a binary
      search along the move).
    - Saved moves show after a reload: the preview waits until the flat's meshes are in.
  - Move furniture, step 2 (17 Oct): snapping and dimension lines.
    - Hold Ctrl while carrying to snap. The Move panel's "Snap point" grid (the piece from above, back up) chooses
      which part snaps; it is kept in localStorage `move.anchor`.
    - Per axis (its front axis, its side axis): a middle point centres the piece between the nearest things on both
      sides; a side point puts that side flush against the nearest thing.
    - Gaps are measured from its own faces outward (rays at 3 heights). A hit on a piece whose box overlaps the
      carried one is skipped (`castFree`).
    - Along the wall behind it (within 60 cm), window / door edges count as things too (`jambs`: rays into the wall
      every 5 cm at 1.2 m, ±3 m, cached).
    - Blue dimension lines with cm labels show the four gaps while carrying.
    - The piece's front: furn_slots `front` while it was never moved, else the side against a wall is its back (as the
      swap preview).
    - window.__walk.move = the Move module, for console checks.
    - The mouse button locks the pointer for looking around. While it is down, the carried piece does not follow, and
      the click puts it down at the click's own point. (17 Oct: it followed the screen's middle while locked, so a
      plant jumped behind the wall at the click.)
  - Sideways swaps (17 Oct, Jano: "auto-fix the sideways sofa swaps"): in furnswap `swap_one`, a new piece of a
    `WIDE_CATS` kind (sofa, sideboard, desk, tv, shelving, wardrobe) that comes out more than 1.3× deeper than wide is
    turned a quarter. A sofa is then turned by its backrest (`FF.seat_front` along the old front axis), so its back is
    where the old one's was.
- New flatfurn pieces (A01 notes 37–38, 17 Oct):
  - `shower_corner`: a square frameless corner shower. Two 8 mm glass walls, each a fixed pane plus a sliding pane on a
    black top track, meeting at an open corner entry; rain head, mixer, linear drain; floor-level tiled floor. It
    replaces the IFC's plastic quadrant shower.
  - `adjustable_spot`: a gimbal surface spot (canopy, fork, tilted head), for every light outside bathrooms where Jano
    wants adjustable spots.
  - A01 drops its IFC basin, washer and shower (`IFC_DROP` |58504| |58619| |58513|) for a vanity, BYT 01's Midea
    washer (bk xfff4a07c) and `shower_corner`.
- Kitchens: `flatfurn.kitchen2` has a `hob_oven` module (A01 note 21, 17 Oct): the hob over a built-in oven with a
  drawer below; it gets the hob and the hood cabinet like `hob`. A01's kitchen (a01_params `KMODS_N`, `KITCHEN_FILL`)
  has standard 60/80 cabinets, with the remainder to the window as a filler.
- Live gloss: the lifts' doors and frames use `M_C_LiftSteel`, a copy of the railings' `M_C_Chrome` (common note 43, 16 Oct).
  gloss_flat's `liftmetal` class gives them half the railings' "metal" strength (k 0.4).
  The common floor (`M_C_FloorXY`) has its own class, `concfloor`: half the "floor" strength (k 0.7, common note 49, 17 Oct).
  - The Bratislava panorama (16 Oct, the selector session's `panorama_build.py` -> `_export\selector\panorama.glb` +
    `.json` + `panorama_water.png`; Jano: "in all exterior models even during the day with lights turned off ... and in the
    view from the flats"): `exterior.html` and `walker.html` (Studio shared outside) load that same file - far nodes
    (`*_far`) in a scene of their own drawn first with the sky (camera near 200 / far 26000), the near ones in the page's
    scene, by day (dark glass, no lights), `Buildings_low` off (`exterior.html?pano_low=1` shows it; `?pano=0` none), the
    walk bake's made-up far blocks (`LM_far`) hidden. The flats' window panorama (website) gets the city from
    `pano_flat.py` (imports panorama.glb into the Cycles 360, FogExp2-like haze; `ZM_PANO_CITY=0` off, `ZM_PANO_OUT` a
    trial path) - only for flats whose `pano_<flat>.exr` is rendered again (the pipeline renders it on a first bake only).
    The panorama's trees (panorama.json `trees`, ~830 within 550 m): `studio\panotrees.js` (`panoTrees(THREE, trees,
    {detail, prep})`, the selector's instanced crowns / cones / trunks) - imported by exterior.html and walker.html.
  - Slots (`extsurround.py`): `Car_01`–`Car_08` one by one; `Trees_street_1` / `Trees_street_2` (every other street
    tree), `Trees_lawn` (by hall B) and `Lamps` (all lamps), by row.
  - Choices: the walk's own cars (3 bodies × 7 paints, a side-view picture each), its trees and lamp (`furnlib.py`,
    categories car / tree / street_lamp), or BlendKit free / paid (`furncat.py`; cars from its "standard" category,
    not the supercars). No Poly Haven here: its tree files hold several trees, and it has no street lamps.
  - Requests go to `flats\exterior\notes\_swaps.json` (`/api/extswaps`, saved like a flat's). The next 3D walk bake
    puts them in after the random layout, so nothing else moves. The bake then writes `flats\exterior\furn_slots.json`
    (slots, every object's box in page coordinates, the swaps applied).
  - For the 10 Oct 04:25 bake, that file came from `ext_layout.py` (the layout without a bake). Its check found
    every car and lamp box full of that bake's own geometry.
  - A model car: decimated to 30k faces (20 Oct, Jano: "simplify them"; repeated passes until within 10 %), its glass becomes the walk's car glass, and a length outside 2.4–7.5 m is
    scaled to 4.5 m. Its front is guessed along its length; "Turn it round" flips it.
  - A swap that can't be built (not downloaded, fails to load) is reported, and its slot keeps its own item.
- BYT 01 after the developer's visualisations (Jano, 9 Oct; his answers to suggestions 1–20). Pieces in `flatviz.py`;
  `furnish_byt01.py` and `byt01_params.py`.
  - Kitchen: same cabinets and appliances, charcoal base and tall units, white handleless wall cabinets, black
    pull-down mixer (`kitchen2` style `tap='pulldown'`). The island stays oak, with no hob and no stools (Jano: a hob
    on the island is impractical).
  - Wall: the party wall behind the kitchen in white-painted brick to the ceiling, with a grey brick splashback.
    `flatviz.brick` takes the relief from the normal map. Brick panels are built unrotated, because box projection
    reads the object's own axes and a rotated panel showed streaks.
  - Island: a linear black pendant over it; the cone pendants stay over the table.
  - Dining: light stone top on the oak pedestals (`dining_table_oval(top=)`), taupe chairs on oak legs, gypsophila
    and six place settings.
  - Living: cognac leather (Jano's own swap: "Cognac leather sofa, cushions"), leather pouf with throw and tablet,
    bent-glass coffee table with three books, grey wool rug.
  - TV wall: walnut console with a stone top and a soundbar, a tripod speaker. Jano: the TV moved to the living
    room's north wall under the gallery (v 5.05, west of the 6.04 door), as in the visualisations. The sofa faces it
    with its back 1.3 m from the south glass, with the coffee table, rug, pouf and chandelier between them.
  - The cognac sofa keeps 4 of its 9 cushions (Jano: "max 3-4"): furnlib item `keep_pillows=4`,
    `furnswap.keep_pillows`, which keeps the cushions at the two ends.
  - Later the same evening:
    - TV 85" (1.90 × 1.09 m).
    - Upper exterior blinds pulled up: `IFC_TRIM_BELOW` lifts 7 Obj0003 proxies to their top 20 cm. The lower bands
      in front of the gallery slab stay.
    - Stair as A32's: 12 mm plate treads between 12 mm stringers whose tops run 5 cm over the nosings, a slim black
      handrail on the 6.04 wall, `lm_scale` 2.
    - A second, half-drawn sheer at the study window.
    - Oak skirting 60 × 12 mm (`skirting()` in `furnish_byt01.py`): along the floor's open edges wherever a wall
      stands behind them, not at glass, frames, steel or tiles. 76.8 m.
  - Lights and plants: branch chandelier (126 lit discs, the Heracleum look); the pachira in a stone pot at the
    corner window; the tall calathea (bk P03) by the TV in place of a rubber plant.
  - Curtains: full-height sheers on the south piers, one at the study window.
  - Floor: oak chevron (`FLOOR = ("chevron", 0.60, 0.10)`, `flatviz.chevron_floor`; `build_ifc_flat.py` knows it too).
  - Stair: open risers, and, to try, no railing on its open side (IFC_DROP: SR020 |88785| and 48 railing parts;
    `STAIR_TREADS` and `STAIR_Y` in params). Not legal: STN 73 4130 wants a railing, so this is for the look only.
  - The 14 × 14 cm steel column at the stair foot (|91366|) is in the IFC, from floor to roof. Below the gallery it
    sits inside the wall of 6.04 (note 54).
  - Backups of the previous scripts and models are in that session's scratchpad. Previews: `byt01\viz_check`.
    Needs Jano's bake.
- Walkthrough floor plan map (Jano, 9 Oct, Studio and website): `walker.html` bottom left shows the flat's floor plan
  with a pin and a view cone. In a flat with an upper level (ZM more than 1 m above Z0) the mezzanine plan shows when
  you are up there. "Hide" / "Floor plan" is remembered per browser.
  - Data: `flatplan.py` takes the Flats tab plans (`studio\plans`, calibrated in `levels.json`). The Studio serves
    `/walk/<flat>/plan.json` and `plan_<key>.jpg`; `export_web.py` writes them next to `flat.json` (website).
  - The website gets the whole floor's plan image (about 250 KB each, the architect's tender drawing), cropped only on
    screen.
  - Since 11 Oct (Jano: "show always only floor I am on, in case of lofts"; "use generated marketing plans here, the
    outline version, if not available use this as fallback"), `walkplan.py` (Blender, on `<flat>_furn.blend`) makes the
    map's own images per flat: `walkplan_<floor|mezz>.jpg` (~25 KB, the map's box at 60 px/m) and `walkplan.json`.
    - Source: the marketing outline plan (`_marketing\<flat>\plan_<level>_line.png`, region in DXF metres) where there
      is one, else the drawing.
    - The upper level is blanked wherever down-rays from 1 m over the gallery floor reach the lower level first
      (furniture ignored, stairs kept). The blanked area is shrunk by 25 cm, so drawing walls never get bitten.
    - `flatplan.plan_for` (re-read per request) serves these as keys `<flat>_walk_<level>`. When they're missing or older
      than a new marketing plan, it starts `walkplan.py` in the background (`walkplan.lock`, at most every 15 min per
      flat; log `log_walkplan.txt`). The map's box now reaches the nook over the corridor (`VN2`).
  - **Designing services for another flat: follow `flats\_mep_pilot\GUIDELINES.md`** (sources, data model, routing
    rules incl. "nothing in the air" = `mep_model.floating()` 0, per-trade rules, switching / radenie, process, options
    for wiring on concrete). Jano's A32 notes 140-154 shaped it.
  - Services x-ray (11 Oct, Jano: "add the x-ray view with services to the Studio 3D walk"): Studio only. For a flat
    with `flats\_mep_pilot\<flat>_services.glb` (A32 so far; served as `/walk/<flat>/services.glb`), a "Services"
    button in the tools row (key I) ghosts the flat and draws the routes in trade colours, with a filter per trade and
    for fixtures. The trade colours in walker.html copy `mep_model.TRADES`. The note "Rozpočtový pilot, nie projekt.
    Trasy sú schematické." stays.
    - Building risers in every flat's x-ray: `_mep_pilot\make_risers.py` -> `building_risers.glb/.json` (48 risers from
      the tender DXFs' TZB layers, outer sizes from their blocks), model metres, served as `/walk/<flat>/risers.glb` and
      placed by the flat's frame; drawn a darker shade of the trade. "All" switch; "Building risers" checkbox.
      - What they are, from the 2023 building-permit set (DSP): `G:\...\_Scale - esencia\_Konanie\Stavebne povolenie\
        04_Expedícia\E_DOKUMENTÁCIA STAVEBNÝCH OBJEKTOV\SO 01 OBJEKT ZIEGEROV MLYN\` (E01.3 power, E01.4 low voltage,
        E01.5 plumbing ZT-01..08, E01.6 heating UK-01..08; vector PDFs, some DWG). Its flat layout is older: only sizes,
        rules and the collectors are used. Waste 75/110/125 = DN70 kitchen / DN100 WC / DN125 rainwater; the tender's 7
        "voda" risers are 4x heat pump TČ1/TČ2, circulation, hot water, cold water (ZT-04 / UK-04); 10 heating = ÚK.
      - Waste collectors: ZT-02's KG networks (in the ground under 1.NP, not under the 1.PP ceiling), fitted to the
        tender plan (`risers_fit.png`), 1.5 % fall to the west outlet. Water / heating run under the 1.NP ceiling to
        the tender's technical room 1.06.
    - While x-ray is on, the shared outside (street, people, other flats) and the flat's ctx strip are hidden.
    - Neighbouring flats (12 Oct): `_mep_pilot\make_neighbours.py` -> `building_units.json` (units_dxf + rooms_dxf, model
      metres), served as `/walk/<flat>/neighbours.json`; the walker shows units next to this one (shared wall or across the
      corridor; same floor and the floors right above / below): outline, wet rooms (colour key in the panel; no labels in the model since 13 Oct), their `<id>_services.glb` placed
      by their frame. One switch for all, one per flat.
  - Exterior → 3D selector tab: since 13 Oct (Jano: "leave only version B and remove version A") "Live (B)" =
    `/walk/selector/index.html?hybrid=1` (reloads after a new 3D selector bake) and "Baked + notes"; A and the A | B view
    (studio\selcompare.html, now unused) are gone from the tab. Notes in the live view can be edited (Edit) since 13 Oct.
    16 Oct (Jano: "will you put the prototype in the Studio?"): a third choice, "Night" = `/walk/selector/index.html?night=1&demo=1`
    (the selector session's night prototype: no daylight bake, windows lit by status, demo status mix; same notes layer).
    Before (12 Oct): "Live (A)" (default) shows the live selector page `flats\_export\selector\`
    (written by build_selector.py - the selector session's; served read only as `/walk/selector/`), "Baked + notes" the
    baked `/walk/exterior/?light=selector` view with the exterior notes. `/api/units` in the Studio (13 Oct, bakepanel
    `units()`): the website's /api/units read through (60 s), offline cennik.sql in the same shape - the cards show the
    real size, price and status. In the live / A | B view the notes bar sits top right, under the Live (A) | A | B
    switch; the Bake queue stays bottom right but goes small while a flat card is open (not remembered) and the card
    stands above its bar (studio.html adds `html.zmq #card { bottom: 72px }` to the served page).
    - Notes in the live view: bakepanel adds `studio\selnotes.js` to the served index.html (Studio only); it uses the
      page's `window.__selector` hook (scene = building.glb's glTF space, the same as the baked exterior view) and keeps
      the exterior notes (flat "exterior", /api/notes) - one set of notes for both views.
    - "A | B" (12 Oct, Jano: "I want to try that hybrid bake ... side by side"): `studio\selcompare.html`, two selector
      pages with one camera (the side touched leads). B = the selector session's hybrid page (`?hybrid=1`: live sun +
      the 3D selector bake's sky-only light maps, flats\exterior\selector\). Needs a fresh selector bake (Jano starts it).
    - Power cables: lighting circuits (and switch legs) dashed, paler yellow, own filter (`mep_power_light`,
      make_glb.py); sockets / appliances solid.
    - Switching (11 Oct): `_mep_pilot\a32_switching.json` = groups {name, lights, switches}; 1 switch plain (č. 1),
      2 two-way (č. 6), more = intermediate (č. 7), a switch in 2 groups = double (č. 5). Each switch: one cable up the
      wall to the ceiling and across to the nearest light (`mep_model.leg`), cores 1 + per group 1 / 2 travellers ->
      CYKY-O 2x/3x/4x1,5; a double switch's other group gets a CYKY-J 3x1,5 link. Lights' feed stays C1/C2.
      `make_glb.py` also writes `a32_services.json` (switches + lights in page coords, switching, legs, cable schedule).
    - In the walk (x-ray): switch labels "S3 · what it switches" (constant screen size), "Edit switching": click a
      switch, then its lights; "+ Group" (double), "+ Switch" (two-way), Save -> POST `/api/switching` writes the json
      and reruns make_glb.py in `_mep_pilot\.venv` (bakepanel `switching_save`). S9 (balcony L18) was added (assumed).
    - Waste branches have a fall (`mep_model.fall`): 2 % for DN40/50, 1.5 % for DN110.
- Coordinates: model = IFC/DXF metres + `IFC_OFFSET (-32.933, -10.241, -0.18)`.
  - DXF plans (`_ref\dxf\E*.dxf`) are in mm.
  - A note's `pos` is `[u, height above Z0, v]`.
