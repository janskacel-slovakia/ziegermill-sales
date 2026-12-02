# Engine handoff (common Studio engine session) - written 1 Dec 2026, pick up after the weekly reset (Wed 2 Dec, 10:00)

Jano 30 Nov: credits near the limit - the 3D selector first, no new features unless he asks. Repo C:\Users\PC1\Documents\walks_engine
(main; patch walks_engine_wt_place too, cmp; studio.html main only). Commit locally, never push. Heavy jobs via tools\q.py.

## What I own
The common engine: auditkit.py (the furnish standard: E1/E2 sockets, F12-F18, I5 track), flatfurn.py (kitchen2, _tall_col F18),
realcol.py (F18 real oven + microwave, Cabinet set 005), build_ifc_flat.py, bake_flat.py, live_flat.py, bakepanel.py (Studio helper,
queue), studio\walker.html / studio.html, tools\flat_inventory.py (the furnish audit). Engine requests from the flats' sessions come here.

## Running / queued lines
- q4052: the 3D selector's layered dusk Draft (this PC), after the selector's rebuild q4051 (needs= its job) - Jano's yes. The selector
  session runs its judge after it. Next dusk bakes: the selector session asks; queue like q4052 (tools/dusk_layers.py quality=draft
  needs=<job>, gpu, 8 GB, after <id>).
- q3585: A06's RunPod Draft - HELD. Release only when A06 is refurnished with tonight's code AND note 18 is answered with stills at its pins.
- The 26 E2-regression refurnishes (q3952-q3977) and A10 / A12's (q3939, q3949) have run. Check their audits for "builder_noops"
  (B: "builder found no ...") and for E2 "two singles" in each _tmp_aXX_std30\furnish.log.

## Uncommitted work
None in the engine (last commits 74bd354, a87467f, 7975c96). machine\night_25nov_tools\mirror_test\point_still.py has an old local
change - not mine to commit blindly; look before.

## Open items, in priority order
1. I5 tracks still missing where the flat lists no main-room ceiling lights (A16-A34 mostly) and in A31 - 7975c96's code did not work in
   scratchpad\i5late\: A31 "no kitchen, dining table or sofa" even at the save (check PX vs names); A16 / A25 the ceiling ray over the
   line's middle hit something low (2.56 m), then 21/31 points "no ceiling" - take the highest hit along the line / per point.
2. A19 (Jano): "shorter track only where there is a ceiling" - cut the line to the part under a ceiling (no suspended track); now it
   refuses the whole line.
3. F13 (A14): an end panel still at A14_Kitchen's east end (x 2.22) against the party wall A14_Shell - probe what stands past the end.
4. Live lamps on by default (Jano: "leave them switched on in studio and also in bakes"): walker.html LAMPS_DEV is behind ?lamps=1 until
   a clean still - look at machine\stills\a02_strip_*.png (8 shadowing spots), then flip the default, commit.
5. "No exterior in a flat's model" (pipeline.md decision, 30 Nov): switches WALKS_NO_CTX (build) / WALKS_EXT_SHADE (bake), OFF. A11
   scratch build fine; its Draft bake (scratch project scratchpad\a11bake\scratch.walks, noctx\a11_bake.cmd + fix_paths.py) baked the
   ceiling black - fix a87467f (building.glb cut 35 cm round the flat) untested: re-bake A11 (Jano's yes covered this test) and compare
   (noctx\a11_cmp.cmd; A11's last real bake is 10 Nov - may need a fresh bake with the strip for a fair compare). Then a full rebuild +
   bake round, post_flat to drop flat_raw_ctx / lm_ctx.
6. Bake prep reuse (Jano: "yes, unless there is hidden cost"): reuse unchanged groups' mesh prep as the light maps do - first check a
   stale prep when a change isn't detected, and the disk for cached meshes. And A19's bake prep ran 1 h+ (normally ~2.5 min) - find why.
7. A12: bed-zone light asked of Jano as A12 note 46 (a short separate rail) - build on his answer. A12 F12: west run 15 mm short of the
   TV unit (v 0.419).
8. Still from before: A11 F17 floor retake, A10 accent retake; notes A07 10, A09 25, A10 62, A08 15 (answer only with stills at the pins).

## Tonight's commits (for reference)
11dabf9 I5 door-light line + F13 upper panels; ee81568 I5 colour / aimed heads, F13 open ends, F14 one piece, F18 + realcol, guard move,
live lamps (gated), ctx clip; 2e59b2a F13 ends= / box test, realcol oven door, I5 levels, E1/E2 levels (regression, fixed in 7975c96);
1df1fd9 the bed wash's fork on; 3fcf4a4 selector baked/layers route + "Baked (test)"; 7975c96 E2 regression, builder_noops, F13 rays,
accent largest bed, SpotP, I5 fallbacks; a87467f EXT_SHADE cut; 74bd354 Spálňa.
