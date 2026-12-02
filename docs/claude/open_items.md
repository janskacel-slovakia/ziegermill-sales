# Open items and recent history

Moved out of CLAUDE.md on 25 Nov 2026.

  5NP 14.57–19.72, 6NP 20.05–25.55.

## Open items

- **Brainstorming session's hand-over (1 Dec 2026, before it was cleared to save the weekly limit).** The session is Jano's
  brainstorming partner (the agreed exception to "he talks to the Master only"): think, ask, propose in 3 lines; once he says yes,
  write the decision down - furnishing standards into `flats\SALES_AUDIT.md` with the date and his words, Studio / bake decisions
  into `docs\claude\pipeline.md` above "Blender pipeline", coming tasks here - then tell the Master Session in one message. It
  queues and builds nothing itself (one exception, on the Master's ask: `flats\_guard_versions\`, a scratch job the Master queued).
  - Written 29 Nov - 1 Dec, all in those files: SALES_AUDIT E1 wet zones, E2 mirror sockets, F12 the floor (glued vinyl), F13
    between two cabinets and the wall cabinets' end panel, F14 splashback / one accent / bathroom tiles wait, F15 peephole, F16 no
    filler strip, F18 oven + side-opening microwave, I5 the light track (matt grey, its line takes in the lights beside it, every
    head has something to light); pipeline.md: memory release, steps say their memory, five processor jobs, batch furnish audit,
    live lamps in Design, no exterior in a flat's model.
  - Still open, with the Master: (1) A13 note 21's guard - Jano keeps the present glass guard ("stay with the current model");
    proposed, not yet put to him: move the guard back onto the walk's frame in all 16 windows (the tender's window table: the
    glass guard is part of the window). (2) Whether the downloaded BlendKit full kitchens hold an oven and a side-opening microwave
    for F18. (3) Points for the architect seen on the way: the balcony railing's bar gap (E.20: 90 mm pitch, max 100; the ČSN
    summaries give 80 mm clear in homes) and the guard's height over a window threshold; A10's point 41 is sharpened and marked
    important. (4) `flats\_guard_versions\` (script, scratch blend, 12 stills, facts.json) can be deleted once he has no more use for it.
  - Not verified, said so to him: STN 74 3305's own text (only trade summaries of ČSN 74 3305), installed prices in Slovakia.
- Sharper wood on the furniture: parked (Jano, 30 Nov 2026, after the neighbours' pre-rendered walk: "no, let it be for now").
  If taken up again: the light stays baked, the grain comes from a small repeating texture laid over it (a second UV set in the
  GLB, the viewer's shader), tried in A01 first with stills and size compared; not a bigger furniture map (A01's is 2560 px, 2 MB).
- Technical list for the website (Jano, 29 Nov 2026: "I will want you to prepare technical list for the website later"): the
  flats' standard of finishes and equipment, in Slovak, not started - he will ask for it. Collect its facts as they are decided.
  Not in the standard (30 Nov: "we will not provide kitchens" - kitchens, their splashback and wall panels in the walks are a
  suggestion only). Bathroom tiles are in it but not picked yet ("let's wait until we pick real tiles for bathroom and then we
  will rework based on it") - when picked, the walks' bathrooms are reworked to them (SALES_AUDIT.md F14).
  Known so far: floors glued-down vinyl planks ("write down glued vinyl"; flats\SALES_AUDIT.md F12), white skirting and doors
  (F12), a socket on each side of the bathroom's mirror (E2, 30 Nov), entrance doors with a peephole (F15, 30 Nov), hidden fresh-air inlets on the windows (below), underfloor heating with a manifold behind a tiled access panel
  (pipeline.md, 28 Nov).

- For the architect / designers (Jano passes them on; collected 28 Nov 2026):
  - Gallery showers in A21, A22 and A28 are 5.1 / 5.6 / 7.2 m from the nearest waste stack, and the 130 mm floor can't take the
    run. Is there a riser the tender doesn't draw? (Studio notes A21 #2, A22 #2, A28 #5.)
  - Water risers: the tender draws one central shaft. The DSP 2023 also had bathroom risers V2-V10; we model them in the existing
    linings (`_mep_pilot\dsp_water_risers_28nov.md`). The plumbing designer should confirm.
  - Air inlets: the window table and the bill of quantities list "integrovaný vetrací systém" on every window type. Correct it to
    one window per bedroom / living room: the hidden kind (slot on top of the frame), humidity-controlled, sound-damped on the
    street sides (Jano, 28 Nov).
  - Bathroom switch and mirror sockets outside the wet zones (0.60 m from a tub; a closed shower enclosure itself; 1.20 m from the head
    on a shower's open side - corrected 30 Nov, STN 33 2000-7-701) and the fan control (SALES_AUDIT E1 / E2 / H5): for the electrician to confirm.

- Exterior audits (Jano, 27 Nov 2026: "yes, build them both"; walks-engine builds, the "3D selector and Exterior" session fixes the
  city model; design: Fable's exterior_audits_recommendation.md). Render audit: what is seen from walk paths / selector / windows,
  fixes itself, one exterior audit note (Claude's). Realism audit (lamps, signs, markings, seating ...): NEVER places anything
  automatically - one Studio note per recommendation for Jano. The tender drawings mostly lack street furniture ("most of the street
  is not there"), so OSM / city data / street photos and rules weigh more. Order: after the RunPod views batch, bed cloth, dashed lines.

- Ribbon usage review (Jano, 26 Nov 2026: "can you track how I use the ribbon? ... after some time recommend changes ... rearrange later
  the ribbons"): the Studio logs his own ribbon / toolbar / queue clicks locally (walks_engine `machine/ui_usage.jsonl`, summary
  `tools/ui_usage.py`). Around 10 Dec 2026 the Master Session reviews it and proposes a rearranged ribbon (frequent tools forward,
  never-used ones folded away) for Jano's OK.

- West neighbour's facade from photos (24 Nov, Jano: "is it possible to export the photos from there and give them to you to process?"): his 64
  RealityScan phone photos are in `flats\_ref\sused_facade\photos\`. RealityScan 2.2 desktop runs headless (`-headless ... -align -mergeComponents
  -exportXMPForSelectedComponent -exportSparsePointCloud`, through the Studio queue): 56 of 64 photos in one model (`rs_work2\`; 1, 2, 40-43, 63, 64
  not connected). Its model and texture steps need an NVIDIA card (none here). `ortho_walls.py` (geo .venv) fits the two walls to the sparse cloud
  and lays the photos on them: `ortho\wall_A.jpg`, `wall_B.jpg` (1.43 cm a pixel), `placement.json` (metres from the corner of ZBGIS 7348062 /
  7345141 = the hall by our garage ramp; 2.854 m per RealityScan unit, +-1.2 %). The
  model bends ~8 deg at the corner. Not on the building in the master yet (walks-engine's geo).
  - Cars and shadows (Jano: "take sunlit version"; "yes, the photos can be sent there"): `even_light.py` brings sun and shade to one colour (fine on
    wall B, patchy on wall A's pier shadows); masking the cars by the 3D points wipes the doors behind them (off). Final pictures `wall_A_ai.jpg` /
    `wall_B_ai.jpg` = Nano Banana 2.1 through Figma Weave (his free account, 13 credits a 4K picture, 124 of 150 left on 24 Nov). The upload widget
    doesn't show here: `weave_upload_asset` gives a token, the file goes up with `curl -H "Authorization: Bearer <token>" -F file=@...`. Every run
    needs his Approve. The AI kept wall A in place but redrew wall B's hall 3 m wider with a 9th window; `fix_ai_B.py` moves it back (Jano: "Keep
    this result"). Feed it the untouched photo picture, not the light-evened one (wall A went in that way and came back true).
  - On the model since 24 Nov (the engine's `geo_facade_photos.py` + `facade_photos.json` in the master: tile L0 -1151_-2567, nodes `fphoto_west_A` /
    `fphoto_west_B`; the picture lies flat on the wall and the wall keeps the model's height). The pictures and their placement are the 3D selector and
    Exterior session's. Jano on the first stills (his marks: `jano_marks_1124\`): "the stripe close the the roof is not ok. part of the building is
    missing. why? stripe in the center is not ok" - Exterior notes 139-141, the pilaster question 142.
    - Measured (`model_profile.py` -> `ortho\fit\model_profile.json`, from the selector's copy of the tile): the model's walls are taller than the
      photographed ones (hall gable +0.45 m, wings +0.3..0.7 m, end wall +0.1..0.35 m; cause not found - the tile's ground at the wall's foot is right)
      and the model's hall is as wide as its roof (ZBGIS outlines are eaves: 41.57-71.77 m along the wall, the real wall 42.15-71.3). So the picture's
      roof edge, the sky over it and what stands beside the hall's corners landed on the walls. Told the engine session (its walls / roof plan).
    - `fit_walls.py` (geo venv python, ~1 min) -> `ortho\fit\wall_A.jpg`, `wall_B.jpg`, `placement.json`, `preview_*.jpg` / `before_*.jpg`: each picture
      laid again in the model's measures - piece by piece along the wall (wings, hall between the model's ends), column by column up the wall (as
      photographed up to over the windows, the plain band above stretched to the model's top, the roof edge at its own size right under the roof;
      the right gable slope's board is the left one's mirrored - the AI's was broken in two). Each picture covers its whole face (B 0-112.3 m, A 54.6-0).
    - INVENTED stretches (placement.json `invented`; until Jano re-shoots): wall B 0-16.5 m and 85.5-112.3 m (the wing's own plaster, its windows
      copied), wall A 0-3.75 m (plain; the real end wall starts 3.3 m back from wall B's line) and 44.5-54.6 m (drawn white-painted brick, barred window,
      sectional door after photos 40, 63, 64). The unconnected photos (1, 2, 40-43, 63, 64) show parts of those ends but can't be placed to measure.
    - The hall's three pilasters are real (paler paint, ~10 cm proud): drawn straight in the photographed tone with a lit and a shaded edge;
      `ZM_PILASTERS=off` paints them out (only above the windows for the centre one).
    - After a change: `fit_walls.py`, then the engine's `geo_facade_photos.py project=<.walks> placement=<ortho\fit\placement.json>
      ids=7348062,7345141 name=west ground=136.29` + `geo_master_build.py project=<.walks>` (walks_engine\geo, geo venv python; the engine
      session, 24 Nov: this session may queue these two itself for the west walls), then the selector's copy and stills
      (`_selector_test\sbrun.py ..\_export free neighbour neighbour_cams.json`). `ground=136.29` (engine commit 6674afb): one ground level
      for both footprints - without it the hall's part of a picture sat 8 cm higher than the wings' (each footprint used its own ground).
    - On the model since 24 Nov 18:57 (master) / 19:16 (selector's copy); seen in the Exterior at note 141's view and in the selector's copy:
      `flats\_selector_test\stills\neighbour_fit\` (the six `*_master.jpg`, `before_after_left_wing.jpg`, `before_after_hall.jpg`; before:
      `stills\neighbour\`). Notes 139-141 answered (done), 142 (should the pilasters show at all?) open. Left: a thin strip of the picture's
      ground shows at the right wing's foot where the terrain dips.
    - The city copy by hand: `python selector_build.py city` (24 Nov; under the build's lock). `selector_city.py` run alone at 19:04 collided
      with the Studio's own selector build: that one found the far pictures half made and put every layer and tile in whole (55 MB page, same
      look) - `selector_city.py` as a script now goes through `selector_build.py city`. Old scripts `flats\_bak\selector_build_1124_before_city_arg.py`,
      `selector_city_1124_before_lock.py`.
    - CORRECTED 24 Nov evening (Jano's eight corner photos, `corner_photos_1124\` = photos 26-32, 49-55 of his 64, all aligned): the model's
      walls were right, the first pictures were short. In RealityScan's model the left wing (0-33 m from the corner) stands on its own plane,
      turned 6.5 deg, up to 3.4 m behind the plane `ortho_walls.py` laid everything on: the first 16.5 m fell out of the picture ("part of the
      building is missing") and 16.5-25.3 m came out 15 % too small. The pictures' zero was also 0.3-0.4 m above the street in front of the hall.
      - `ortho_corner.py [ground=0.655] [cams=...]` -> `ortho\corner\wing.jpg` (+ one picture per camera, `wing.json`): the wing on its own
        plane (a line fitted to its cloud points, the corner where it meets wall A's plane), 1.427 cm a pixel. True measures: gutter top 4.8 m
        (model 4.72), the lower wing's 4.05 (model 4.28); windows 1.55 x 2.45 m; from the corner: pier, street plate, frosted window 2.0-3.5 m,
        pilaster, the bricked-up opening 5.7-9.9 with the double door 6.0-7.9, pilaster, window 12.3-13.9, pilaster, window 17.5-19.0,
        pilaster, the block-filled opening 21.35-24.9 with the small door, the wing's end 25.3.
      - `corner_clean.py` -> `ortho\corner\wing_clean.jpg`: even light (the wall is one paint: picture / paint colour = the light, carried
        across windows and pipes, divided out), the wall's foot under the cars' line made (no photo sees it), windows / small door / plate drawn
        to measure (no logos, no lettering), pilasters' relief drawn.
      - `fit_walls.py` uses it for wall B's first 25.3 m and lays wall A's picture 3.3 m nearer the corner (the "end" at 3.3 m in it is the
        real corner). Invented now: wall B 85.5-112.3 m, wall A 41.2-54.6 m. `to_master.cmd` (queue it) = the engine's two commands + the
        selector's copy. Old script `flats\_bak\fit_walls_1124_before_wing.py`.
      - On the model since 24 Nov 19:38 (master) / 19:47 (selector's copy, cut, 25 MB a day view); seen in the Exterior at note 140's view
        and in the selector's copy: `flats\_selector_test\stills\neighbour_corner\` (six `*_master.jpg`, `before_after_left_wing.jpg`).
        Notes 139 and 140 answered again (139's first cause was wrong). The sign post on the pier is left out (above the model's wall).
      - The far end the same way (Jano's far_01..09 = photos 9..3 and 2, 1; `far_end_photos_1124\`): `ortho_corner.py name=right al0=72.5
        al1=87 off0=-1.2 off1=0.4 cams=00051,00020,00018,00023 origin=80 A0=70 A1=96 ground=0.70` (the wing to ~90 m, reliable) and
        `name=far al0=85 al1=94.5 off0=3.3 off1=5.0 zlo=1.2 zhi=3.6 cams=00029,00009,00006,00025 scale=8.16 origin=90 A0=74 A1=106 ground=1.119`
        - RealityScan solved those four far cameras as a small model of its own (2.9 x smaller, 4 m off the rest); laid on its own plane at
        8.16 m a unit and moved +3.07 m along, -0.17 m in height it agrees with the reliable part to 2 cm (two small windows and the barred one).
        `right_clean.py` -> `ortho\corner\right_clean.jpg` (71.5-112.3 m; `right_src.jpg` = the photos joined, as taken): garage door with wicket
        73.1-75.45, ladder 77, glazed door 79.2-80.4, small windows 81.1 / 84.8 / 86.4, barred 89.4, the big garage door 92.8-95.6 in its grey
        surround, downpipe 97.8, wide frosted window 100.1-101.6, the paler end block from 102.4 (tall window, upper window over a grey steel
        door - read off far_02 / far_08, which never joined the model), gutter top 3.9 m (model 4.0). Climbers, the pole, the cable, bin and
        stickers left out. THE BUILDING ENDS AT ABOUT 108.1 m in the photos; the footprint runs to 112.3 m: the last 4.2 m are plain wall (invented).
      - The hall's two side walls over the wings' roofs (Jano: "same blue as the rest"; they were the master's dark wall type): plain painted
        pictures with a dark eave board, `ortho\fit\hall\` (their own placement: `ids=7345141 name=westhall`, so the wings' walls on the same
        lines cannot take them; the right one's line runs back to front so the wall's outside is on its left). In `to_master.cmd`.
      - The end wall at the corner against Jano's seven photos (`end_wall_corner_photos_1124\`): three tall windows between the gate and the
        corner, the frosted one nearest the corner, pilasters between, the grey box by the pier, a flat black parapet with the cable tray - all
        in wall A's picture already; what was wrong was only its place (3.3 m too far from the corner, fixed 19:38). The pier's extra height
        and its post cannot show (the model's wall ends at the roof).
      - Both ends and the hall's side walls on the model since 24 Nov 20:14 (master) / 20:22 (selector's copy, cut): stills
        `flats\_selector_test\stills\neighbour_ends\` (eight `*_master.jpg` incl. `D_endwall_corner`, `E_hall_side`;
        `before_after_left_wing.jpg`, `before_after_right_wing.jpg`). Notes 140 answered again, 143 (the end wall at the corner) and 144
        (the hall's side) made and answered. In the selector's day view the hall's left side wall lies in shade from the south-west and
        reads dark blue; from the west it is light blue.
      - Windows for the evening (24 Nov, Jano: "create windows on correct places, so in the evening they can glow"): `window_masks.py`
        (run by `fit_walls.py` at its end; `share=` / `ZM_LIT_SHARE`, default a third) -> `ortho\fit\wall_X_lit.jpg` (an emissive picture:
        black, the lit panes in warm light - a viewer adds it x its lit-window level), `wall_X_panes.png` (R weight, G window number, B pane),
        `preview_evening_X.jpg`, and in placement.json per wall `lit`, `panes`, `windows` [{id, kind, a0, a1, h0, h1, w, lit}]. 30 windows on
        wall B (10 lit), 4 on wall A (1 lit); glazed panes only. The corner and right wings' places come from their own pictures' measures,
        the lower wing, hall and end wall were read off the fitted pictures (re-read them if those pictures are remade). The engine takes
        `lit` (its commit bfa697b: geo_facade_photos copies it as `<name>_lit.jpg`, the tile's photo material carries extras "lit", citytiles
        adds it x cityLit, geo_web_set carries a 2048 px copy, geo_city_blend uses it as emission in a dusk render; `panes` / `windows` are
        read by nothing). On the model since 24 Nov 20:56: evening stills `flats\_selector_test\stills\neighbour_evening\` (six views,
        `sbrun.py ..\_export free neighbour_evening neighbour_cams_ev.json "&night=1"`), by day unchanged (`stills\neighbour_day_after_lit\`).
        The glow was weak because the photo walls stay nearly day-bright at dusk: the engine's `photoNight` (citytiles option, commit
        b59dcb2: the photo walls' colour x this at full evening level) is passed by the page as `PHOTO_NIGHT` 0.4 (`?photonight=`); 0.60 /
        0.45 / 0.35 tried (`stills\neighbour_evening\photonight_compare.jpg`: wall (66, 92, 126) -> (46, 71, 102) at 0.45, panes ~(144, 119,
        100)) - a mild gain; the engine gives the walks and the Exterior 0.4 too. The website got 0.45 with the 21:19 upload. The lit picture
        was made brighter afterwards (window_masks.py; in with the next `to_master.cmd`). The Exterior's evening not checked (no Exterior view
        was open). Exterior note 145 (open: how many / which lit).
      - Real windows (24 Nov, Jano: "can you make real windows on the blue building at the place where they are drawn by the scan?"; "garage
        doors should at least be sunken, not at facade level. As in reality") - PROTOTYPE ONLY so far, Jano judges it before anything is built:
        `flats\_selector_test\proto_windows.js` (run in the page by `freecam.mjs` `FREECAM_INJECT`; `proto_windows.cmd`, cams `proto_cams.json`):
        two windows (the corner wing's tall one, one of the hall's upper row) and the hall's garage door built at run time - the picture cut
        out (alphaMap + alphaTest on the fphoto material), a 12 cm reveal, white frame with the photographed division, opaque glass (the page's
        own, dusk: emissive), the door's picture on a face 20 cm back with a grey reveal. Stills `stills\proto_windows_day\` / `_dusk\`.
        Agreed with the engine session for the real thing (it builds its side after Jano's OK): per wall `"cut": "wall_X_cut.png"` (white wall,
        black opening, the picture's UV; read like "lit": alpha test 0.5 in the pages, see-through in the renders) and ONE ready model for the
        building in the landmark form (as the chimney; the project names it): nodes `lm_frame`, `lm_reveal`, `lm_glass` (the pages' glass via
        setGlassEnv), `lm_glass_lit` (the same glass + emission of its COLOR_0 x cityLit). Every opening must be closed by an opaque pane /
        face (the tile has no inner faces, but its walls draw from both sides and the roof only from above). "lit" may go where "cut" is.
        First test to Jano 22:10 (`stills\proto_windows_day\proto_beside_photos.jpg`, Exterior note 147). His reply: "windows should be more
        sunken in the wall. at least 20cm? also can you make the roof ladders real? some windows have steel grilles. Can it be 3D according to
        the photos? The roof ends with rain gutter, which hangs over the wall and on selected places flows down underground on the facade. Can
        it also be 3D?" -> round 2, still prototype: `proto_windows.js` DEPTH 0.20 + a small barred window, `proto_details.js` (the caged
        roof ladder at 77.3 m with its downpipe, 12 m of half-round gutter on rafter ends with a downpipe on the corner wing, a gutter on dark
        brackets at the far end, the window's bars; the painted twins covered by a painted skin 1 cm proud - the real thing repaints the
        picture); `proto2.cmd`, cams `proto2_cams.json`, stills `stills\proto2_day\` / `proto2_dusk\`. After Jano's OK: one detail model for
        the building (windows, doors, ladders, grilles, gutters, downpipes), its triangle count and MB said first if over ~1 MB.
        Round 2 ran 22:28: sheet `stills\proto2_day\proto2_beside_photos.jpg` (note 147 updated, open: is this the look; curtains behind the
        glass or plain). The test pieces: 3 windows + the door 222 triangles, ladder + 2 gutters (23 m) + 2 downpipes + bars 1,136. Estimate
        for the whole building: ~6,500 triangles, ~0.1 MB as Draco. Known in the test: the stand-in skins are paler than the wall, the rafter
        ends too bright, the glass plain.
      - (FIXED 22:18: `engine_metres` B 1.00526 x - 0.037, A 1.00262 x - 0.016 -> placement along0 / along1 -0.037..112.853 and 54.727..-0.016,
        `frame_length_m` = the picture's own length for the windows' rects; on the rebuilt tile the picture's place is within 3.2 cm of the
        wall's on B and 0.8 cm on A, and B takes its picture over the full 112.3 m. Stills `stills\neighbour_ends2\`. The brighter lit panes
        went in with it.) Found 24 Nov 21:50 with the prototype's first stills: the engine lays a picture in ITS metres along the wall, which are
        ~0.5 % longer than the frame's (the tile's own positions, which model_profile.py and the pictures use): on wall B the picture's
        place s (u x 112.3) = ~1.0047 x frame along (+0.03 m at 12 m, +0.21 at 47, +0.28 at 60, ~0.5 m at the far end). So the pictures sit
        up to half a metre short along the wall (the hall's edges 15-27 cm off the model's corners, the last 0.4 m cut off). Fix on this side:
        model_profile.py fits `s = k x along + c` per wall from the tile's fphoto UVs and fit_walls.py writes placement along0_m = c,
        along1_m = k x length + c (wall A reversed), so the picture's ends meet the wall's ends. Until then anything placed by picture metres
        (the real windows) must go through the wall's own UV (proto_windows.js does: `pictureMetres`).
      - BUILT 24 Nov 22:45 after Jano's go ("1 yes fine, just rain collector is missing on top, 2 windows are ok now": plain glass, the gutter
        a real trough), not in the master yet (waits for the engine's "cut" + lm_glass* + the landmark's registration):
        - `neighbour_spec.py`: the one list (windows with kind / glass / bars, glazed doors, sunken doors, gutters, downpipes, ladders, what is
          erased from wall B's picture) in the pictures' own metres. `fit_walls.py` calls its `repaint_B` (the painted ladders, downpipes and
          the gutter bands out; `ZM_TWINS=1` keeps them).
        - `neighbour_details.py` (geo venv python, after fit_walls.py) -> `flats\_surroundings\landmarks\neighbour_west_details.glb` (landmark
          form, corner_jtsk [-575125, -1283382], 6,792 triangles, 80 KB; nodes lm_frame, lm_reveal, lm_glass, lm_glass_lit, lm_bars, lm_door,
          lm_zinc, lm_rafter, lm_rust), `ortho\fit\wall_X_cut.png` (+ "cut" in placement.json, "lit" removed) and `details.json`. 34 windows
          (11 lit, the same ones window_masks.py chose), 5 sunken doors (the leaf's picture as vertex colours in 0.5 m x 12 cm cells), 2 ladders,
          5 grilles, 3 gutters (half-round trough 13 cm, rim 3 cm under the roof's edge, 10-23 cm out, on rafter ends / brackets, a funnel outlet
          and an offset bend at each of the 7 downpipes). Every place comes from the tile's own wall face and picture mapping (`Wall`).
        - `to_master.cmd` now starts with `geo_master_landmarks.py only=neighbour_west_details`.
        - Not in it: the hall's own eaves (no gutter seen in the photos), curtains (Jano: plain glass), the pier's sign post.
        - After the first preview (24 Nov 23:00): zinc `b4b8bb` metallic 0.1 (at 0.4 without an environment the gutter and downpipes drew
          near-black; Jano's photos show light galvanised grey), rafter ends `33231a`, the trough 15 cm (R 0.075, centre 17.5 cm out). Old script
          `flats\_bak\neighbour_details_1124_before_zinc.py`. Beside Jano's photos: `_selector_test\stills\gutter_beside_photo.jpg`
          (`beside_photo.py`). Exterior notes 147 and 144 answered (done).
        - Preview before it is on the model: `_selector_test\make_preview_details.py` -> `preview_details.js` (the glb, the repainted pictures
          and the cut masks embedded; placed by the chimney landmark's affine shifted to the details' corner), run by `details_preview.cmd`
          (queue, 5 GB; FREECAM_INJECT) -> `stills\details_day\`, `details_dusk\` (cams `details_cams.json` = the 8 neighbour views + 4 close-ups).
        - freecam.mjs's `_master` stills redraw the sun's shadow map after hiding the layers (24 Nov; it changed nothing in these views).
        - 25 Nov: the engine's parts are in (walks_engine 58b596a: "cut" masks cut the fphoto faces in the tile build; citytiles draws
          lm_glass / lm_glass_lit; the master's landmarks.json has `neighbour_west_details`, no building_ids, clear_r 0). `to_master.cmd`
          ran 10:59-11:07 (4 L0 tiles). A landmark shows in a project only once `Zieger Mill.walks` surroundings.master.landmarks names
          it AND `geo_project_view.py project=<.walks>` has written view.json again (then geo_web_set sees a new source): named 25 Nov
          12:10 (old file `Zieger Mill.walks.before_neighbour_details_25nov`); `_selector_test\real_stills.cmd` runs the view step, the
          city copy and the stills (`stills\real_day\`, `real_dusk\`). In the selector's copy since 25 Nov ~12:57
          (`city\web\lm_neighbour_west_details.glb`): windows, sunken doors, gutters, downpipes, ladders and grilles show by day, the 11
          lit windows glow at dusk; the Exterior at note 145 (`stills\real_exterior\note145_live.jpg`, live light, the master in grey).
          Not uploaded.
        - The hall's left side wall reads dark navy in `B0_whole_master.jpg` / `E_hall_side_master.jpg` (checked 24 Nov, `hallside_probe.js`):
          its picture is the hall front's blue (154, 188, 216), nothing stands in front of it, its winding faces out; the day view's sun
          (page dir 0.25, 0.64, 0.73: over the viewer's shoulder) lies behind it from the south-east, so it is in its own shade and gets only
          the hemisphere light. From the west (`D_endwall_corner`) it reads light blue; in the evening it faces the afterglow and reads blue-grey.
      - Not done: the lower wing (25.3-41.6 m) and the hall are still the first, AI-cleaned pictures: they sit ~0.3 m low on the wall (their
        zero was above the street) and the band over their windows is stretched instead. Their own-plane pictures could be made the same way.
      - 24 Nov 20:00: Jano's "upload the chimney" (relayed by the Master Session) - `r2publish.py selector` was refused by this session's
        permission check (a publish on a relayed approval). Dry run then: 849 files, 67 to upload (39.0 MB), 1 to delete - everything local since
        13 Nov would go with it. Not uploaded from here.
      - PUBLISHED 24 Nov 21:19 by the Master Session on Jano's typed "run it": 853 files, 71 uploaded (39.2 MB), 1 deleted. One look at the live
        page at 21:25 (built-in browser): our building, the city, the far picture, a card (Ateliér 27 with price and plan), landmarks
        chimney_matador and flues_steel loaded, the neighbour's four photo walls and both `_lit.jpg` in; level "full". Stills
        `flats\_selector_test\stills\upload_1124_live\live_first_view.jpg`, `live_card.jpg`. It went up with the page's photoNight 0.45 (the
        evening darkening of the photo walls) before that strength had been looked at in a still.
    - The engine leaves the tile's wall heights as they are (the lidar roof's edge; lower walls would need a roof plan for the two footprints,
      geo_roof_plans.py - on its list only if Jano still marks the roof line).
- Started 24 Nov (Jano: "Can we do it now?"; both asked of walks-engine: live draft bakes behind a Settings switch that is OFF
  until Jano turns it on, and the detail rule before baking). Was parked to Wed 25 Nov 2026 10:00 (Jano, 22 Nov: "park coding of this to Wednesday 10AM when weekly limits reset"): live draft
  bakes. After a change, the Studio bakes the changed group in draft in the background whenever the GPU is free, and the walk shows a
  progress bar on the piece being baked. Measured on A01's 22 Nov draft: the furniture group is ~5 min (light 1.3, the other passes
  ~2.5, denoise 1.1), plus ~7 min prep / build / furnish and gloss 3.3. The HQ window views (40 min) render only when what they see
  outside changes (hqviews.py signature), not for furniture. This is walks-engine's code; it needs Jano's rule change for background
  bakes.
- Same day (Jano, 22 Nov: "why do we have to go by trial and error to know where to put more detail ... I would expect we should
  know it before we begin even the first bake"): light-map detail is set per piece by hand afterwards (audit\render_fixes.json lm_scale).
  To build: a texel-density rule set before the first bake - a target px/m by how close the camera gets (walk grid), a minimum number
  of texels across thin parts (legs, edges, joints, book covers), checked automatically before baking. 22 Nov's A01 Best bake on RunPod
  also lost render_fixes.json (cloudbake didn't upload it; fixed by walks-engine).
- Black dashed lines in the walks (seen again 22 Nov in A01's bathroom; Jano: "We already discovered what black dashed line is.
  Didn't you write it down?"): a thin piece (a joint strip, an edge) whose light-map island is under ~1 px tall makes the walk read the
  black gutter round it, and on screen it dashes. Hiding the outside doesn't change it; hiding furn removes it. Fix: give such
  materials their own light-map density (bake_flat `LM_SCALE_MATS` / a material's `lm_scale`; M_F_PanelJoint 24x since d9a8ae5).
  Check for this first before naming another cause. A second kind (A01 bathroom, 23 Nov, proven by pushing the wall back 1 mm in the
  page): a surface close in front of another (the tiled lift-out panel 0.5-0.8 mm before the black-baked wall, its joint line 0.3 mm
  over the tiles) - the walk's log depth can't separate them at room distance and the black shows through as a dashed diagonal. 16-bit
  positions did NOT fix it (tried 23 Nov, reverted). Fix: keep skins >= ~1.5 mm proud (tiled_panels.py joint 1.5 mm, panel 2.5 mm).
  Test by pushing the back surface away in the page (and ?logz=0, ?gloss=0) before naming a cause.
- The Studio is three programs since 24 Nov 18:27 (Jano: "can we separate queue window from studio so when you update the studio and need to restart
  it we can do it even if queue is running"): the keeper (tray icon, the bake queue's own window, keep-awake, a guard that starts the helper again), the
  Studio app (project windows) and the helper (bakepanel.py, queue rules included). Bakes, jobs and Claude's note runs are detached and picked up again,
  so the helper restarts in seconds with lines running: `studio_keeper.py --restart-helper` or the tray's "Restart the Studio's helper" (walks-engine
  d584479). A note run that needs the Studio waits up to 150 s and asks again. The Queue tab is gone from the drawer; a pill in the top bar opens the window.
- Bakes run from a frozen copy of the engine (walks-engine 60488cc, 24 Nov, after a mid-bake edit broke a cloud bake): each bake line runs from the
  committed HEAD copied to `walks_engine\machine\engine_at\<commit>`; the log and plan line name the commit. Not committed = not in a bake. Switch back:
  prefs.json `"engine_frozen": false`. A failed cloud bake keeps what it made in `<bake>\_cloud_kept_<run>\`.
- Brick dots along an outside sill (A01 note 143, 24 Nov; four flat-side fixes did nothing): the white outside sill is the Exterior's own (S_frame in the
  walk bake's LM_building), and the walker's window-box cut (`WINBOX`, 15 Nov) discards the part of it inside the window's box, so one looks down into the
  Exterior's brick slot under it. Proven with `?winbox=0` (strip gone); hiding the flat's ctx changes nothing. No furnish, Context or bake cures it: the fix is
  in walker.html's cut (asked of walks-engine). To find what a pixel is: open `/walk/<flat>~sun/?outside=hq&cam=...&dbg=1`, raycast through it with
  `window.__walk`, and hide meshes by name / material until it goes.
- Blurry wood on the website vs sharp in the Studio (A01, 24 Nov): the wood's grain comes from the gloss layer's overlay
  (gloss.json `classes.wood.tex`), not from the light map. gloss_flat `tex_of` finds the maps by an image named exactly
  `*_Diffuse.jpg`; bake scenes hold duplicate images (`.001`, `.002`), and when no material has the plain name the class gets no
  maps (website 23 Nov: no wood.tex, all wood in one class). Compare a published gloss.json / gloss mesh names with the local one
  first. Fix asked of walks-engine 24 Nov. A01's local furniture is Draft since the 23 Nov 23:32 bake; the website holds the Best one.
- iPhones (24 Nov, Peter's: Safari kills A01's walk while loading): walker `lowTex` needs `navigator.deviceMemory`, which Safari
  lacks, so iPhones load the full maps and the whole outside pack (81 MB export). Fix asked of walks-engine.
- Sessions archived 24 Nov (Jano: "all except common studio and flats"): Asset quality, Surroundings, Master 3D model. What they
  left open: the toothed brick arris stays off (walker `?arris=1`; file `flats\_export\exterior_parts\brick_arris.glb`, made by
  `flats\brick_details.py`, `ZM_BRICK_RETURNS=0`); a scanned brick for zm_master's PALETTE waits for Jano's pick. "Session 1"
  (walks-studio) is kept only because Flats hangs under it; its old open questions for Jano (20 Nov): the ivy look on the pergola
  (cover is installed; or "octopus arms"), "the two picture faults", A14's bathroom fans.
- Walk stutter on computers (24 Nov, Peter's MacBook, Brave here), measured on A01's published page with `?dbg=1` (window.__walk)
  at 1920x1080 x1 on the 780M, renderer.render + readPixels: all 207 ms; mirrors (6 Reflectors) hidden 154; outside pack hidden 41;
  everything in one plain material 14 (so not the triangles: 3.6 M); with `?logz=0` all 47, mirrors hidden 31, flat only 23, and
  71 at 1512x982 x1.75. The logarithmic depth buffer costs ~4x (gl_FragDepth = no early depth test: the outside hidden behind the
  walls is shaded anyway), then the mirrors, then the gloss shader's fill. Nothing adapts to the machine except the phone check.
  Asked of walks-engine: outside in its own pass / no log depth, cheaper mirrors, step-down by measured frame time.
- A cloud bake (RunPod RTX 4090) bakes Best at 512 samples in ~40 min on the pod (22 Nov A01: 59 min with post, audit and gloss
  here); this computer's estimate (~5 h) is the local GPU's rate.

- Bake queue window: built 9 Oct, see the Studio section. It needs one Studio restart to take over. Then Jano signs
  in to GitHub once (`git credential-manager github login`) and presses "Retry all" on the night's three bakes.

- BYT 01 #13 done 15 Oct (Jano: "keep but hide it behind drywall"): params `BAND_BOX = True` makes `build_ifc_flat.py` box
  the IFC's steel window transoms (Obj0003) in 12.5 mm white board inside the reveals (`<PX>_BandBoxes`, shell group).
  On (Jano 15 Oct: "yes box them") in BYT 01-03, A34, A14-A22 and A28-A31.
  BYT 01 notes #24 (dark 6.04 lighting), #37 (double corner) and #39 (WC + shower in 6.09) were waiting for Jano's answers.
- BYT 01 15 Oct notes 96-106 (byt01_params.py block): `STEEL_PAINT` (black steel as non-metal charcoal paint - gloss_flat.py's
  "metal" class mirrored the room and read grey; build_ifc_flat.py swaps it when set), `WC607_V` / `IFC_MOVE` (WC basin and
  mirror off the door's swing), `TILE_PATCHES`, `SHOE_BENCH_V`, `WASHER_AT` (a dryer stacked on the washer; the washer
  model choice is open, note 101), `mirror_under()` in furnish_byt01.py (LED under the mirrors). gloss_flat.py: names with
  "matte" / "paint" / "brushed" are satin before any material word ("steel" alone is still metal).
- A34 note 53: `FF.Piece.build(recalc=False)` keeps hand-turned faces (the A34 stair's loose faces flipped under
  recalc_face_normals - black treads, not walkable).
- A11 notes 1-7 (15 Oct): `furnish_a11.py` is now its own script (furnish_ifc_min.py's code + the notes, as A34's), data in
  `a11_params.py`'s 15 Oct block (`DOORS`, `WARD_HALL` / `WARD_ROOM`, `BED`, `KITCHEN`, `DEVICES`). No shared code changed.
- A32 note 132 (stair/cabinet "seamless slope"): reading (a) flush oak front or (b) closed risers? Waiting for Jano.
- DB-driven price/area chip inside the walkthroughs: planned, "not now".
- The building's exterior will get nicer once the architect delivers exterior objects.
- `/cennik` could use the 3D selector instead of `selector.png`.
- Supabase (9 Oct 2026): DONE through `supabase-zieger` - the public can only read units (`is_public`) and site_settings and
  submit leads; admin tables, change history and the admin functions are server-only; 37 units from the price list are
  live (placeholders hidden, not deleted). Open: Jano changes the admin password (its hash was public); switch
  `/api/units`, `/cennik` and the selector card to the new fields and read `site_settings` (`show_prices` is not used
  by the site yet); destructive cleanup in `20261009090000_cleanup_open_policies.sql` (the connector cannot confirm
  destructive statements from the desktop app); pin the functions' search_path; later move /admin to Supabase Auth.
- Price list areas (9 Oct 2026): lofts on 4NP-5NP need both the official area (kataster: interior + exterior) and the
  additional floor space (RC slab over bathroom + entrance, RC slab over the common corridor, wooden mezzanine) shown
  apart. Draft for Jano to check: `_cennik\Zieger cennik 082026 - plochy (navrh).xlsx` (local, not in git). Slabs from the
  tender DXF layer "medzipodlažie" (E6, E8); corridor slab: 5NP belongs to A23/A24/A27 (one piece with their slab), 4NP
  is split by the south-row partition walls (E.6) among A14-A18; wooden mezzanine = the list's "výmera s pódiom" -
  interior - slabs. 6NP galleries are official. After his OK: DB columns + import script + website.
  The draft changes none of the price list's numbers (all 37 totals and prices match); it only splits "výmera s pódiom".
  Jano wants to judge the wooden mezzanine sizes visually once 3D walks of A16, A24 and A26 exist (not built yet;
  today only A32, A25, BYT 01).
- CRM (9 Oct 2026). Built, not yet tested end-to-end: local `.env.local` has no service-role key, and nothing is
  committed yet.
  - Contracts: the lawyer's RZ / ZBKZ redlines of 18 Sep are in `_Predaj a prenajom\Legal`. No KZ draft for the flats
    was found.
  - There is no Ziegermill Standard yet:
    - `_Predaj a prenajom\Standard` holds competitors' standards (Lofty Kominárska, Matadorka Living ...);
    - the tender's `ASR\PDF\TS.pdf` (technical report) is the basis for writing one.
  - Email from the agent's own address (e.g. `@nidal.sk`; its mail is at Pixel Corporation, SPF `-all`). Either:
    - Nidal's DNS admin adds the mail service's SPF/DKIM records for nidal.sk; or
    - send from a ziegermill.sk address (Jano's domain, mail at exohosting) with Reply-To + CC to the agent.
  - Co-ownership shares in the contracts are not needed for the first drafts; later they come from the areas or from
    the lawyer/geodesist.
- Community roof (10 Oct 2026, in progress). `zm_master.roof_terrace(variant)`, chosen with env `ZM_ROOF`:
  `common_natural` | `common_industrial` | `mixed`; default none, so the public selector shows no unchosen design.
  - Roof facts (tender): ST01 walkable roof, tiles on pedestals at +26.18, 439 m². The parapet is only ~0.5 m; the IFC (260529) has a
    1.10 m flat-bar railing round it (checked 12 Nov; the earlier note "no roof railing" was wrong). The lift ends at 6.NP. Three 6.NP skylights (OS 01) stand on the roof.
  - Jano's brief: inexpensive only (lounge sofas, loungers, electric grill without a sink, small kids' corner,
    raised beds); both looks for the common roof. Instead of all-private, only "D - mixed": Byt 01/02/03 get private
    terraces, each with its own spiral stair and an insulated opaque hatch (deck on the lid) where its skylight was;
    the rest stays common. A private terrace reached via the common stair "isn't worth it" (pajamas test).
  - Jano, 10 Oct: industrial is out (`common_industrial` stays in the code only for reference).
  - D: Byt 02 also gets the NE corner over A34 (Jano: "give it all to Byt 02"), so the common part is one
    piece in front of the stair door, bounded east by the duct casing - no step-over any more.
  - D areas (11 Oct, measured on `zm_master`'s rectangles to the inside of the railing; free floor = without the
    planter band, duct benches and screens; scratchpad `roof_areas.py`): Byt 01 101 m² (80 free), Byt 02 139 m²
    (96 SE + 43 NE; 106 free), Byt 03 60 m² (47 free), common 108 m² (100 + 9 m² maintenance path; 93 free). Total
    409 m², plus the pavilion 34 m² and the plant enclosure 21 m². Earlier "~120 m²" for Byt 02 was too low.
  - D private terraces (11 Oct, Jano: "electric grill place with some roof and some umbrellas and jacuzzi", privacy;
    "don't check neighboring buildings" - the surrounding model is placeholders): each has an electric grill counter +
    dining table under a louvred aluminium pergola (champagne) by its hatch, a hard-shell hot tub in the corner of two
    outer walls over its own double-height living room (not over bedrooms or A34; ~5 kN/m² filled, statics to confirm),
    2.0 m double-row slat screens on the tub's outer sides, a tilting cantilever parasol over the tub and a centre-pole
    parasol over the lounge. All boundary screens are now 2.0 m with two offset slat rows (closed to the eye, open to
    wind). Renders `_roof\renders\roof_mixed_{bird,bird_n,byt01,byt02,byt03}.png`.
  - Skylights OS 01 removed in every variant (Jano, 10 Oct), subject to the daylight check: the question is with the
    architect (sheet). Rough costs given to Jano: A/B ~€60-95k, D adds ~€15-35k per private flat for stair + hatch;
    an extra lift stop to the roof ~€30-60k (not wanted).
  - The 12 ventilation cowls moved into the parapet planter band (`COWLS`).
  - Waste-stack vents (15 Oct, from walks-studio; architect point 28): every waste stack must vent above the roof (open,
    ~2 m over the walkable deck, away from hatches) unless the HVAC engineer uses air admittance valves with one main
    vent. A32's two stacks are drawn in its services model.
    - In the master model since 16 Oct (Jano: "can you draw them also in exterior models on the roof?"): `WASTE_STACKS`
      (the 20 stacks of E.9, IFC metres) -> 13 terminals in `rooftop_plant()` (part RooftopPlant, so the exterior bakes
      take them): stacks < 0.5 m apart share one; PP pipe + cap 2.0 m over the deck, 0.5 m over the pavilion roof for
      the two under it. Provisional (sheet points 28/29). They show in the selector / 3D walk after the next bakes.
  - Plans and sketches: `_roof\Strecha_A_*.png` (local, excluded from git). Renders: `flats\roof_preview.py` (Eevee,
    not a bake, ~45 s a view; run only when no bake is running): `-- variants=... views=bird,table,west,corner`.
- Community terrace on the roof of A: to be designed. Then tidy up the rooftop plant with it (Jano: "too many exhausts,
  this would spoil the whole roof") - the 12 per-flat ventilation cowls, the duct benches and the exhaust stacks are a
  first placement only (`rooftop_plant()` in `zm_master.py`).
- Move to Cloudflare (12 Oct 2026, Jano: "let's go", Vercel stays as the fallback). Reason: Vercel free deployment
  storage at 75 % of 10 GB, because every Studio push stores the whole site (~228 MB, mostly `public/walk`).
  - Plan:
    - DNS, website (Workers via OpenNext) and 3D files (R2 bucket `ziegermill-3d`, `3d.ziegermill.sk`) on Cloudflare;
    - email via Cloudflare Email Routing (forward `michal.tichy@ziegermill.sk` → `michal.tichy@nidal.sk`,
      `jan@ziegermill.sk` → Gmail) plus Resend for sending as ziegermill.sk.
  - Done: DNSSEC off at exohosting; nameservers changed to `cecelia` / `gabriel.ns.cloudflare.com` (registry updated
    12 Oct). The .sk registration stays at exohosting (Cloudflare can't register .sk).
  - Test build (scratchpad copy): OpenNext 1.20 + wrangler 4.149. The server code is 1.7 MB gzip, under the free 3 MB.
    - On Windows, pnpm needs `node-linker=hoisted`: the adapter's symlinks fail with EPERM without Developer Mode.
  - 29 Oct: the Workers setup is on branch `claude/ecstatic-pasteur-4z2dza` (off `atelier-walkthrough`, to merge into it;
    Vercel keeps building it as before).
    - Next 16.1.6 → 16.4.3 (OpenNext 1.20 needs ≥ 16.4.1), `@opennextjs/cloudflare` + `wrangler` dev deps,
      `wrangler.jsonc` (Worker `ziegermill-sales`, `nodejs_compat`), `open-next.config.ts`, `public/_headers`
      (immutable `/_next/static`), `nodeLinker: hoisted` in `pnpm-workspace.yaml`, `.dev.vars.example`.
    - `pnpm preview` = build + run the Worker locally (needs `.dev.vars`); `pnpm deploy` = build + deploy.
    - Checked in workerd locally: pages, `/api/*`, `public/walk` (`exterior.glb` is 24.0 MiB, under the 25 MiB
      per-file limit). `/walk/x/index.html` redirects 307 to `/walk/x/`, query kept.
    - Mail on Workers: use `RESEND_API_KEY` (fetch). Don't set `SMTP_HOST` there (nodemailer needs raw TCP).
    - Next: Cloudflare Workers Builds connected to the repo, branch `atelier-walkthrough`, build
      `pnpm exec opennextjs-cloudflare build`, deploy `pnpm exec opennextjs-cloudflare deploy`; the
      `NEXT_PUBLIC_*` vars in the build settings (inlined at build), the rest as Worker secrets
      (`SUPABASE_SERVICE_ROLE_KEY`, `REVIEW_SYNC_KEY`, `RESEND_API_KEY`, `MAIL_FROM`, `SITE_URL`); custom domain
      on the Worker; then test /admin, /review sync and uploads before switching over.
- Building services pilot (11 Oct 2026, Jano: plan pipes and cables from the model, x-ray through walls, "something like
  BIM"): `flats\_mep_pilot\` (README.md there).
  - A32 only: services IFC, quantities and costs (€27k / €43k / €69k excl. VAT, i.e. 412 / 654 / 1,056 €/m²; prices
    mostly assumptions), plans, `xray.html`.
  - `clash_check.py`: no pipe runs inside structural concrete; it lists the core drills / sleeves and ~10 m of cable in
    RC walls.
  - Bonsai is installed isolated in `_mep_pilot\blender_cfg` (Jano's OK; his Blender profile untouched).
    `Open in Bonsai.cmd` opens the services model linked to the architect's IFC.
  - Not in the tender: the flats' plumbing / heating / electrical / ventilation design and their bill of quantities.
  - The x-ray toggle in the Studio's 3D walk was passed to the walks-studio session (it owns walker.html / bakepanel.py).
- 6NP heat recovery: only A32 and A33 need it (10 Oct, checked in the IFC; Jano asked whether all top flats need air
  exchange).
  - BYT 01–03 and A34: every habitable room, gallery bedrooms included, has an openable window. The 5 m windows open on
    both levels; the IFC has a lever handle ~1.1 m above the gallery floor on the upper sash, only where a gallery room
    is behind it.
  - A32 and A33: the only 2 windows are in the double-height space. Each 28 m² gallery runs 3.3–10.5 m behind the
    facade with no window of its own, so it needs supply and extract.
  - Bathrooms and WCs: the central shaft extract in every flat. The four exhaust-only flats need fresh-air inlets
    (trickle vents). The energy assessor must confirm A0 without heat recovery in those four.
  - So the roof needs 4 cowls instead of 12. Skylights: the 1.2 m holes over BYT 01, 02 and 03's gallery corridors
    (no glazing in the IFC) can go; the two SO07 smoke vents over the stairwell stay (fire design).
