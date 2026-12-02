# 3D building selector, master city model, panorama, Exterior

Moved out of CLAUDE.md on 25 Nov 2026. Read before working on the selector, the city model or the Exterior.

  - `Frame(W, N)`: world = (W+u, N−v, z).

### Building selector

- Page source: `flats\selector\index.html`, with `draco\` and `fonts\`.
  - three.js 0.170 from jsdelivr.
  - Every unit is an invisible volume. Hover or tap shows it as an orange X-ray, and a tap opens the card.
  - Price and status come from `/api/units`. The card matches a unit by `id` (a32, byt01...) or by `name`
    ("Ateliér 32"). Until then it shows the plan area and "podľa cenníka".
  - Which units have a walkthrough: `walks.json` next to the page (13 Oct; before, a fixed list of a32, a25, byt01 in the
    page). `r2publish.py` writes it from what is on R2 (any run; the selector goes last), `build_selector.py` from
    `flats\_export` for the Studio. A new bake shows on the website only after `python flats\r2publish.py <flat>`.
  - Common areas (15 Oct, Jano: "make the published common spaces walkable"): walks.json lists "common" too; the page
    shows "Spoločné priestory" under the logo (`../common/index.html`) and in each card "Chodba pred bytom"
    (`../common/index.html?at=<unit>`, read by walker.html).
  - Master 3D model in the selector (26 Oct, Jano: "3D selector output still doesn't show 3D master data model. why?"; "live in
    browser, but keep the same dusk / night sky and optimize assets by distance ... below 20 [MB] ideally"; the master session's
    hand-over side-session-notes\local_d3fc90b5-...\selector_master_web_set.md):
    - `flats\selector_city.py` -> `_export\selector\city\`: walks_engine `geo\geo_web_set.py if_stale=1` (the project's web copy of
      the master, made again only when the master changed; full detail within 350 m, less with distance; since 27 Oct it reaches
      past the Slovak border (Copernicus terrain, OSM buildings and land use): 326 pieces, ~17 MB; L0 tiles go to the near scene,
      which ends at 2,500 m - fine at the page's 119 m max zoom, but a test camera far out shows the sky through as an orange strip),
      web.json + web\, layers.json (the Exterior's layers "In outputs": zm = our building.glb's area cut out of the master; OXIO,
      Accord, Matadorka Living as their planned blocks from city_planned.glb), and the engine's `citytiles.js`. r2publish.py runs it
      before every selector upload.
    - The page (`loadCity()`, inside the old panorama block): `createCity(... frame 'project', layers, street: true, prep)`; prep
      adds the see-through veil (withFade) to every master material and, at night, lit windows (16 % of the facade shader's glass;
      the planned blocks' window grid likewise); the near ground takes the building's shadow.
    - Trees (27 Oct, Jano: "why do I see again those fake trees there?"; "pictures only, except closest trees within 500m radius";
      "yes, definitely lighter models"): the master's light web kit (geo_trees_web_light.py, 12 BlendKit kinds, <= 3,000 faces,
      256 px WebP, 1.9 MB) in web\treekit -> selector_city.py copies it to city\treekit\. `treeNear: 500` = 1,211 trees as models,
      the other ~12,800 as pictures. At night the pictures (unlit MeshBasic) are darkened (`IMP_NIGHT` 0.2 in prep). Without the
      kit the loader draws plain crowns. Licence: BlendKit Royalty Free models downloadable from the site - Jano's call.
      Attribution from web.json, all of it (ÚGKK, GKÚ, Copernicus, OSM: license terms), in `#attrib` bottom right: capped beside
      the compass, a faint backing, "©" kept with its name. `window.__selector.city` = the loader's handle.
    - Far panorama (27 Oct, Jano: "I see the various assets gradually loading in the distance ... Can't we just render it as a static
      panorama picture?" - "panorama fix"): past `FP_CUT` 1,500 m the city is one picture per light, `city\farpano\<day|night>.json`
      + .jpg + _mask.png (+ _m halves for phones; ~0.4 MB a light). `flats\selector_pano.mjs` renders it in headless Edge with the
      page's own `?panobake=1` (the far tiles, landmarks and far tree pictures from 60 m over the building, no haze or sky, float
      light + distance, 32 slices, resampled to 8192 px around). The page draws it as a mesh, each point at its measured distance,
      so the height and orbit keep the perspective at the seam; the live fog, sky and night tint go over it. Only the 42 pieces
      within the cut load live (8.6 MB, was 18). `FP_V` in the page = the picture's version - raise it whenever the far shading
      changes (2 = the floodlit castle, 27 Oct), then selector_city.py renders both again; a picture older than web.json's
      `web.source` or of another FP_V is not used (all tiles live, as before; also `?farpano=0`). selector_city.py re-renders the
      stale ones at each run, except while a bake runs.
    - Only the new city, by day, dusk and night (Jano, 26 Oct: "show new city model, not the old one"): the old panorama
      (`loadPanorama()`) no longer stands in when city\ is missing; it loads only with `?pano=old` (comparing). Lost with it for
      now: the floodlit castle and the aviation lights at night.
  - Bratislava panorama (16 Oct, Jano: "correct Bratislava panorama ... Castle, Malé Karpaty, Kamzík, Eurovea and other
    towers"; "start with open data"): `flats\panorama_build.py` (`python -P panorama_build.py`, ~15 s, Blender only for Draco)
    -> `_export\selector\panorama.glb` + `panorama_water.png` + `panorama.json`. One shared model for every exterior view
    (walks-studio was asked on 16 Oct to load it in exterior.html and the flats' window views).
    - Sources in `flats\_ref\panorama\`: Copernicus GLO-30 DSM tiles N48 E016/E017 (buildings removed by a 150 m opening);
      OSM buildings, chimneys and water (Overpass, multipolygons fetched by id).
    - Placement: our OSM outline (way 109456984) matched to the IFC footprint, to about 1 m. Grid +x = azimuth 28.8°, the south
      facade faces 118.8°; IFC = (u + 16.7, v + 13.5).
    - Nodes: Terrain_near / Terrain_far, Buildings_near / Buildings_far, and Buildings_low (< 24 m within 300 m; shown,
      `?pano_hide=Buildings_low` hides them).
    - Landmarks:
      - Kamzík: a square diamond spindle, as sk.wikipedia describes it.
      - The castle: the palace with four towers, floodlit at night.
      - The UFO pylon, the spires, and the 119 m Matador chimney 135 m from us.
      - Aviation lights.
    - In the selector page: the far part in its own pass (near 200 / far 26000), FogExp2, and a window shader (by day dark
      glass; at night 18 % lit, Jano: "too many ... too dense ... 10 % less"). `?pano=0` turns it off.
    - Credit line "© OpenStreetMap · © Copernicus DEM" bottom right (ODbL / Copernicus terms).
    - The cadastral industrial hall across the street stands at model y -26. extsurround's street strips (cycle path,
      sidewalk to -33.6) overlap it.
    - Castle lowered (Jano vs Google Earth: "isn't the castle too big?"): walls 20 m, hipped red roof to 29 m, towers to 36 m.
    - Castle "too wide" (Jano): OSM way 1128350263 "Bratislavský hrad" is the whole 320 x 340 m complex and had become a floodlit
      20 m wall. Now only the palace (8160490) is the castle, and outlines without a building tag are skipped.
    - Neighbours on (Jano: "turn on the neighboring buildings ... make sure they don't obstruct our camera view"): Buildings_low
      shows again. Anything in the cone from the eye to a 50 m circle round the orbit target is drawn as a screen door (one pixel in
      four), but only where it rises above the sight line to the near facade's foot. That covers buildings and trees (`withFade`).
    - Trees: only with a building within 35 m and >= 8 m tall (Jano: "only those which protrude among the buildings"); 521.
    - Checked against Jano's Google Earth view by rendering from its own camera (its URL: @lat,lon,alt a, dist d, fov y,
      heading h, tilt t). Its "35y" matches our vertical fov 28.6. Kamzík lands within ~10 px. Google only as a visual check:
      its terms don't allow taking geometry from it.
    - Building parts (`osm_parts.json`, building:part within 3.5 km): an outline that contains parts is drawn as its parts. Way
      1153991739 (Viedenská cesta, a 270 m complex tagged 85.6 m) had stood as one 85 m wall next to the castle. The castle's
      parts are white, floodlit, with red hipped roofs on the wings and pyramid caps on the towers. The rectangle is only a
      fallback.
    - Roads (Jano: "draw present roads ... Gustáva Malého, Údernícka, Pri Smaltovni and connect them to our existing roads"):
      - node Roads: OSM ways within 1 km (`osm_roads.json`) as ribbons, asphalt / light paving / red cycle paths, dashed
        centre lines on two-way streets;
      - cut inside SITE_PAVE (our site model's paving), so its own roads continue them;
      - the ground round the site is now -0.30 (its roads' level); -0.8 only under the site model;
      - page `roadMat` with polygonOffset, receives shadows.
    - Exterior notes 10, 11 and 13 (16 Oct):
      - #10 is Matadorka A, a real 29-floor / 85 m tower; its whole 3,650 m² outline had been extruded. #11 is two
        12-floor blocks (OSM survey 2023). Both are now drawn from their parts. OSM `building:colour` is used.
      - Corrections go in `OSM_FIX` = {way id: levels / height / min_height / hide} in panorama_build.py.
      - #13 (connect the roads): the streets are cut by `SiteCover`, a 0.5 m raster of the site model's own surfaces, not by
        the SITE_PAVE rectangle. The terrain apron is -0.8 only within 1.5 m of them.
      - The replies were written into the note files because the Studio was off.
      - Note 12 (walks-studio extended Pri Smaltovni's street to the Gustáva Malého crossing; surround.json "street_ext" = page x / z
        rectangle + road_y): the panorama sinks there rather than being cut, because the day selector has no surround.glb.
        Ground goes to road_y - 0.20 and roads to road_y - 0.08, ramping out over 3 / 6 m. Read on every build.
    - Planned neighbours (16 Oct, Jano: note 14 "this building needs to go - Matadorka Living"; "use this for the streets / the
      OXIO building / Accord"):
      - Sources:
        - Compass's Nová Matadorka 2020 site plan + sections (`Compass - Nova Matadorka\Spolupraca\priloha_c_1...pdf`):
          Stavba S 3 x 10 floors (35.65 m) + 2 x 8+1 (32.65 m) on the kept hall, Stavba M round tower 29 floors (90.6 m);
        - the 2025 easements plan (`OxioĦ.0_MAT_NoMa_2BSkacel_2025-05-20-Priloha_5_VecneBremena.pdf`): the streets;
        - OXIO's light study (`OxioĦ.0_MAT_DUR_03.Sektory_D-J_SVT_Posudok_okolie, preslnenie_2024-07.pdf`, p.3): sectors
          D-J, floors in black squares;
        - Accord (`AcordĦ.2_MAT_ACC_DUR_01_REV04_KOMPLET.pdf`, p.22 situácia zelene): A1-A4, floors x 3.8 + 1.5 m.
      - Plan aligner (Jano aligned all four): `flats\_export\aligner\index.html` (seltest server, 8794). It keeps
        world = Rot(rot)·(x_pt·S, −y_pt·S) + (tx, ty) in localStorage `zm.aligner.v1`. The values are copied to the scratchpad's
        nm\align.json. Note: the light study's sheet is at S 0.58 m/pt, not its labelled 1:1000.
      - Footprints: floor labels (white digits) → the smallest closed outline (2020 plan) or a flood fill to the drawn walls
        (study, Accord).
      - → `_ref\panorama\planned.json` (46 buildings, model metres) and `planned_roads.json` (the 2025 plan's coloured
        easement bands traced by colour; areas > 5,000 m² dropped as tracing errors).
      - panorama_build.py draws them as node **Planned**, removes the OSM buildings / parts under them (the old hall too), lays
        the street areas into Roads and cuts the OSM ribbons there.
      - The scripts are scratchpad-only (make_planned.py, flood_blds.py, make_vb_roads.py); planned.json is the kept result.
      - Streets (16 Oct, Jano: "draw the cycle path and all the streets according to this picture"):
        - `_ref\panorama\plan_streets.json` holds the 2025 plan's own filled shapes by colour (scratchpad make_plan_streets.py):
          0.902 road, (0.929, 0.871, 0.886) cycle path, 0.957 / 0.949 sidewalk, (0.894, 0.91, 0.886) grass. The fills are
          triangle lists.
        - Inside the plan's area these are the streets, layered in the plan's drawing order. The OSM ribbons are cut there
          (mask grown by 1 m), and the easement-band tracing (planned_roads.json) is retired.
        - Our street's section, south of the building (model y): road −17.7..−23.7, cycle path −24.7..−26.7, sidewalk
          −27.1..−29.1.
        - The selector hides surround's Street strips (default show=Lamps,Cars). walks-studio was asked to build the walk's
          street from the same file.
      - Matadorka Living (Stavba S) and Stavba M's base (Jano 16 Oct, after the visualisations): panorama_build.py
        `matadorka_living()`:
        - two vaulted brick hangars side by side (the hall split lengthwise: walls 6.5 m, rise 3.2 m, arched gables);
        - the five blocks: full floors, then two floors recessed by 1.8 / 3.6 m, green roofs;
        - the north row: 5 window columns (TEXCOORD scaled per face) and balconies on the middle 3, from floor 2;
        - M's base ("Stavba M – base" in planned.json, the 2020 plan's 1-floor hall): a sawtooth roof, 6 m teeth from 5 to 8 m.
      - Open: the study's 2-digit labels (12, 17, 21, 34, 37) are left out until Jano confirms them; the tower Ø 38 m is an
        estimate from the plan.
      - D2 (exterior note #15, 20 Oct; Jano: "this well won't be here ... what building is proposed here?"): Oxio's housing block
        straight west across the street, 15 floors, roof +48 (part +52), outline = the study's own rectangle (svt path 287045)
        through the aligner values, model x -98.7..-62.4, y -3.4..15.1. Added to planned.json by hand ("name": "D2 bývanie"); the
        low OSM building under it drops out via `replaced()`. Shows in the selector at its next R2 publish.
    - Studio notes click (Jano: "when I add a note it switches to rotation mode and stays"): selnotes.js no longer stops
      pointerup (OrbitControls never let go). It sets `e.zmNote`, and the page's card pointerup skips such events.
    - Trees (Jano: "within maybe 500 metres"): panorama.json `trees` (`make_trees`, TREE_R 550 m, none on SITE_BOX = our
      site and street). Sources: OSM single trees (only 17 here), tree rows, woods / scrub filled, and canopy where the
      Copernicus DSM stands >= 5 m over the opened terrain away from buildings. 830 trees, sparse between the blocks.
      The page draws them as three InstancedMeshes.
    - Better data for both trees and the near buildings: ÚGKK's 1 m DSM / DTM (laser scan) via geoportal.sk (to check
      before downloading). Google Earth is only a visual reference: its terms don't allow deriving models from it.
    - **Published 16 Oct** (Jano: "put today's evening and panorama work on the website as 3D selector"):
      `r2publish.py selector` uploaded panorama, planned neighbours, streets, interiors and the evening view.
      - The day view (default) has a "Večerný pohľad" button.
      - "Ukážka stavov" (the demo mix) shows only on localhost.
      - The day view also loads surround.glb (Street, Lamps, Cars; lamp lights evening only). Jano: "the 3D walk shows something else than the 3D selector" - one street model in both.
      - The Stavba S hall's footprint runs between its blocks' north and south faces, so the walk's south cycle path and
        sidewalk stay visible.
  - Drawing on demand (14 Oct, Jano: GPU stayed at 60 % after a bake with the Studio on the Bake tab): the page drew
    every frame forever and ignored the Studio's pause, so a once-opened 3D selector tab kept the GPU busy. Now it draws
    while the camera moves or the pointer / keys act (+1.5 s), and otherwise once every 2 s; `{studio: 'pause'}` stops it.
    Code that changes the scene outside those events can call `window.__selector.invalidate()`.
  - Night prototype (16 Oct, Jano: "make the 3D selector during night and light the flats inside"): `?night=1` (no
    daylight bake; night sky, moonlight, bloom). Every glass triangle goes to the nearest unit volume (< 0.9 m) and gets a
    warm emissive copy 5 cm inside: free 1.0, reserved 0.55, pre-reserved 0.24 (Jano 16 Oct), sold / unavailable dark; metals' env x0.06 at night (`GLOW`,
    `nightStatus`). `&demo=1` = a made-up status mix. Legend top left (phones: top right) with links to the day view / demo. The
    default page is unchanged. r2 (Jano: "too dark - add a moon, stronger moonlight, better starlit sky"): moonlight
    hemi 0.5 / directional 1.05; a 4096 px sky with ~9,000 stars (sizes, tints, glow on the bright ones) and a faint Milky
    Way; a moon sprite placed by the view (az -20 deg, kept inside narrow pictures, just under the top edge / low over the
    horizon); night starts with a lower camera so the sky is in the picture; GTAO off at night (it drew the sprite as a
    dark square).
  - Dusk (16 Oct r3, Jano: "lights already up, but the sky still lit from sundown; add street lights"): `?night=dusk`
    (also in the legend: Denný pohľad · Súmrak / Noc). Afterglow sky painted per pixel (orange-pink band towards u 0.5,
    violet, deep blue, first stars), violet-blue hemi + a weak warm low light, no moon. Street lamps in dusk and night:
    `selector\lamps.json` (22: the 3D walk's 4 lamps from `exterior\furn_slots.json` continued west every 11.5 m, one
    between each pair of its street trees, 5 from `_ref\site_marks.json` centre lines) - posts, a glowing lens, an
    additive warm pool on the ground; no real lights (phones). Hall B's glass (no unit near) glows cool white = the gym.
  - Evening (16 Oct r4, Jano: "western view dusk, eastern view a fixed moon with stars, blending as the user rotates; orange
    near the horizon, more violet further up"): `?night=1` (and `?night=dusk`) = one sky fixed to the compass: the
    afterglow round the October sunset (WSW, `SUNSET_AZ` 255), night + Milky Way + a fixed moon (ESE, az 105, 8 deg up) on
    the other side; dusk weight by the angle to the sunset (full < 45 deg, none > 150 deg), narrowing with height. The
    over-the-shoulder light takes the colour of the sky behind the viewer (moon blue facing the sunset, afterglow
    facing away). Building B's lights off (Jano, for now).
  - 28 Oct (Jano): the evening view is the default ("can you make night view default view ... currently it's day"): `?night=0`
    (the legend's "Denný pohľad") for the day; `?hybrid=1` alone (the Studio's Live tab) stays day; selector_pano.mjs asks for
    `night=0|1` explicitly. The interiors load on the website too ("why I can't see the interior furnishings in web?" - they had
    been local-only since 16 Oct); `?interiors=0` turns them off. interiors.glb re-exported 28 Oct (1.85 MB, ~120k triangles).
  - 29 Oct (Jano: "turn off light pointing from camera to the building ... rely only on floodlights from below. It creates
    unrealistic shadows"; "why still I don't see the latest 3D model of exterior in 3D selector?"):
    - Evening: no light over the viewer's shoulder (sun 0, no shadow map). The hemi, the floodlights, the rooms and the lamps only.
      The far city keeps its moonlight (fSun), so its far picture still matches.
    - The Exterior's layers as they are now: Compass's Nová Matadorka (`mtd`) replaces OXIO / Accord / Matadorka Living.
      selector_city.py copies a layer's `<name>_web.glb` (9.7 MB) and puts its trees_from (trees, fairy lights, lamp heads) into
      layers.json as `extras`. The page then adds the layer's trees (`addLayerTrees`) and, at night, its lights as glow points.
      Its `project_cut` hides our own model (building.glb, the bake's exterior.glb) inside those outlines.
    - The city's lit windows now come from citytiles' `cityLit` (1.2 at night); the page's own window shaders are gone.
    - The tree kit's xbb2d6151 / x7dbc5c1a leaves have opacity 3 (white when blended): cut out by alpha in the page. At night the
      kit's models are darkened (TREE_NIGHT 0.5), and lamp light on them is capped (TREE_LAMP 0.1).
    - The interiors mask's varying is `vUmW` (`vCutW` clashed with citytiles' layerEdits).
    - `AMB` 1.0 for a sunless bake (1.6 stays for the old even-sky one).
    - 30 Oct: building.glb rebuilt (build_selector.py; 1.39 MB, exterior note 24's smooth grass). The 16 Oct copy is in that
      session's scratchpad (bak_sel16oct). It goes up with the next "3D selector" upload.
    - 31 Oct (Jano: "remove option to switch to day and also remove spolocne priestory button and explanation legend"): the page
      has no legend, no day / evening link and no "Spoločné priestory" button under the logo. `?night=0` (day) and `?demo=1`
      still work by URL (Studio, tests); the card's "Chodba pred bytom" link stays.
    - 31 Oct (Jano: "Can't we make it automatic that 3D selector will always show the most recent Exterior?"):
      `flats\selector_build.py` rebuilds `_export\selector` part by part when its sources are newer (model = build_selector.py,
      page, walks.json, interiors, city = selector_city.py); `check` prints the stale parts as JSON. The common Studio is to call
      it (hooks.py) outside bakes. Since 5 Nov also `surround` (Jano: "why 3D selector still has separate model from Exterior?"):
      surround.glb is made again when extsurround.py, ext_surround_export.py, plan_streets.json, the exterior swaps or the
      street libraries are newer, or after a model rebuild. Before, only an exterior swap re-made it.
    - 6 Nov (Jano: "why make a copy of Exterior model? ... Optimize only when uploading to website, but not in studio yet"): in the
      Studio the page reads the Exterior's live sources (`/walk/city/view.json`, `/walk/city/layers.json` with the full layer models
      and their extras, `/studio/citytiles.js`; no far panorama). On 3d.ziegermill.sk (or with `?live=0`) it reads the `city\` web
      copy. `selector_build.py ... studio` leaves out the city part; hooks.py `model_build` (the Studio's idle build) uses it, while
      the upload still builds the copy first.
    - 31 Oct (Jano chose "Newest model, unbaked light"): the page uses an Exterior bake only when its `source_time` is not older
      than `model_time` in flats_geom.json (build_selector.py writes it = building.glb's time). Otherwise it draws building.glb
      in its live light until the next Exterior bake. `?bake=` still forces one. The evening (default) never used the bake.
    - 11 Nov (Jano: "3D selector is too dark, like during night. We only want dusk"): the evening is dusk. The light comes from the engine's
      skies.js `lightAt` at sun height -4.5° (imported from `/studio/skies.js` in the Studio, else `city\skies.js`, which selector_city.py
      copies): sky light plus a warm afterglow from the sunset (az 255) and a cool fill from the moon side, both fixed to the compass, with
      no sun and no shadows. Reflections are 0.35 (were 0.06). Far panorama FP_V 4.
      - Light panel (Jano: "adjust brightness and contrast and any other related light setting in real time"): in the Studio only, a "Light"
        button top right opens sliders for the view's `LT` (evening: brightness, contrast, saturation, sun height, sky, afterglow, moon,
        reflections, floodlights, lit windows, street lamps, city windows, bloom, haze; day: its own set), applied live (`applyLight`).
        Defaults are `LIGHT_DEF` in the page; `light.json` next to the page overrides them (website too); unsaved values stay in
        localStorage `sel.light.draft`.
      - Save = POST `/api/selector/light`, asked of walks-engine 11 Nov. It writes `flats\selector\light.json`, then the export's copy.
        Until it exists: "Copy settings". The Studio can open the panel with `postMessage({studio: 'light', open})` or `?light=open`.
        Save reads light.json back and answers on the button, in the status line and as a green / red toast at the top (Jano: "no
        response ... that it really has been saved").
      - "Selected flat" rows (Jano: "selected flat ... glows too much"): evening `hilift` (room light), `higlow` (window glow), `hiline`
        (outline opacity); day `hifill` (the X-ray's orange fill, 0.5) and `hiline`. Bloom also strengthens the glow (Jano's first
        save had bloom 1.23).
      - The selected flat is no longer its light x HOVER_LV (Jano: "some windows glow, some don't. Same with room light": the multiply
        burnt the export's lamp spots white and left lamp-less rooms dark). Its rooms go to a free flat's level, then an even screen
        lift (`uLift` in interiorMat = hilift x warm); its panes add higlow. glowTarget 2: lv 0..1 = status, 1..2 = the hover share.
      - The sun at dusk (Jano: "if sun is 0.5 degree under the horizon, shouldn't it still create lens flare effect and part of it be
        visible?"): `duskSun` in the page. Refraction (Saemundsson) + the 0.53 deg disc: the disc shows from -0.83 deg (sunset), at
        SUNSET_AZ, in the far scene 25 km out, so the terrain / city / our building hide it; a sky glow from -7 deg (`sunglow`), a
        warm low light while it is up (`sunL`, `sunlight`; 12 Nov, Jano: "the sun is behind the tall chimney but I still see the sun
        reflection on the roof" - now with shadows: 700 m up-sun, a +-160 m box, redrawn on a sun change and every 2 s; the city tiles
        cast in the evening, not the trees' pictures), glare + lens flare by how much of the disc is seen
        (`sunflare`; a 32 px probe render with the real materials and a magenta disc, so the screen-door veil lets it through).
        In the model the hills to the WSW stand ~1.2 deg high: at -0.5 the sun is already behind them; it clears them at about +1.
        Sun height slider -12..+3. `window.__selector.sun()` = {h, seen, up, vis}. Not in ?panobake. lightAt's sun cut-off moved from
        -0.5 to -0.833 (walks-engine commit 4c25926, 11 Nov).
      - The far city's picture is rendered again when light.json is newer (selector_city `far_pano`).
      - 12 Nov (Jano: two bright streaks on our roof at -4.5, "I still see the reflection"): they were the afterglow fill light's
        highlight (glowL, a directional light from az 255 at 10°, no shadows). In the evening the page patches three's
        `lights_fragment_begin`: a directional light without shadows lights only diffusely (its specular is put back after RE_Direct);
        sunL (with shadows) keeps its highlight; the sky reflection (envMap) is unchanged. FP_V 5 (the far picture is made again).
      - No zoom (13 Nov, Jano: "Starting point is maximum zoom out ... It must fit the whole screen"; "probably we should turn off zoom in/out
        altogether"): the camera keeps one distance (`applyZoom`, `camDist`): the start distance, with the view angle widened from the page's
        own up to 75 deg until the building's box fits 94 % of the picture from 16 bearings x 6 heights (`fitDist`); only past 75 deg does the
        camera go further, to at most `CAM_MAX` = min(125, 1.25 x startdist). Again on every resize. Measured: 1280 x 760 -> 62.6 m at 42 deg,
        420 x 860 -> 62.6 m at 60 deg (at 90 m the camera had stood inside a neighbour). In the Studio zoom works while the Light panel is
        open (to set the start view). The hints no longer mention zooming (sk / en / de).
      - Start view (12 Nov, Jano: "set starting position and zoom"): Light panel → Start view → "Use this view" / "Go to start" /
        "Page's own", saved with Save as `startaz` (compass bearing of the camera from the orbit centre), `startel` (deg up),
        `startdist` (m; phones × 3.3/2.1 evening, 2.6/2.1 day) in light.json's view part; 0 = the page's own start (`goStart`).
      - The see-through cone (withFade) is fully transparent now (12 Nov, Jano: "100% transparent"), no screen door.
      - The glow (bloom) starts at `LT.bloomfrom` (1.15; Light panel row "Glow starts at"); it was a fixed 0.75. Jano asked (12 Nov) "why
        this facade here glows so excessively?": the white plaster at the SW corner, lit by lamp D's pool and an uplight, had passed 0.75
        and glowed like a lamp. At 1.15 lit walls stay under the threshold, while lamps and lit windows keep a smaller halo. Checked in
        stills at 0.75 / 1.15 / 1.6.
      - Interiors (12 Nov, Jano: "inconsistency in glow between flats", A25 selected flared, A26 didn't): their light rolls off softly to
        `INT_CAP` (0.92 × bloomfrom, at most 1.1) in interiorMat. Before, each flat's ×0.85–1.15 and the selected flat's lift pushed
        some rooms' lamp spots over the glow threshold. `window.__selector.hoverFlat(id)` / `.light` {LT, apply} are there for checks.
      - Facade relief (12 Nov, Jano: "tiny 3D relief as real facades do?" - "yes, do it"): zm_master `PALETTE[...]["nrm"]` = normal maps
        made from the photos.
        - Plaster: the grain, ±0.3 mm.
        - Brick: the joints 6 mm back (mortar = less red, thin lines only), plus grain.
        - `material()` wires them through a Normal Map node, and the glTF exporter carries them as normalTexture. `ZM_RELIEF=0` = off.
        - floodlit's uplight follows the normal map (`rel`, USE_NORMALMAP).
        - It needs a building.glb rebuild (the Studio's model build, not during bakes). At selector distances it barely shows (tested by
          attaching the maps at runtime); it is for close-up / street-level views.
      - Window light on the facade (12 Nov, Jano "do 1 and 2", 2 = windows lighting their surroundings): `buildSpill` (from buildGlow's
        per-flat panes)
        - A 0.5 m grid of irradiance vectors within 3.5 m in front of every pane, plus the dominant flat (Data3DTextures).
        - `spillLit` adds diffuse × the flat's light now × dot(normal, vector) × `SP_K` 0.75 × LT.spill (Light panel "Window light on the
          facade"). Frames, rails and blinds get 0.25 of it. Soft cap 0.3 × albedo (12 Nov, Jano: "the sides of window openings
          emit excessive glow": the reveals by narrow windows had reached the bloom threshold).
        - No occlusion.
        - `window.__selector.spill()` for checks.
      - Frames, railings, aluminium are matte painted metal in the page (12 Nov, Jano: "should be matte color and reflect much less"):
        metalness ≤ 0.15, roughness ≥ 0.7, env 0.3. The glass reflections are unchanged (Jano: "exactly like this").
      - 12 Nov bug: the cut layers were marked `cut` in layers.json, but `cut` is citytiles layerEdits' own key (project-cut outlines).
        The mtd layer's edits failed and its 514 trees were never added (Jano: "lot of trees disappeared"). The key is now `bcut`.
      - 12 Nov, A / B (Jano: "do A every time and B not every time ... make sure nothing flickers"):
        - A (live, always):
          - The moon (moonL) casts shadows. Its shadow camera is fixed on the orbit centre: no swimming.
          - The moon's sprite is in the far scene.
          - The evening AO (`aoTwin`: GTAO's normals pass with twins of the real materials and their cut-outs) is in the code, but its
            default is 0. Tested in stills of one page: it darkened the whole facade and drew strips along the edges (Jano: "what
            happened here?"). By day the AO is as before.
        - B (a bake, sometimes): the evening uses only a dusk bake. That is the new extbake target `dusk` ("3D selector evening"):
          - extbake.dusk_light() takes the Light panel's evening (sky × k, afterglow, moon, as duskLights).
          - bake_exterior.py bakes it as an equirect environment (hemi sky / ground as radiance I/π, plus the afterglow lobe, az 255,
            el 10, σ 22°) and the moon as a sun lamp (az 105, el 30). Building, site, ground and roof only.
          - Page: `bakedSky(m, dusk)` drops the live hemi light (and, for dusk, the direct diffuse light) on baked materials.
            lightMapIntensity = scale × π × LT.bakek.
          - cutBuildingInside also cuts `LM_building`; buildGlow runs after the bake's model loads.
          - `?nightbake=walk` tries the daylight bake (it looked cold blue-grey; Jano: "not daylight bake but dusk bake").
          - Publishing (12 Nov):
            - `selector_bake_web.py target=dusk` writes `_export\selector_bake_dusk\`, and `r2publish.py selector-bake-dusk` uploads
              it as walk/selector-bake-dusk/ (where the evening page looks first).
            - hooks.py: the dusk queue line's after-bake publish goes there, and Publish → Website has a "3D selector's evening light
              (dusk bake)" line once exterior\dusk exists.
            - Dry run of bake_exterior.py target=dusk passed (2.1 MB, 4 maps). The Studio lists the target.
            - 13 Nov (Jano: the dusk bake's brick, hall B's roof, lawns and sidewalk flicker, the lawns show a grid - "the quick fix is
              publish live model instead of bake"): the evening is live again; the dusk bake only with `?nightbake=dusk` (`NIGHT_BAKE`).
              Measured: a 1 cm camera move changes ~11,000 pixels with the bake, 357 without. Cause not found yet. Published 13 Nov.
            - 13 Nov: Jano's Save in the Studio app did not reach light.json (both copies stayed 11 Nov's, cause unknown). His draft
              (the Studio window's localStorage `sel.light.draft`: duskalt 0.65, startaz 80.2, startel 13.6, startdist 62.6) was written
              to light.json by hand and published. Headless stills keep their own drafts in `%TEMP%\zm_sel_stills_profile`.
            - `r2publish.py selector-bake-dusk` uploads the selector page too (`--no-page`: the bake alone). The website's page was
              31 Oct's and doesn't look for the dusk bake (Jano, 12 Nov: "I hope in the morning the new bake will be published on web").
      - Hall B's bricked-up north openings (12 Nov, Jano: "merge these filled window openings so they are not visible"): shell() adds one
        brick quad per opening to the IFC mesh, in the wall's own plane, reaching to the hole's measured edges (the upper row's hole
        starts 15 cm under the opening). hall_b_windows' boxes sit 3 cm behind it. `ZM_HB_FILL=0` gives the old boxes. The boxes had
        taken the uplights differently (cause not found).
      - Textures without repeats (12 Nov, Jano: "the repeating pattern is non-photo-realistic"): `detile(m)` in prep.
        - S_plaster: hex tiling (3 random-offset samples on a triangle grid, cells ~1.1 tiles, weights^3).
        - S_brick: course by course (`zmCourse`, since 12 Nov evening; the band shift before still left lines every 1.13 m - Jano:
          "but there are still clear lines"). Every wall course (the seamless photo's 10, bed joints `ZJ` measured) comes from a random
          photo course of the same parity (the stagger kept), shifted by a whole number of bricks. The only edges are bed joints.
          Measured on a hall B render: the 1.13 m rhythm is gone.
        - Both get large-scale variation (`zmMacro`, ±3 %: at ±6 % a 24 m test wall showed clouds). The normal map is sampled the same
          way. `?detile=0` = off.
        - Jano, again ("Constant repeating pattern"): the hex tiles also turn / mirror (one of 8 per copy).
        - Brick, per brick: `selector_brick_ids.py` numbers the photo's bricks → `selector\tex\brick_id.png` (R = id, G/B = offset to
          the brick's centre). `zmBrickTint`: ±16 % brightness and a warm/cool shift per brick, different on every repeat (a
          decorrelated hash).
        - zm_master `_flatten` (ZM_FLATTEN=0 = off): the photos' own large zones are divided out (plaster σ 40 px, brick σ 110 px),
          and every brick is brought to the bricks' mean colour (the odd dark-red ones caught the eye on every repeat).
        - `_brick_seamless` (Jano: "still row pattern"): the photo did not tile vertically. It is now the 9 whole courses (rows 16–690)
          plus a copy of course 8, resized back to 754 rows. The band edge blend went (it drew ghost rows).
        - Test: scratchpad bigwall.py rebuilds a 24 × 12 m wall with the same steps in numpy.
        - The brick's relief (normal map) is also made from the seamless photo (`_brick_seam_src`). From the original, its joints and
          seam no longer met the colour's, and the uplights drew rows on hall B (Jano: "I meant brick rows on building B").
        - Plaster hex blend: linear weights with Heitz–Neyret's variance-preserving blend (`zmHexBlend`), grid turned 25°. The cubed
          weights had drawn the grid's rows.
      - The layer cut keeps buildings whole (Jano: "what is this fail in the picture back?" - a block across the boundary was sliced
        between 3D and the far picture). In selector_cut.mjs, a piece whose name isn't ground / road / green / paving (`FLAT`) and that
        touches the zone stays whole in 3D and none of it goes to the far part. At 250 m: mtd 6.9 MB in 3D, 0.4 MB far. FP_V 7.
      - Compass's brick (12 Nov, Jano: "apply the same thing on accord and matadorka living"): `mtdBrick`.
        MTD_Accord__t142 / MTD_MatadorkaLiving__t010 (their IndianRed, 128×80 in the web copy) get our S_brick map and relief, then
        `detile` as 'band'.
      - Night cut-out vs facades (12 Nov, Jano: "It's like you cut Byt 01 part of the building and shifted it"): a flat's floor faces ran
        under its outer wall, and the mask had cut the facade (dark strips at the corner pier and the slab edge). Past a flat's outline a
        mask cell now counts only inside the box of all flats on that floor (`fb`), where the outer walls lie outside. A first try (0.75 m
        off every cover edge) left the lofts' inner walls as black planes (Jano: "some black plane cutting through the building").
      - Interiors poking through the facade (12 Nov, Jano: "these brown stripes are cut through the building and protruding"; "black
        plane"): the export's floor slabs ran out through the outer wall. Separated with `?cutin=0` (no cut-out) / `?intshow=0` (no
        interiors).
        - interiorMat discards outside `uBox` (the box of the flats on that floor, set in cutBuildingInside).
        - Parts no lamp reaches get a floor of 0.24 × the tint; they had shown as black planes behind the glass.
        - The remaining black planes (Jano: "southern windows of Byt 01 and in the middle of A018 and A27") were the `<flat>_back`
          backstop boxes' sides inside the rooms; a ray from the camera hit `a28_back`. They are now one even dim wall (`uBack` 0.5 ×
          the tint, not the export's dark vertex light × 0.5). Debug: scratchpad ray.js lists what a ray through a pixel hits.
        - The backstops also reached into neighbours' rooms: the lofts overlap in height, and A28's box stood in A18's double-height
          room as a one-sided separator. A backstop fragment is now discarded where cutBuildingInside's unit mask (`UNIT_MASK`) names
          another flat (`uOwn`).
      - Tone (12 Nov, Jano "do 2"): AgX tried at matched brightness (×0.6). It was flatter and greyer at dusk, and the afterglow and
        windows lost their colour, so Neutral stays. `?tone=agx` tries it.
      - The evening sky is a photo (12 Nov, Jano: "yes" to a real dusk sky; "the opposite side of sky with moon and stars? The stars look
        also not realistic").
        - Source: Poly Haven Qwantani Dusk 2 (Pure Sky), CC0, downloaded with Jano's OK to `assets\hdri\qwantani_dusk_2_puresky_4k.hdr`.
        - `flats\selector_sky.py` (own RGBE reader) writes `selector\sky\dusk.jpg` (4096, 144 KB), `dusk_m.jpg` and `dusk.json`
          (peak_u = the afterglow's column, horizon colours).
        - The page turns the photo so the glow lies at SUNSET_AZ, and darkens the side away from it (`LT.skynight` 0.3).
        - Stars: magnitudes −1..5.5 with the real count, each drawn only where flux > the sky's brightness × `SV` 0.3 (`?starsv=`),
          dimmed by air mass near the horizon, ~1 px points. The brightest have a faint glow; no Milky Way.
        - The moon: a 1.0° full moon (it was a 7° cartoon), value-noise maria, limb darkening, warm, faint halo.
        - `?sky=painted`: the old painted sky.
        - The photo's glow was a broad white dome up to ~30° (Jano: "where is this glow coming from? the sun is almost behind the
          horizon"). It does lie at the sunset (checked: the glow's column is az 254, the sun disc sits in it at `?duskalt=1.5`). Over
          that bearing the sky above ~3° is taken down by `LT.skyglowcut` 0.5 (σ 38°), so it stays a band over the hills.
      - 12 Nov evening, smaller fixes:
        - No stars in the afterglow (duskOf > 0.25 below 40°). Jano: "what are these 3 stars here?"
        - The layers' fairy lights at 0.3 m and 0.35× (they had bloomed as glowing columns on Compass's facades).
        - Castle floodlight k 0.5 (was 1.1; "glowing too much").
        - Kamzík a faint emissive 0.12 × its colour at night (`kamzikLit`; "a tiny little bit more visible").
        - Note 115 (one window flickered when the camera moved): the interior export has a wall's two sides at one place, behind
          A23's west window. interiorMat now pushes back faces 4e-6 in depth (gl_FragDepth). Checked: 1 cm camera steps keep the
          window's mean at 106.0 ± 0.1.
      - Compass's plaster and tower (12 Nov, Jano: "apply our plaster also on matadorka living"; the round tower "plain gray rectangles,
        no reflection at all, no shape").
        - `mtdBrick(m, 'plaster')`: their T013 nodes (OMIETKA_A5, the source of our photo) get our S_plaster map, relief and hex tiling.
        - `plasterWorld`: MTD_MatadorkaLiving (no UVs, vertex colours) gets the grain in world space, only on light wall faces.
        - `towerClad`: Stavba M's round tower is part of their MTD_Ground mesh (a cylinder, page centre (−55.29, 42.66), r 15.72,
          fitted from rays). Inside its skin: aluminium panels (metal 0.55, roughness 0.32–0.40, sky env, joints 1.1 m × 3.1 m,
          per-panel tone).
        - Glow note 118 (a master tile's wall, tile −1151_−2567, page (74.6, 20.9, −85.6)): not reproduced in headless stills;
          City windows / lamps / spill / flood at 0 changed nothing there.
      - Note 113 round 4 (the arch moulding on A's south, taken over from blender-scene-4d). At the ends the moulding fell apart into strips:
        its three mm-thin coats (stone render, Barva 26, Barva 23) lie mm apart over the insulation.
        - zm_master: in the moulding's own pieces (IfcBuildingElementParts wholly in IFC x 9.3–16.5, y −0.6..0.7, z 8.85–11.3) the thin
          coats go and the insulation is the moulding, in plaster (`ZM_N113_COATS=0` = off).
        - The round-2 drop of wall-facing coat faces is now off (`ZM_N113_BACK=1` brings it back).
        - Checked in the Studio's selector from four angles; answered on the note (status done).
        - 13 Nov (Jano: "finish the molding there is still bricks on some parts"): the gable's top stood 6.2-6.8 cm over the moulding's
          top along the arch, so the 4 cm plaster band left a brick line on top; the band is 10 cm now (the moulding is ~11 cm tall).
      - The master's tiles are cut at the boundary too (12 Nov, Jano: at 150 m "those glowing buildings are outside of the radius but
        still glowing" - "do 1").
        - Tile glbs carry `_BID` per vertex, so selector_cut.mjs keeps a building whole when any of its triangles is near, and none of
          it goes far. The terrain is cut by triangle; points (trees, lamps) go near / far by position.
        - selector_city.py: tiles the boundary touches are cut (`cut_layer("tile_<key>")`). The near part replaces web/t_<key>.glb in
          the copy, and the tile gets `far_url` (the page's ?panobake loads `/__far/<far_url>`). When pending they are restored whole.
        - At 150 m the 4 tiles are 0.2–0.4 MB each (mostly the terrain photo, kept whole) and the copy is 13.2 MB. FP_V 9.
        - Castle floodlight k 0.22.
      - The low sun's shine (sunL specular) on the city's and the layers' materials × `SUN_SPEC_CITY` 0.15 (`?sunspec=`). Note 118's glow
        was the sun at +0.65° shining off neighbours' facades into the bloom (Jano found it: "Back to saved" put the sun at −4.5°).
      - Hall B's roof in the evening (Jano: "I don't think it should show so black"): S_roof_zinc reflects the dusk sky (skyEnv, 1.6 ×
          LT.roofsky) and its colour is × `LT.rooflift` 2.5. The reflection alone hardly showed from above (dark zenith).
        - The far-picture render hides every sprite in the far scene: the moon, moved there on 12 Nov, had been baked into it as a
          second moon. FP_V 8. from the eye (12 Nov, Jano: "Only buildings in which the camera gets
        inside of"; zoomed out, buildings in front stay). `?fadenear=` m.
      - Layer trees clear of our walls (Jano: "why there is again tree coming out of the facade?"): `clearOfOurWalls` in the page. A
        tree whose trunk is within 1 m of building A or hall B (boxes), or whose crown would lose > 40 %, goes; the others get a
        crown ending 0.3 m short of the wall. Compass's row along hall B's north side stood 1.3–2.1 m from it with 1.8–3.5 m crowns.
      - cutBuildingInside sets `customProgramCacheKey = 'cutinside'` without the earlier keys. It still works (its onBeforeCompile
        chains), but keep that in mind when adding another material patch.
    - 11 Nov (Jano: Outputs = "baked 3D selector with radius set by me and exactly same output as will be published"): the 3D / far
      picture split comes from the Exterior's Panorama tool, `_surroundings\boundary.json` outputs.selector - a circle (r) or an outline
      (its `tiles_3d`, whole tiles); none saved = 1,500 m. selector_city.py writes `city\boundary.json` (+ sig); the far picture keeps it
      as `bsig` and a picture of another boundary isn't used; selector_build.py counts boundary.json as a city source and takes a lock
      (exit 3 = busy). The Studio's live view reads `/walk/city/boundary_doc.json` but has no far picture (all live). `window.__selBoundary`.
      Tested 11 Nov with a test server and test boundaries (none / circle 600 / 3-tile outline, copy and live): right tiles, no errors.
    - 12 Nov (Jano: "why is size of 60m radius still 21MB?"; "I want to see the results ... in Outputs tab ... adjust the radius"):
      - The layers are cut at the boundary. `selector_city.cut_layer` runs `flats\_selector_tools\selector_cut.mjs` (gltf-transform 4.1.1 +
        draco3dgltf, `npm ci` there; CPU ~10 s).
        - city\<layer>.glb keeps the triangles within the shape + `CUT_MARGIN` 5 m.
        - `_export\selector_far\<layer>.glb` (never uploaded) holds what isn't wholly inside; the far picture renders it (`/__far/` in
          selector_pano.mjs, `L.far` in the page).
        - Cache: selector_far\cut.json. Weights for the Panorama tool's estimate: `_surroundings\layer_weights\<id>.json` (10 m grid).
        - No far picture for the boundary (`pending()`, e.g. a bake is running or paused) → the layers go whole.
        - At 60 m: mtd 11.6 → 2.0 MB, roads 3.0 → 1.7 MB.
        - 13 Nov (Jano: buildings "missing windows"; the Master Session found it): prune now keeps unused attributes (`keepAttributes`).
          It had dropped the master walls' TEXCOORD_0 (no texture uses it; citytiles draws the windows from it), so the cut tiles had
          windowless walls. Compass's Neoreal block lacking parts is a different matter: its web copy (city_mtd_web.glb, walks-engine's
          "lighter far off") loses __t003 / __t005 and most of MTD_Neoreal - asked of walks-engine.
        - 13 Nov (Jano: "simplifying the facades of their buildings which are facing away from our building ... only for 3D selector"):
          shape.json `cull` {c, r} (selector_city.py, layer mtd only, `ZM_SEL_CULL=0` off): in the near part a triangle goes when its front
          looks away from the orbit centre and every vertex lies more than r out along its normal (never seen from the front by a camera
          within r). r = the page's CAM_MAX + 8 m (86 m with startdist 62.6). Saves little: mtd near 8.4 -> 8.1 MB (~100k of 2.2 M
          triangles), because most of Compass's triangles face sideways or up. The weight: MTD_Ground 634k triangles, MatadorkaLiving 279k,
          Neoreal __t005 120k, Sectors_DJ 118k. Checked from three sides: no holes. The far picture and the Exterior are untouched.
        - Tried the same day (Jano: "yes, add it and try it"): meshoptimizer 0.25.0 in `_selector_tools` (pinned), shape.json `simplify`
          {c, rcam, px} - 20 m cells, borders locked, error <= px x the camera's closest distance (`SIMP_PRUNE=1` also drops pieces under
          it; `SIMP_WELD=0` skips the weld). Off: selector_city.py doesn't pass it. At 1 / 2 / 5 px mtd's near part went only 8.1 -> 7.7 /
          7.65 / 7.6 MB: the camera (62.6 m round the centre) passes within ~20 m of Compass's buildings, where a pixel is a few mm. Their
          layer is 7.2 MB geometry + 0.5 MB pictures.
      - The far picture's mesh tears at depth jumps (13 Nov, Jano: "we still have far buildings distortions even at radius 250m"): a grid
        triangle whose corners' distances differ by more than `FP_TEAR` 1.15 (`?fptear=`) is left out, so a building's edge against the land
        behind no longer stretches into a slanted wedge seen from off the picture's eye. What stays: buildings in the picture are seen from
        its eye, not from the camera, so near the boundary they sit a little off.
      - The far picture's eye is the camera's own height (13 Nov, Jano: "yes, try second option"): panoBake's H0 = the orbit centre's y +
        startdist x sin(startel) (27.4 m for 62.6 m / 13.6 deg; o.h overrides; 60 m without a start view, as the day). FP_V 10. In a still
        from the west the slanted shapes under the Matadorka tower stand upright; the evening picture 1.4 -> 1.1 MB.
      - 8 far pictures (13 Nov, Jano: "buildings in background are still messed up" - "2 yes"; "this fix is high priority, because I prefer
        to have as small radius as possible"): the evening's far picture is `FP_VIEWS` 8 views, each taken from a point on the camera's own
        orbit circle (startdist / startel round the orbit centre) and holding `FP_HALF` x 2 = 130 deg of horizon centred through the centre,
        at `FP_RES` 2 (5916 px a view, ~45 px a degree; the 360 deg picture had 23 and looked soft). Files city\farpano\night_<k>.json/.jpg/
        _mask.png (+ _m), night.json = the index {v, source, bsig, views [{name, az}], trees}. The page (`farPanoViews`) fetches the view
        nearest the camera's bearing when first needed and keeps the old one up until it is in. The day keeps one 360 deg picture. FP_V 12.
        - Trees stay out of the pictures (each was stretched down to the ground behind it as a dark streak over the far blocks). panoBake
          writes the trees beyond the 3D boundary to night_trees.json (13,702: from the impostor instances, all trees rebuilt as pictures via
          `setTreeRange(0, ∞, far point)`, kind found by the square's size in treekit\web.json, h = sz x height, r = sxy x width / 2), and the
          page plants them live with citytiles' `addLayerTrees` under the mtd layer. `?fptrees=1` (ZM_FP_Q for selector_pano.mjs) bakes them
          into the picture instead, for comparing.
        - `FP_TEAR` is off by default (1e9): the 1.15 tear also tore distant ground seen at a shallow angle (pink sky through the land -
          published at ~10:40, fixed by the next upload).
        - selector_pano.mjs: Browser.close waits at most 3 s (it had hung after the last view). selector_city.py counts the far picture as
          2 of the 8 views + night.json + night_trees.json for the Outputs note. All of it stays automatic: selector_city's far_pano renders
          when the copy, boundary, light.json or FP_V change.
        - Checked against `?farpano=0` (everything live): same bearing 231, the blocks crisp and the trees separate.
      - Loading bar for the surroundings (13 Nov, Jano: "can we make loading progress bar for 3D selector ... after that everything just
        starts loading"): `#lp`, a classic script before the module wraps fetch (GET http(s) only, not /api/, not blob:) and counts bytes from
        Content-Length against Resource Timing; `window.__lp.start(T.loadingMore)` when the building's loader goes; gone after 1.2 s idle,
        then no more counting (the Studio's own polling had kept it at 99 %). sk / en / de texts.
      - Slowness on the website (13 Nov): `cf-cache-status: DYNAMIC` - Cloudflare does not cache .glb by default, so every file comes from
        R2 each time (mtd's 7.7 MB took 21 s vs building.glb's 2.2 MB 0.5 s); browsers keep 5 min (`max-age=300`). Fix: a Cache Rule for
        3d.ziegermill.sk (eligible for cache, edge TTL) - Jano's dashboard setting, not made.
      - Phones (13 Nov): the credits (`#attrib`) at 5 px, below an open card (card z-index 5, credits 3); the card fits the visible height
        (dvh, scrolls inside); the card's "Chodba pred bytom" link is hidden (`cCommon`).
      - Orbit at one height on the website (13 Nov, Jano: "fix the rotation trajectory only to single horizontal circle ... only left / right";
        "adjust the compass accordingly"): `EL_LOCK` (not in the Studio; `?ellock=0|1`) pins OrbitControls' polar angle to the start view's
        startel, orbitBy ignores vertical moves, html.ellock hides the gizmo's up / down arrows. fitDist then checks only that height.
        In the Studio, a "Website camera" checkbox next to Light (localStorage `sel.websim`; 13 Nov, Jano: "add checkbox to studio to
        simulate web site") gives the same camera: start height, the website's distance, no zoom. While the Light panel is open, the
        camera is free (`webCam()` / `elLock()` in the page).
      - Compass's waste containers by our west street: lids slipped / twisted in the web copy (city_mtd_web.glb, also uncut), fine in the full
        city_mtd.glb - sent to the Master 3D model session (13 Nov).
      - What a visitor downloads (13 Nov, resource timing, evening, 250 m): ~21.6 MB - mtd 7.7, roads 3.7, interiors 2.4, building.glb 2.2,
        tree models 1.7, city tiles 1.5, far picture 1.3, the rest ~1. The Studio adds /api/notes (12.4 MB with photos) and walks-engine's
        /walk/exterior/balconies.glb (2.3 MB). The Outputs note's MB leaves out our building, the interiors and the trees.
      - Published 13 Nov ~10:40 (Jano: "ok"): `r2publish.py selector` - 27 files, 19.0 MB (light.json, the moulding, the cut tiles' windows,
        Neoreal whole, no zoom, the far picture torn + from 27.4 m, lighter interiors and streets). Still Studio-only, not on the website:
        walks-engine's balconies.glb and windowparts.js, which selnotes.js adds in the Studio - to be built into the selector's own copy.
      - Streets layer lighter for the selector (13 Nov, Jano: "yes"): city_roads was 3.74 MB, of it 1.29 MB `ROADS_Lamps` (59 lamps,
        287k triangles, ~4,900 each) and 1.37 MB of paving pictures (kit lawn / cycle / pavers at 1024 px). selector_city.py gives the roads
        shape `simplify_mesh` {ROADS_Lamps: 0.01} (meshoptimizer, whole mesh, 1 cm; the camera comes no nearer than ~15 m) and `tex_max`
        512 (gltf-transform textureCompress + sharp, JPEG 82); `ZM_SEL_ROADS_LIGHT=0` off. Then the selector's Draco re-encode: 1.25 MB. The
        layer had gone up as the Exterior stores it, since it lies wholly inside the circle; cut_layer now uses the near part whenever it
        was made lighter. The Exterior keeps the full layer.
      - 16 Nov: the Exterior's `planting` layer (city_planting.glb, 1,364 plants as EXT_mesh_gpu_instancing, 0.58 MB, no _web copy) is in the
        copy. selector_cut.mjs cuts an instanced node by instance (near = within the shape + margin, far = outside the shape; the mesh
        stays whole); before, it tested only the template at the node's origin. Old script `flats\_bak\selector_cut_1116_before_instances.mjs`.
      - 16 Nov evening: the Exterior's `cars` layer (city_cars.glb, the Greenery session's tools/park_cars.py; 2 cars so far, E20 / E23) is in
        the copy. Jano: "yes, lighter version" - a layer wholly inside the boundary now goes in as the cutter's Draco re-encode when that is
        under 0.8 x the file (cars 2.6 -> 0.7 MB). The cutter's prune keeps single-colour textures (`keepSolidTextures`): without it the
        cars' paint became colour factors, which citytiles' layerMaterial ignores (white cars). Old scripts
        `flats\_bak\selector_city_1116_before_lighter_whole.py`, `selector_cut_1116_before_solidtex.mjs`. Road paint is 4 mm over the
        road since 16 Nov (walks-engine, city_roads.py PAINT_UP 0.004): no z-fighting seen in headless stills.
      - 16 Nov, brick at the real size (Jano: "go with squashed brick"): zm_master `BRICK_TILE` = 1.80 x 0.75 m (was 1.131 high;
        `ZM_BRICK_TILE_H=1.131` = Compass's own). The photo keeps its length (6 bricks = 300 mm modules) and is squashed only
        vertically: 75 mm courses. The page's brick shader works in tile fractions and was not changed (to confirm on the rebuilt
        building.glb). Test walls: `flats\_facade\squash_1116\`. Old script `flats\_bak\zm_master_1116_before_brick75.py`. The Master 3D
        model session builds the brick details (`flats\brick_details.py`, spec `flats\_facade\BRICK_DETAILS.md`); its hooks in shell()
        are added by this session, behind `ZM_BRICK_DETAIL`.
      - 16 Nov, later: the brick details are in. zm_master shell() calls `BD.plan`, tex_uv shifts the "brick" UVs per polygon
        (`BD.uv_shift`), build_selector.py links the part `BrickDetail` (33k triangles: jamb bats, jack arches, hall B's three
        arches; materials S_brick + S_brick_mortar); all behind `ZM_BRICK_DETAIL=0`, `ZM_BRICK_HEAD=C` = soldier courses.
        building.glb 2.3 -> 2.7 MB. Old scripts `flats\_bak\zm_master_1116_before_brickhooks.py`,
        `build_selector_1116_before_brickdetail.py`; the model before: scratchpad building_before_brick75.glb.
        Page bug found with it: cutBuildingInside's cache key was the bare 'cutinside', so S_brick and S_plaster shared one program
        and the first compiled won - in the evening the brick came out with the plaster's hex tiling (torn patches). The key now
        keeps the earlier keys. Stills `flats\_facade\brick_details_1116\selector\`.
      - 17 Nov (Jano, via the Greenery session: "3D selector should have same logic ... When it select the flat it lights up correct
        windows"): buildGlow gives a pane (a connected piece of glass) to the flat its inside point lies in - 0.7 / 1.2 / 1.6 m along the
        pane's largest triangle's normal, either side (level glass: below), against the flat's volume (outline + height), not its box.
        Checked: every flat's panes were already right by the old nearest-box rule (0 moved of 697 panes). The only wrong ones were
        ~50 triangles of common windows (corridor west ends, the stair core's north window, a corridor glazing by A11), which lit with
        the flat next to them: now id `common`, a steady dimmer light (`nightStatus` 'reserved'), never the hover. `?panes=box` = the
        old rule; `window.__selPanes` = the counts. A per-triangle normal is wrong (a pane's edge faces look into the neighbour).
        Old page: `flats\_bak\selector_index_1117_before_panes.html`.
      - 17 Nov (Jano, on Greenery's dusk still: "what are these black lines?" - A's east parapet corners, a thin line down the 6.NP wall):
        not holes. The IFC's layered parts end in the facade's plane (a parapet's wool layers and concrete core, a cross wall's end), so
        two faces lay in one place (0-3 mm, same direction): black bands in Cycles. build_selector.py now drops a face lying wholly on a
        larger plaster face of another element (plaster everywhere; concrete only on the parapets, IFC z > 25.6), among the faces that
        are in the model; `ZM_COPLANAR=0` = as before. 152,780 -> 151,239 triangles; rays from 4 sides + top, old vs new: no holes.
        Old script `flats\_bakuild_selector_1117_before_coplanar.py`. The Exterior's bake has its own `drop_stacked`. 17 Nov also: the planting layer's 14 kinds checked (cut-outs fine).
      - 19 Nov (Jano, via the notes session: "significantly reduce the 3D selector's download" - 27 MB in 85 files; "I agree with all ideas").
        Local only, not uploaded. Measured in headless Edge, evening, 250 m: full 24.2 MB (3.0 MB until the building shows), light 9.8 MB.
        - Page: the building first (`BUILT`), then the city through one queue (`queued()`, 3 files at a time: streets, the master's tiles by
          distance, tree kit, planting, mtd, cars, bins, hatches, ivy), the interiors last (when the loading bar has finished, at most 40 s).
        - Two levels (`DETAIL`, `window.__selDetail`): light = our building, streets, near tiles, trees, far picture (no mtd, cars, ivy,
          planting, interiors); full = all. Picked once the building is in (its download < 4 Mbit/s, data saver, a phone-sized touch
          screen, memory <= 2 GB), or `?detail=light|full`, or the switch bottom right (`#detailSw`, localStorage `sel.detail`, reloads).
          Open: in light the master's present buildings stand where Compass's planned ones would (the mtd layer's rules go with it).
        - selector_cut.mjs: shape `simplify_all` {error, prune, flat_uv, no_normals, min} and `tex_format` 'webp'. selector_city.py: cars
          3 cm + prune + flat_uv (2.76 -> 0.83 MB, 570k -> 44k triangles; `ZM_SEL_CARS_LIGHT=0`), ivy 512 px WebP + 3 cm (3.8 -> 1.26 MB;
          `ZM_SEL_IVY_LIGHT=0`). Run `python selector_city.py` after changing the cutter (selector_build.py doesn't see it as a source).
        - mtd (8.3 MB) tried, not applied: plain simplify gives almost nothing (flat-shaded, unwelded: 2.19M -> 1.66M triangles even at
          40 cm); normals dropped + weld + 5 cm: 4.8 MB (1.31M), 20 cm: 4.4 MB - the page would have to flat-shade it. Not near 2 MB.
        - Later 19 Nov (Jano: "We definitely want Compass in the light model ... The old city is not even option"; no smaller 3D
          radius - "the pictures got smeared and blurred"): selector_city.py makes a second cut of mtd, tag `light_` ->
          `city\light_city_mtd_web.glb` (normals dropped, welded, simplified to 20 cm + prune, face normals put back (`renormal`),
          pictures 256 px: 5.7 MB of 8.3; `ZM_SEL_MTD_LIGHT=0` off), layers.json `url_light`; the page's light level draws it. Light is
          then 15.5 MB. A mesh without normals gave black blocks (the page's materials read the normal attribute), hence `renormal`.
        - Old files: `flats\_bak\selector_index_1119_before_light.html`, `selector_cut_1119_before_light.mjs`, `selector_city_1119_before_light.py`.
      - The far band reaches down to the boundary (`boundaryNear`: A0 to −50°, 2×2 samples); farCam.near follows the picture (≥ 1 m).
      - 22 Nov far-picture test (Jano: "keep the version with 36 pictures but decrease their quality"; "yes, run the test"). Bake options
        (URL of the bake, via `ZM_FP_Q`): `?fpviews=N`, `?fpres=r` (views' sharpness, FP_RES 2 = default), `?fpsplit=m` (the views hold only land
        nearer than m; one more picture `_sky` = the land past m, 360 deg from the orbit centre, `?fpskyres`; index `sky`), `?fptrees=1`.
        Sandboxes `scratchpad\sb150` / `sb100` (copies of _export\selector, `sbrun.py`: selector_city with OUT / FAR / BOUNDARY patched).
        Found and fixed on the way (local page, all boundaries): building.glb's flat `Ground` (800 m) and the page's disc are drawn in the near
        scene over the far picture - at 100 m they hid half the view (a hall, the chimney's foot); `groundClip` ends them at the boundary + 5 m
        whenever a far picture is used. With fptrees pictures the layers' trees past the boundary go into the picture and only those within
        are planted live (they had drawn over buildings now in the picture). Result at 100 m, 36 views at half sharpness + sharp skyline past
        1.5 km: no smear at mid-bearings, softer far city; 3D saves ~3 MB (mtd 8.3 -> 6.4, tiles 1.55 -> 0.66) but the views are 0.43-0.58 MB
        each (jpg 350 KB, depth json 150 KB, mask 54 KB), so a full turn would load 16-21 MB of pictures (today 8.9). Old files
        `flats\_bak\selector_index_1122_before_fpsplit.html`, `selector_pano_1122_before_fpsplit.mjs`.
      - 24 Nov: the selector and our building's exterior have their own session ("3D selector and Exterior"; the Master Session no longer
        edits those files). Its test tools are in `flats\_selector_test\` (outside `_export`, so no upload takes them):
        - `sbrun.py <name> cut|all|stills`: selector_city.py's build pointed at a sandbox copy `_selector_test\<name>\` (its own boundary.json,
          far parts and far pictures; the real `_export\selector` is never touched). `all` and `stills` wait for a bake's end themselves.
        - `stills.mjs`: stills of a copy from points round the orbit in headless Edge, served on `[::1]` so the page behaves as on the website
          (no Studio panels, the website's camera). It waits for every layer's model and for rendered frames (in software a frame takes
          seconds: stills taken after a fixed time showed views before their far picture was up - a false "missing middle distance").
          It prints what the page downloaded. `STILLS_NOFAR=1` adds each view without the far picture (what is really 3D). With
          `ZM_FP_CPU=1` it runs in software: ~7 min to load, ~2 min a still, CPU only - allowed during a bake.
        - `freecam.mjs` (`sbrun.py <name> free <out> <cams.json> [query]`): stills of a copy from free cameras, day view by default
          (`&night=0`; the orbit's limits and the see-through cone off). cams.json = [{name, pos / look [model x, model y, height],
          fov, near}]; `near` leaves out what stands nearer (our own building when the camera is inside it). Two stills a camera:
          `<name>_all.jpg` (no trees, lamps, cars, ivy) and `<name>_master.jpg` (the city master's tiles alone - Compass's planned
          blocks stand right in front of the west neighbour's walls). First use 24 Nov: `stills\neighbour\` (cams `neighbour_cams.json`).
        - `topview.mjs`: a cut's two parts from above (3D in colour by height, the far picture's part grey, the boundary orange).
        - Measured with it, today's 250 m copy: 26.8 MB on the first view, 34.6 MB after a full turn (our building + interiors 5.1, layers
          15.9, far pictures 8.9, tree kit 2.0, tiles 1.6, page 1.2).
      - 24 Nov, the 100 m boundary test finished (Jano, 22 Nov: the 3D radius as small as it goes without smeared far pictures). All in the
        sandbox `_selector_test\sb100\`; nothing uploaded, `_export\selector` untouched, and every new rule is off until Jano picks a boundary
        (they change what the far picture must hold: turning them on for good needs FP_V raised).
        - The two open faults:
          - Tall things leaned: Compass's model is a few huge meshes (MTD_Sectors_DJ: 235k triangles from 39 to 441 m; the chimney is three
            "Ground" meshes), so "a mesh touching the zone stays whole" kept blocks 400 m away in 3D and sent the chimney, 135 m out, to the
            picture. selector_cut.mjs `shape.blocks` {h 2.5, cell 1}: every triangle reaching above h is drawn onto a 1 m grid, the grid's
            connected patches are the blocks (36 in mtd); a block touching the zone stays whole, any other goes whole to the far picture;
            low triangles wholly on a block's footprint go with it. `shape.tall` {h 40, r 400, slim 4}: a tall block's tall part (cells over
            40 m, spreading through cells over 32 m, grown 2 m) stays 3D; in the master's tiles a building over 40 m, or 4x taller than
            wide from 12 m (the twin flues, 33 m), stays 3D - also on tiles past the boundary (web.json `tall3d`; the page's `in3D`).
          - Dents in the lawn at the line: `shape.clean` - a level triangle (normal within 60 deg of up) crossing the circle r + margin is
            clipped to it (triangle x disc, arcs in chords 1.5 cm off; new vertices take every attribute by weight). Steep ones stay whole.
          - selector_city.py turns them on by env, for tests: `ZM_SEL_BLOCKS=1` (mtd, roads), `ZM_SEL_TALL=1`, `ZM_SEL_CLEAN=1`. With them off
            the cutter's files are byte-identical to before (checked on roads, mtd and a tile at 250 m).
        - Far pictures for it: `ZM_FP_Q="&fpviews=36&fpres=1&fpsplit=1500&fptrees=1&fpfmt=webp&fpgrid=0.5&fpskyres=1"` - 36 views at half
          sharpness + one skyline picture past 1.5 km, as WebP with the mask in its alpha, the depth grid halved. 37 pictures in 117 s on
          the GPU, 6.9 MB in all (0.19 MB a view). `fpskyres=2` (16384 px wide) is more than some devices load: three.js halves it.
        - Result, stills from 8 bearings on the GPU (`_selector_test\stills\sheet_100m_8bearings.jpg`, pairs against today's copy
          `pair_095.jpg`, `pair_185.jpg`, `pair_230.jpg`, `pair_275.jpg`; four of the bearings lie midway between two views, the worst
          case): chimney and flues upright, no holes, no dents, the middle distance sharp but a little softer than 3D, its trees painted in.
        - Download, first view / after a full turn: 100 m 22.9 / 29.6 MB; 250 m today 26.8 / 34.6 MB. The 3D saves only 3.9 MB because
          the weight is close by: our building + interiors 5.1, Compass within 100 m 6.5 (its round tower alone is 640k triangles), ivy
          2.4, tree kit 2.0, streets 1.5, planting 1.2, lawn 1.0. Those are the next places to look, not the radius.
        - Memory of the headless selector page (Master Session, 24 Nov: declare what a queue job really takes): stills 4.4 GB at the
          peak, the far pictures' render 6.2 GB. Queue them as 5 and 7 GB, one browser at a time.
      - 25 Nov, the visibility cut (Jano: "whatever is never seen ... not only compass but also city model, let's remove them totally"),
        a sandbox test, nothing uploaded, the Exterior and the walks keep their full models:
        - `_selector_test\vis_probe.js` (in the page) + `vis_probe.mjs <copy> <out.json> [N] [query] [WxH] [scale]` (`VIS_MOBILE=1` = phone):
          the website's camera (websim: start height and distance, no zoom) at N bearings; every page material patched to write a
          per-triangle id at the end of its fragment shader, so the page's own discards (see-through cone, night cut-out, layer cut,
          alpha test) count; rendered at scale x the screen in chunks of ~1.2 M triangles. Transparent, instanced and landmark meshes
          are not judged (kept whole, no occluders). `vis_run.cmd` = desktop 1600x900 evening / day / light level + phone 390x844
          evening / day, 144 bearings each (~30 min). 11:40 run: 0.69-0.86 M of 3.0-3.2 M triangles seen (light level 0.45 of 1.72 M).
        - `_selector_tools\vis_cull.mjs <src> <dst> <ring> <vis.json...>`: keeps the union of seen triangles + `ring` rings of corner
          neighbours (1 mm), in building.glb, interiors.glb, surround.glb, city\*.glb and city\web\t_*.glb; a mesh it can't match (node
          name, count, first triangle) stays whole; Draco again; report `<dst>\vis_cull.json`.
        - `vis_all.cmd <ring>` (queue, 6 GB): city copy refresh, the 5 probes, sandbox `vis_sb`, the cut, stills start + 8 bearings
          dusk / day of both copies (`vis\st_before_*`, `st_after_*`), `vis_diff.py` (red where they differ) -> `vis\diff_dusk`, `diff_day`.
        - Jano, 25 Nov (note 138): "let's go with 100m and see how you can save on removing what's not visible". `sb100_all.cmd <ring>`
          (queue, 7 GB): sandbox sb100 at 100 m with the 24 Nov rules + 36-view WebP far pictures, the 5 probes (`vis100\`), the cut into
          `sb100cut`, stills of both.
        - For the real copy: `flats\selector_vis.py` - `probe [ring=1]` (queue, 6 GB, ~30 min, holds the selector build's lock: the copy
          put back uncut, the 5 probes into `_export\selector_vis\probes\`, then apply), `apply` (cuts in place, via vis_cull.mjs
          `VIS_FILES` / `VIS_REPORT`, only the 3D files byte for byte as probed; if any probed file changed or went, every cut file goes
          back uncut from `selector_vis\uncut\` and the cut stays off until the next probe), `off`, `status`. selector_build.py's build()
          and r2publish.py's selector upload call apply after their build (inert without probes). Old scripts
          `flats\_bak\selector_build_1125_before_vis.py`, `r2publish_1125_before_vis.py`, `vis_cull_1125_before_files.mjs`.
        - 25 Nov: tiles cut to nothing at 100 m (0 triangles) broke every probe (`toFixed` of the missing first triangle); vis_probe.js
          skips meshes under 3 corners (old `flats\_bak\vis_probe_1125_before_empty.js`). `sb100_vis.cmd <ring>` = sb100_all's probes, cut
          and stills without the rebuild.
        - Sandbox results 25 Nov (stills.mjs "downloaded", first view / after the full turn): live 250 m dusk 27.4 / 35.2 MB, day 25.2;
          250 m + cut dusk 20.6 / 28.4, day 19.4; 100 m dusk 23.6 / 25.1, day 23.8; 100 m + cut dusk 17.5 / 19.1, day 18.9 (cut 35.0 ->
          27.0 MB on disk, 8.35 -> 6.92 M triangles). Stills `_selector_test\vis100\st_100*_{dusk,day}`, sheets `vis100\sheet_100cut_*.jpg`;
          diffs 0.1-1.1 % of pixels, no holes seen. Faint see-through boxes in the day sky at 135 / 270 deg are in the live 250 m copy
          too (not the cut's; cause not traced).
        - 25 Nov 16:45, made real (local copy only; Master uploads once Jano has seen the stills): `_surroundings\boundary.json`
          selector r 100 (tiles_3d dropped, the cutter picks the tiles), selector_city.py ZM_SEL_TALL / BLOCKS / CLEAN default "1",
          selector_pano.mjs default far picture query `FPQ` (ZM_FP_Q replaces it), selector\index.html FP_V 13. `_selector_test\real100.cmd`
          (queue, 7 GB): selector_build.py, `selector_vis.py probe ring=1`, stills `_selector_test\stills\real100_{dusk,day}`. Old files
          `flats\_bak\boundary_1125_before_100m.json`, `selector_city_1125_before_100m.py`, `selector_pano_1125_before_100m.mjs`,
          `selector_index_1125_before_100m.html`.
          Ran 18:31-19:14 (the copy was already built at 100 m by then: far pictures v13, 37 views, cut 100): probes on all 338 3D
          files, cut 35.0 -> 27.0 MB; downloaded dusk 17.5 / 19.1 MB, day 18.9 MB, as the sandbox; stills vs sandbox differ only in far
          tree leaves (`vis100\diff_real_*`).
        - 25 Nov 20:05, cars out (Jano: "remove those cars from HQ views and from selector ... remove them from the exterior altogether
          and leave only cars in visualizations"): `_surroundings\city_layers.json` layer `cars` on false, in_outputs false (the
          Exterior, the selector, the 3D walk and the HQ views' signature all read it; old `flats\_bak\city_layers_1125_before_cars_off.json`).
          parked_cars.json / city_cars.glb kept for visualizations (switch the layer back on). extsurround's own cars were already off
          (ZM_OUR_CARS, 4 Nov); surround.glb's Cars group is empty. still_render.py (engine) still adds parked_cars.json's originals to
          HQ views - Common Studio fixed it (engine main 2533c02): left out while the layer's in_outputs is false, `cars=1` puts them in
          for a marketing still; a bake already running keeps its frozen engine copy (with cars). Rebuild: `_selector_test\real100_nocars.cmd` (q1737),
          stills `stills\real100nocars_{dusk,day}`. The far pictures kept the cars past 100 m (their check knew only FP_V, source,
          boundary, light): selector_city.far_pano now also renders them again when the copy's layer list changes
          (`city\farpano\layers_sig.json`; old `flats\_bak\selector_city_1125_before_farlayers.py`); `_selector_test\real100_far.cmd`
          (q1739, 21:44): far pictures again, cut 34.1 -> 26.2 MB, downloaded dusk 16.7 / 18.3 MB, day 18.1 MB, sheets
          `stills\sheet_100_nocars_{day,dusk}.jpg`, no cars seen. To remake without cars: HQ views a01 (on Reuse) - a04, outside packs a01 - a04.
        - Old files: `flats\_bak\selector_cut_1124_before_blocks.mjs`, `selector_city_1124_before_blocks.py`,
          `selector_index_1124_before_blocks.html`.
      - 24 Nov, questions for Jano go into the Exterior as notes (his rule of that day). The Studio connector's `note_add` makes notes in
        flats only ("the Exterior's notes are made in the page"), so `flats\_selector_test\add_exterior_notes.py` saves them through the
        Studio's notes API as the page does (PUT `/api/notes/<id>?flat=exterior`; pos = the page's metres, cam {x, y, z, yaw, pitch, mm},
        author claude, a `key` so an open one is not made twice; GET `/api/notes` lists `[{id, data}]` - the number is `data.n`). Open:
        #136 which way the chimney's doorway faces, #137 the scanned brick (A / B / C or today's), #138 the selector's 3D radius.
      - 24 Nov, two faults found on the way and fixed:
        - selector_city.py `baking()` read a single matching process as "no bake" (`(...).Count` is empty for one object in Windows
          PowerShell 5.1; now `@(...).Count`). A cloud bake has only one such process (run_pipeline.ps1 -cloud), so the far pictures
          rendered on the graphics card beside A01's cloud bake for 3 min on 24 Nov (its pod phase; reported).
        - selector_pano.mjs: with `fptrees=1` pictures an older `<light>_trees.json` left in the folder went into the index, and the page
          planted those trees live over the picture's own. It is removed now. Old script `flats\_bak\selector_pano_1124_before_treesfix.mjs`.
      - 24 Nov, scanned bricks for Jano's pick (open from the Asset quality session): `flats\_facade\scan_1124\walls_close.jpg`, `walls_mid.jpg`,
        `walls_far.jpg` (2.4 x 1.2 m, 8 x 4 m, 24 x 12 m walls), made by `make_walls.py` there. Today's brick next to three Poly Haven scans
        (CC0, `<Library>\assets\tex`, there since 22 Nov) laid in our format - 300 mm module, 75 mm courses, running bond, course by course as
        the page's brick shader does:
        - A `red_brick`: red, even, grey joints (6 bricks x 20 courses a tile, running bond as it is).
        - B `brick_wall_09`: brown-grey multi, flush joints (10 x 30).
        - C `yellow_brick`: buff London stock, light joints. It is in English bond; only its 13 stretcher courses (the even ones) are used.
        - Not offered: `brick_wall_001` (dark clinker, big bricks, 14 courses), `red_bricks_04` (dark red, bond with headers).
        - Flat pictures in even light: colour and pattern only. After the pick: the scan's normal / roughness maps into zm_master's
          PALETTE, and the page's brick shader needs the tile's own courses / bricks count (it assumes 10 courses x 6 bricks today).
      - 24 Nov, the chimneys (Jano with three photos, `flats\_ref\chimneys\`: "I took picture of chimneys. Maybe we could also paint them
        accordingly"). In the master both are plain prisms: tile L0 -1151_-2567, building 240 (the Matador chimney: 7.8 m wide, 119.8 m,
        136 m from us) and 241 / 242 (the twin steel flues: 2.4 m wide, 32.8 / 32.7 m, ~185 m out); landmarks.json has only the castle and
        Kamzík; Compass's layer carries the chimney too (MTD_Ground__t113 / 114 / 116).
        - `flats\landmark_chimneys.py` (geo venv python; the engine's geo_glb writer) -> `flats\_surroundings\landmarks\`:
          `chimney_matador.glb` (40k triangles, 162 KB) and `flues_steel.glb` (both flues, 19 KB) in the engine's landmark form (metres
          from `corner_jtsk`, x east / y north, z = Bpv, nodes `lm_<material>`, normals + COLOR_0), `chimney_matador_local.glb` /
          `flue_steel_local.glb` (origin at the foot of the axis, +x = the ladder / doorway side, for a look at them) and
          `landmark_chimneys.json` (files, corners, ids).
        - Where they stand, read from the master's tile: in ZBGIS all three are towers (the tile table's rows of kind "t"), 7264 the
          chimney (foot 135.97, top 255.77 Bpv), 7266 / 7267 the flues (tops 169.15 / 169.01). The _BID rows 240-242 change when the tile
          is rebuilt - never use them as ids. The chimney's ladder side is turned to the north-west: an estimate from the sun in the photo.
        - The chimney: tapering concrete shaft with formwork strips, lift joints every 2.5 m and rain marks under the galleries (vertex
          colours); three steel galleries; caged ladder beside the doorway, not into it (Jano, 24 Nov: "the ladder doesn't lead to the
          opening. It goes next to it"); blue paint strokes down the middle third (our own shapes, no lettering copied); at the top a red
          steel cage (a dark deck 7 m across at 115 m - the lidar's ring, 3.5 m under the rim on the far photo - on struts, eight posts,
          rings, braces), inside it a weathered-red rim, then under the deck four bands of ~3.6 m, white / red / white / red (Jano:
          "should be white/red/white/red"; measured on the far photo at 17 px a metre: 3.6 to 18.5 m under the rim); doorway.
        - Sizes (Jano: "what is the size difference of our model vs. 3D city model vs. compass model?"):
          - The lidar's 0.5 m surface model (ÚGKK DMP2, `<Library>\geodata\ugkk_lidar\_unpacked\ExportDMP2\dmp2.tif`; the 22 m window is kept
            as `flats\_ref\chimneys\lidar_dsm_05m_45x45.npy`): rim 118.3 m over the ground; seen from above, the galleries' outer edges are
            10.5 m across at 13 m, 9.1 m at 33 m, 7.4 m at 77 m; the top's ring 4.6 m with its bore. Less a 0.95 m deck each side the shaft
            is 8.6 / 7.2 / 5.5 m there (+-0.5 m), and by the same taper about 9.6 m at the foot (the foot itself is hidden under the decks).
          - Our model follows that: 118.3 m, 9.6 m at the foot, 4.6 m at the top, galleries at 13 / 33 / 77.5 m.
          - The city master's prism: 119.8 m, 7.95 m at the foot, 4.8 m at the top - no measure: the engine's rule for a ZBGIS tower (a
            point with a height; radius = height / 30, the top 0.6 of it; the lidar's highest cell near by for the height).
          - Compass's: 119.4 m over the street (its top at 119.04, its plinth from -2.9), 9.8 m at the foot, 5.3 m at 100 m, 3.6 m at the
            rim, a gallery at 107-111 m; its axis stands 0.8 m west of the master's tower.
        - Looked at beside the photos with `_selector_test\chimney_stills.py` (lmshot.mjs + `lmview\`, software, a light queue job) ->
          `_selector_test\stills\chimneys\cmp_*.jpg`.
        - Not in any view yet. Agreed with the engine session (24 Nov): it adds a landmark type "model" to geo_master_landmarks.py
          ({type, name, src = our .glb, the ZBGIS ids, clear_r}; the step copies the file into the master and rebuilds the one tile), and
          makes citytiles and geo_city_blend keep COLOR_0 / a picture on a landmark that has them (today they rebuild plain colour). Files
          and ids were sent. Compass's own chimney parts must go on the layer's side before the chimney is named in a project (never both
          at once).
        - `flats\_surroundings\` (city_mtd.py, city_mtd_web.py and the rest the Surroundings session wrote) is this session's since 24 Nov
          (Master Session); the city master and walks_engine\geo stay the engine's. The switch is in city_mtd.py: `chimney_off()` in
          `clip()` takes Compass's own chimney out - by place, since it is spread over five nodes (MTD_Ground 36k triangles, __t005
          11k, __t113, __t114, __t116; 52,153 in all by the dry check): what rises over the ground within 5.6 m of its axis
          (-120.98, 87.48 model metres, 0.8 m west of the master's tower) and what reaches over 6 m within 9 m - when
          `ZM_MTD_CHIMNEY=0`; default: theirs stays. `python city_mtd.py chimney` only says what would go. Old script
          `flats\_bak\city_mtd_1124_before_chimney_switch.py`.
        - For the finished file there is `flats\_surroundings\city_mtd_chimney_out.py` (geo venv python; `out=`, `check=1`): an exact splice
          - only MTD_Ground and MTD_Ground__t005 are decoded, filtered by chimney_off's rule and encoded again with the engine's writer,
          the three chimney-only nodes leave the scene, every other node's bytes stay (checked bit for bit with geo_glb.read: 229 -> 226
          nodes, 58.0 -> 57.6 MB). clip() is not used for it: it re-derives the whole layer and runs trees_fix.
          - Tried and dropped: writing the file again with gltf-transform's Draco. The encoder drops duplicate faces all over Compass's
            model (MTD_Furniture 48,126 -> 42,936 triangles, MTD_Ground_Glass 191,788 -> 176,983). The selector's cutter writes its
            copies that way since 12 Nov - so the selector's Compass has always been without those duplicates (not seen as a fault).
        - The engine registered both on 24 Nov (its commit 54ceccd: landmark type "model" in geo_master_landmarks.py, defs in the master's
          landmarks.json with our `src` paths and tower ids; citytiles / geo_city_blend keep a landmark's vertex colours). Its copy in the
          master is a snapshot: after changing a model run `geo\.venv\Scripts\python.exe geo_master_landmarks.py only=chimney_matador,flues_steel`
          in walks_engine\geo (10 s; no tile rebuild unless the ids or clear_r change).
        - Live since 24 Nov evening (Jano: "let's put our chimney there - at the place of compass or city model"), local only:
          - 17:45 the engine named `chimney_matador` and `flues_steel` in `Zieger Mill.walks` surroundings.master.landmarks (its copy
            before: "Zieger Mill.walks.before_chimneys_24nov"); the tile's towers are lm_ nodes, no prism left.
          - 17:48 `flats\_surroundings\chimney_golive.py` (queue job): the splice over city_mtd.glb, checked bit for bit, then
            city_mtd_web.py (15.9 MB). `CHIMNEY_THEIRS` is off by default in city_mtd.py now (`ZM_MTD_CHIMNEY=1` = theirs back, only
            with the landmark un-named). Back: `flats\_bak\city_mtd_1124_with_their_chimney.glb` and
            `city_mtd_web_1124_with_their_chimney.glb` over the two files.
          - 17:59 the Studio's selector build: `city\web\lm_chimney_matador.glb` / `lm_flues_steel.glb` in the copy (web.json
            landmarks, `near` true), the far pictures rendered again.
          - Seen in three places, one chimney each, ours (`flats\_selector_test\stills\chimney_live\`): the Exterior at note 136's view
            (`exterior_chimney.jpg`), the selector's copy from five bearings (`b095.jpg`, `bstart.jpg`; its top is above the picture at
            the website's camera), A01's west door with the 3D outside (`a01_westdoor_engine.jpg`, the engine's still).
          - The same stills show the west neighbour's photographed walls in the selector's copy (`crop_neighbour_start.jpg`): the cutter
            keeps the tile's `fphoto_west_A` / `fphoto_west_B` nodes with their pictures; nothing to fix. At dusk the blue wall reads a
            little brighter than its neighbours (the photo is a daylight one).
          - Still the old chimney until Jano acts: the flats' HQ window pictures (each flat's next bake) and the website's selector
            (its next upload).
          - A landmark always loads live, whatever the selector's boundary (the page keeps landmarks out of the far pictures; citytiles
            puts one with `near` into the near scene). So at 100 m the chimney and flues stay 3D without the cutter's `tall` rule.
      - `selector_build.py studio` makes the city copy too, and the city is stale while its far pictures aren't the boundary's
        (`city_pending`). So the Panorama Save → the Studio's model build gives a new copy within minutes (not during bakes).
      - In the Studio the page reads the copy (`?live=1` = live sources). A note top left (`outputsBadge`) gives the boundary, the MB,
        "the Studio is making it" while the tool's saved boundary differs, then "Show it".
      - Tested in a sandbox copy (r 60): far picture 15 s; page 15.7 MB in all. From 200 m out, nearby far-picture buildings smear
        (the seam error).
    - 31 Oct (exterior note 41, Jano: "can you make their windows glossy same as ours?"): the page calls citytiles'
      `C.setGlassEnv(skyEnv(), 0.85 | 0.6 evening, 1)`, so the layers' glass (MTD ...) reflects the same sky as our glass.
    - 1 Nov (Jano: "A05 has incorrect polygon selector shape and incorrect floor plan. it's missing one room"): the tender gives A05
      room 2.04 across a load-bearing wall, so `_stage28\dxf_flats.py`'s grouping (walls < 0.22 m) missed it. Its `EXTRA`
      {(floor, unit): [room no]} adds such rooms (only within 0.5 m of the unit: the corridor has a 2.04 too). A05 = 55.9 m².
      The marketing plans ("Make plan") had been broken since the engine move: `_marketing\plancfg.py` / `dxfdoors.py` now find
      the engine's dxfrooms and carry PLANS; make_plan.py needs pymupdf (bakepanel now starts it with Python 3.14). Then
      `python selector_plans.py` (card plans) and `python selector_build.py`.
    - 5 Nov (Jano: "the street lights are just yellow circles but they don't light almost anything"): at night every lamp head
      (layers' extras.lamps, surround.json) throws a warm pool on what lies under it. `lampPools` / `streetLit` in the page: one
      top-down light map (0.5 m texels, E = h / sqrt(h² + r²) out to 3.2 h, a wide street-luminaire pattern), added to every lit
      material as albedo × colour × E (walls partly, nothing above the head); no real lights. `?lampk=` strength (2.0), `?lamps=0`
      off. The Exterior has the same (walks-engine `studio\lamppools.js`, commit 5186295).
      - Later (Jano: "I don't see the bulbs alight"; then "shouldn't the street lamp model have metal discs on top of them? ... The
        light doesn't seem to correspond with the design of the lamp"): only the diffuser glows (`lampLenses`, attribute `aLens`).
        Where a head has white faces (Compass's lamps) those; where it is one colour (the swapped post lamp bkx_bcefc510c220, all
        grey in the roads layer: frosted cone, then a 7 cm black disc cap) the side faces 0.08–0.45 m below the head's top. The cap
        never glows. `lampHeads`: a core (0.22 m, ≥ 3.5 px, pulled 0.2 m towards the eye) at the diffuser's middle and a halo
        (2.2 m, ≥ 10 px, lower half only) from its top, so nothing shows above the cap. Sent to walks-engine for the Exterior.
      - 6 Nov: one copy with the Exterior. The page imports the engine's `lamppools.js` (`/studio/` in the Studio, else
        `city\lamppools.js`, which selector_city.py copies like citytiles.js) and only wires it in (`streetLit` / `lampPools` /
        `lampLenses` / `lampHeads` are thin wrappers; level 1 at night). Jano, 6 Nov: the whole glass glows, the cap's underside
        too ("It should light up the whole cone from inside, the top disk from the bottom side").
      - Jano: "and what is this glow?" (a blown-out strip north of hall B): mtd's `extras.lamps` lists 9 of its 3.1 m site lamps
        twice, and they stand 5–6 m apart. Lamps within 0.5 m are merged (`dedupLamps`, lampPools), and the summed E goes through
        a soft knee to at most 1.25 (`lpKnee`, `LP_CAP`), so overlapping pools level off just above one lamp's light.
  - The stair / lift core (6 Nov, Jano: "where I expect the lifts there is opening to the side of the flats. And also on each floor
    there should be door to the hall with flat entrances"):
    - The night mask's "shell box within 2 m of the outline" covered the core for flats beside it, so its walls were cut away and the
      lit flats showed through. Past a flat's outline the mask now counts only the ground under the flat's own level faces in
      interiors.glb (`floorCover`, one cell in); A32's gallery over the corridor still counts.
    - The IFC has no front wall to the two lift shafts (IFC x 12.0–14.0, y 13.0–16.9; their door frames are the "HYDRANT" proxies).
      zm_master `shell()` adds it (lobby face x 14.12, 1.NP floor to the 6.NP ceiling) with two closed steel doors at every stop
      (`LIFT_STOPS_IFC`; `ZM_LIFT_FRONT=0` without). The Exterior's bake gets it at its next bake.
    - build_selector.py keeps the lobby's doors to the corridors (D14 1.NP/2.NP, D21 3.NP–6.NP) whole; no ray from outside
      reached them.
  - Railings (12 Nov, Jano: "some railings in the model are missing. can you review all of them?"): the IFC's are complete - every
    balcony (16 ESE, 12 WNW) and the roof (935 uprights, +26.17 to the 1.10 m rail) - as 10 × 40 mm flat bars 9 cm apart
    (IfcBuildingElementPart, style "Barva 09 - Zabradlie"). build_selector.py's see-from-outside rays had kept only 12-28 % of their
    triangles (a bar's long faces look at the next bar; side returns look into the next balcony) and 2,015 of 5,230 pieces went
    whole, so the returns and corners read as gaps. For railings the rays now pass through the other railings and the glass, and a
    piece goes in whole once any face is seen (`ZM_RAIL_SEEN=0`: the old test). building.glb 1.9 → 2.3 MB. Stills:
    `flats\_roof\railings_1112\`. Old script: `flats\_bak\build_selector_1112_before_railings.py`.
  - Blind guide rails (7 Nov, A01 note 55, asked by walks-engine so the Exterior matches its BLIND_RAILS): zm_master `shell()` gives
    all 188 Obj0003 blinds (114 windows) two 25 × 40 mm rails and the bottom bar under the head, by the engine's rule; champagne
    (`frame`) in the blind boxes' style "Barva 09 - Zabradlie, kastliky", as the flats (not "Barva 24", which build_selector drops).
    `ZM_BLIND_RAILS=0` without.
    - 18 Nov (Jano at A01's French window: the blinds' rails don't "look photo-realistic"; "standard for the whole building ... fix it in
      exterior 3D master model"; the engine's commit afddc04): a rail is a channel - a 3 mm web on the jamb, two 3 mm flanges, open
      towards the blind, a dark brush seal inside (`blind`); the bottom bar has a dark rubber lip. Same 25 x 40 mm outline.
      `ZM_BLIND_RAIL_SOLID=1` = the solid bars. shell() returns `rails_at` (start, count) and build_selector.py keeps those triangles
      whole (the outside rays lose a channel's inside). building.glb 2.68 -> 2.78 MB. Old script
      `flats\_bak\zm_master_1118_before_railchannels.py`. The flats see it after Jano's next Exterior bake.
  - Hall B inside + gym (18 Nov, the Master 3D model session's `flats\hall_b_interior.py` / `flats\gym_fitout.py`; Jano: hall B's roof
    structure and white walls, "Place running and bike machines to the windows on 2NP ... mirror at the back walls ... in master 3D
    model"): zm_master shell() calls `HB.drop_ifc_roof` + `HB.inside_plaster` before the brick plan (`ZM_HALLB_INSIDE=0` off);
    build_selector.py adds the parts HallBRoofFrame (4,428 triangles), GymMirrors (1,080) and GymStandins (2,808; our own blocks -
    the BlendKit machines never go into a glb, `GY.place_full()` is for Blender renders only), `ZM_GYM=0` off. Inside only: not
    culled by the rays, not in bake_exterior's GROUPS. building.glb 2.78 -> 2.82 MB. By day they show faintly through hall B's
    glass; in the evening hall B's windows are dark (its lights are off since 16 Oct), so nothing shows. Not added: HB.lights(),
    HB.hvac(), HB.roof_units(). Old scripts `flats\_bak\zm_master_1118_before_hallb_gym.py`, `build_selector_1118_before_hallb_gym.py`.
  - Interiors behind the lit windows (16 Oct, Jano: "real interiors, only much simpler ... stairs, mezzanines, furniture roughly
    visible"):
    - Source: walks-studio's `interiors_export.py` → `_export\selector\interiors.glb`. That's 37 flats, one node per flat
      (a01..byt03), already lit in COLOR_0. Re-run after furnish changes; it caches per flat.
    - In the evening view, every node gets a MeshBasicMaterial with vertexColors (curve pow 1.1 x 1.1), tinted
      lerp(white, warm, 0.45) x GLOW[status] x INTERIOR_K 0.95; sold = hidden. Rooms double-sided; each flat's `<flat>_back`
      box (its shell's box + 25 cm, facing in) front side only at half light, so a gap ends on a wall, not the sky.
    - The night glass is opacity 0.16 (env 0.15) once interiors load, no depth writes (two panes had shown their diagonals
      as an X). The glow panes are off in front of an interior (PANE_WITH_INTERIOR 0); hall B keeps its pane.
    - `cutBuildingInside()` (16 Oct, Jano: "this is some nonsense inside", "from this side also"): building.glb keeps the
      IFC's inner walls, floors and inner glazing, which stood in front of the rooms as moonlit navy planes. With the
      interiors on, a 25 cm 3D mask (a Data3DTexture) marks each flat: its outline from flats_geom.json shrunk 15 cm, plus
      its shell's box (interiors.glb, shrunk 15 cm) within 2 m of the outline (A32's gallery reaches IFC y 10.74 against an
      outline ending at 9.0). Every building material except frames, rails and blinds discards a fragment that is inside
      the mask or whose line of sight to the camera crosses it within 1.8 m. The facade's outer faces look away from the
      flats, so they stay. Day view unchanged. Checked 16 Oct, south and north close-ups: no navy left.
  - ONE MODEL FOR ALL VIEWS (Jano, 16 Oct): "always use same models for all views ... the same exterior as in the 3D
    exterior walk, same streetlights. Just turn off the buildings. When I add a note to move a streetlight it should move
    it everywhere." The selector's own generated street lamps were removed the same day. Asked walks-studio to export the
    walk's surroundings (extsurround / ext_layout, with swaps) once as `_export\selector\surround.glb` (groups Street,
    Neighbours, Trees_*, Lamps, Cars...), which the walk bake also uses; the selector then only switches groups per view.
    Done the same day: walks-studio's `ext_surround_export.py` writes `_export\selector\surround.glb` + `surround.json`
    (lamp lens points) from extsurround's own layout and swaps (re-exported after every exterior swap). The selector's
    evening loads it: Street, Lamps, Cars on (`?show=` to change), Neighbours / FarBlocks / trees off; each lamp is a
    PointLight (28, 18 m) + a small glow sprite. r2publish's selector folder carries it (3.9 MB, evening only).
  - Navigation is rotate and zoom only, around building A; building B is not for sale.
  - There is a rotation control bottom left. Its orange needle and "N" point to true north: the building grid's +y
    turned 61.2° towards +x (ASR north arrow "Severka 27" in E.2 Pôdorys 1.NP.dxf; the OSM outline gives 61.7°). The
    "south" facade really faces ESE (az 118°, ASR's "Pohľad juhovýchodný"). The IFC's site rotation (30°, location left
    at Archicad's default Prague) is not north.
  - 12 Oct (Jano chose option A, the live 3D page, over pre-rendered views; "the sun remains static - it always needs
    to shine on the facing side"; no trees in the selector):
    - a live sun that turns with the view (`placeSun()`, over the viewer's left shoulder, 40° up), with shadows;
    - a sky gradient, neutral tone mapping, and dark reflective glass;
    - Hall B (12 Oct, Jano: "the roof of building B is still ugly and the missing windows are like that in the IFC? small
      squares?"):
      - The IFC has no windows in hall B's long walls: 24 openings in the south wall, 10 in the north. The first fill
        (small-pane steel grids, see-through holes only) was my own guess.
      - Now `hall_b_windows()` follows the tender elevation E.15:
        - shop windows and glazed doors with pull bars at street level;
        - O14 single lights above, and O15 / O16 with a tilt sash and a glass French balcony;
        - slim champagne frames, no grid.
      - The roof is new: `hall_b_roof()` replaces the SketchUp RoofB and its caps. It is built on the IFC gables (west
        bay ridge 9.55 m, bays 9.50 m, valleys 7.10 m, ~25°). It has 0.5 m standing seams as geometry, ridge caps,
        valley and eave gutters, and openings for the IFC roof windows SO05–SO07.
      - The part names RoofB and RoofB_caps are kept for the exterior bake.
      - North wall: E.16 draws it blank, so its 10 IFC openings are bricked up in our model (Jano: "this seems to be
        correct").
      - Roof lights (12 Oct, Jano: "the roof on building B should have windows - you have some but I don't think they
        are correct"): the IFC's SO05–SO07 (4 small lights, west bay only) are left out (`shell()` keep mask). The tender
        site plan's 8 are built instead: 2 per bay on the east slope, 3.3 × 1.55 m, `HALL_B_ROOF_WIN`.
      - Sky (12 Oct, Jano: "more realistic colour and some sparse clouds"): an equirectangular sky painted in the page,
        with a deep blue zenith, a hazy horizon and sparse value-noise cumulus. The glass reflects it.
      - Hybrid B (`?hybrid=1`): the 3D selector bake as the ambient light under the live sun. It looked worse than A on
        12 Oct because that bake (11 Oct) predates the day's model changes.
      - Flat card (13 Oct, Jano: "show more information. Orientation, balcony size, show also small floorplan"):
        - new lines for layout (`rooms`), orientation (JV → juhovýchod / south-east / Südosten) and the exterior
          (type + area);
        - the small floor plan, cut from the marketing sheets by `flats\selector_plans.py` into `selector\plans\<id>.jpg`
          and `<id>_big.jpg` (opens on a click).
      - Exterior notes 6–8 (13 Oct) were done in zm_master: flat paver pads on the 24 parking spaces (`parking`, from
        `site_marks.py` `parking_pads`), roof lights with anthracite frames and dark glass (`rooflight`).
      - One Exterior bake (27 Oct, Jano: "does 3D selector need any baking at all?", then "yes" to one sunless Exterior bake for
        the Exterior, the flats' windows and the selector; no selector bake of its own):
        - `flats\selector_bake_web.py` (geo\.venv, Pillow) -> `_export\selector_bake\`: from `exterior\walk` once its exterior.json
          says `sunless` (the page adds its own sun - a sunny bake doubles it), else the old `exterior\selector`. Only the meshes with a
          "light" map + Glass (Draco copied, only renumbered); maps building 2048 / others 1024; ~3 MB instead of ~31.
        - `r2publish.py selector-bake` builds it, then uploads it as walk/selector-bake/. hooks.py `XB_SELECTOR` = walk, selector:
          their after-bake publish and the Website panel line "3D selector's light (Exterior bake)".
        - The page (Studio): baked/walk/ first, only when sunless (or `?bake=`); shows only the bake's light-mapped meshes + Glass.
        - To do after Jano's first sunless Exterior bake: tune `AMB` (set for the old even-sky bake).
      - Only version B (13 Oct, Jano: "leave only version B and remove version A. B looks slightly better when baked in
        full quality"):
        - The hybrid (bake as the sky light + live sun) is the page's default. It looks for the bake at
          `../selector-bake/` (R2, uploaded with `python flats\r2publish.py selector-bake`), then at
          `../exterior/baked/selector/` (Studio).
        - The live light alone is only the fallback (no bake, or `?hybrid=0`).
        - B draws the bake's own exterior.glb, so model changes show in B only after the next 3D selector bake.
      - Notes 5, 8, 9 (13 Oct):
        - grass in thin open gaps (`site_marks.py`, ≥3 sides within 3 m);
        - the IFC glass-wool strip M003 at the A–B junction is left out (`shell()` keep mask);
        - the parking pads sit 1.5 cm over the highest surface under them.
      - Website pushed 13 Oct (Jano chose "selector fix + all pending work"): commits 69dc4a0 + 1697cff on
        atelier-walkthrough.
        - The home button opens `https://3d.ziegermill.sk/walk/selector/index.html` (`NEXT_PUBLIC_SELECTOR_URL`
          overrides).
        - `/api/units` sends `Access-Control-Allow-Origin: *`.
        - `public/walk/selector` is removed from the repo.
        - The old local `public/walk` copies are in `git stash` ("old local public/walk copies ...").
        - For /admin online, Vercel needs `SUPABASE_SERVICE_ROLE_KEY` (Jano sets it).
      - All three points are with the architect: the missing windows in the IFC, which north openings close, and the
        missing roof. The 3D walks session adds them to the architect sheet.
    - The comparison still (Cycles) is `flats\selector_photo.py` → `_roof\selector_photo_B.png`.
    - Materials (12 Oct, Jano: "add the materials, but people, neighboring buildings no"; "the grass is artificial"):
      - textured plaster (`tex_plaster`), B's zinc roof with standing seams (`tex_zinc`) and a natural lawn (`tex_lawn`,
        SketchUp M_Grass and the ground fills);
      - the parking and road lines now follow the surface every 25 cm, and the studs are flush. They had been lifted
        to the highest surface within 0.5 m (a kerb): `site_marks.zat()`.
      - The page draws the paint with a polygon offset.
    - The Studio's baked "3D selector" view is separate (walks-studio); a baked sun can't turn with the view.
  - Until 12 Oct, the lighting was even (four equal diagonal lights + sky, no sun, no tone mapping). Shading comes from ambient
    occlusion (three.js GTAOPass): soft shade in corners, under balconies and in reveals. The flats' outlines and
    X-ray are drawn afterwards in their own `overlay` scene, so the AO doesn't see them. Fog only past 300 m.
- Master's roof plans (8 Nov, Jano: the existing hall by our garage ramp, "realistic roof ... without those blobs on top"; "Don't forget those rounded and triangle skylights"): `walks_engine\geo\geo_roof_plans.py` + `<Library>\geodata\masterratislava
oof_plans.json`, ZBGIS 7348062 + 7345141, tile L0 -1151_-2567. Planes fitted to the lidar (3-4 cm), 11 rounded + 9 triangular rooflights, 7 pieces of plant, 2 upstands; no trees on it (the tree finder took greenish glass for crowns). The photo stays on the shapes (`photo_shift` 0.2, 1.7 m). A plan's change rebuilds only its tile. Before / after: Blender renders of the tile. Then Jano: "do all of them except C E I" - plans for 7345296, 7347218, 7345493, 7347126, 7347599, 7347241, 7347696, 7345159 (same tile; zones may have `poly`, rooflights kind `flat`); they show once `geo_master_build.py project=<file.walks>` has rebuilt that tile. Then Jano on the hall: "do the roof from standing seam metal ... matte lightly reflective material akin to aluminium, similar color as the roof photo": the plan's `metal` {color, roughness 0.5, metallic 0.6, seam [0.55, 0.05, 0.04] m} puts its zones and upstands into the tile's node `roofs_metal` (material `metal`, no photo; citytiles reflects `setGlassEnv`'s sky, geo_city_blend `plain_metal`, geo_web_set carries it). Plant keeps the photo; the rooflights (Jano: "some frosted glass and make it glow from inside in the evening as other windows") are the plan's `glass` {color, roughness, glow, bars}, node `roofs_glass`, lit by citytiles' `cityLit`, glazing bars in the metal. The Exterior draws the master in grey, so its colour shows only in the walk's outside, the selector and the outputs.
- Master's block plans (12 Nov, city note 4, Jano: "this is Matadorka building. Can you make it nicer according to the picture? also
  neighboring buildings"): the new tower stood across two old ZBGIS footprints (7346577, 7346918), so its lidar roof ran 50 m down its
  sides with the photo smeared on them. `walks_engine\geo\geo_block_plans.py` turns the lidar's flat roof levels into clean blocks.
  The result is a roof plan with `blocks: true` and its own outline. Matadorka's facade is the new type 7 "ribbon" (white bands, long
  dark windows); the neighbours keep their own type and colour (`auto`). Plans: matadorka (tower ~85 m, base ~34 m, Blok B 19 m round
  the 11 m deck, street wing 14 m, grey annex), ne_towers (7347899/900/901: 75 m, 52 m, podium 13 m), office_6434. Tile L0 -1150_-2567,
  rebuilt 12 Nov. Stills: `flats\_surroundings\matadorka_1112\`. Compass's city_mtd.glb is Nová Matadorka, a different site.
  - 13 Nov (Jano: Compass's Neoreal block "missing windows"): `_surroundings\city_mtd_web.py` dropped every triangle under 0.2 m²
    beyond 100 m, which took Neoreal's whole facade and window parts and half its glass. Now buildings are in full within 200 m,
    glass goes by connected pieces (≥ 0.05 m²), and the ground's raised pieces keep 100 m: city_mtd_web.glb 11.6 → 15.6 MB.
    Old script: `flats\_bak\city_mtd_web_1113_before_pieces.py`.
  - 13 Nov: in the selector's web copy, the master tiles cut at the boundary lost their walls' TEXCOORD_0, so their facades showed
    no windows: `_selector_tools\selector_cut.mjs` prune() needs `keepAttributes: true`. Told the selector session; it's their file.
- One source (8 Oct, Jano): `flats\zm_master.py` holds everything that makes the building look the way it does - the
  material `PALETTE` (where the selector and the walkthroughs disagreed, the walkthroughs' values won), `ifc_key()` (IFC
  style -> material, the walkthroughs' rules), `shell()` (the IFC with a palette key per triangle: old-mill brick zones,
  reveals, white slabs), `site()` (SketchUp site parts with the roof B fit, roof caps, rooftop plant). `build_selector.py`
  only chooses what the selector shows. Next: `flatifc.py` (the walkthroughs' outside context) onto it - that changes
  Jano's next bake, so it waits for his OK.
- Rooftop plant (`rooftop_plant()`): a PROPOSAL, no HVAC project yet. On the main roof in the strip behind (north of)
  the roof-access pavilion (IFC x 11.5-20.2, y 14.3-16.8), closed by a 2.16 m acoustic louvre screen of the pavilion's
  height and colour, so it reads as part of the pavilion (Jano: on top of the pavilion was ugly). Below the strip are the
  lift, its lobby and the stairs; only its west end (x < 13.9) is over Byt 03, and that is kept as service space by the
  door. Inside: 4 VRF outdoor modules over the core (8 HP; sized by cooling, ~85-90 kW - base heating is underfloor from an
  air-water heat pump on 1NP), with discharge cowls past the screen top; 4 exhaust fans over the stairs (2 kitchen
  ~5,000 m3/h, 2 bathroom ~3,000 m3/h) with slim stacks 0.84 m above the screen. Rubber-mounted frames on concrete
  plinths. Six 6NP flats: one compact heat-recovery unit inside each flat; on the roof only an intake + an exhaust
  cowl above each (12 cowls along the bench line and the north parapet, intakes >= 7 m from the kitchen stacks).
  Collector ducts from the 5 shafts away from the core (x 4-7 and 23-25.5): one insulated casing ~0.9 m wide, ~0.45 m
  over the paving with a wooden top - modelled as L-shaped benches west and east of the pavilion (along the corridor line
  IFC y ~9, then along the pavilion's side walls into the enclosure); the 4 core shafts rise inside via the 6NP lift
  lobby. The terrace design should keep them as benches / planter edges. VRF pipe runs
  (~60-80 m to the farthest indoor unit) are within usual limits; R32 will need leak detection in the smallest rooms.
- Model: `build_selector.py`, run with headless Blender. In the cloud it also runs with `pip install bpy==5.0.1`, with
  `ZM_FLATS` pointing at a copy of the inputs. It writes `flats\_export\selector\` (building.glb with Draco,
  flats_geom.json, plus the page).
- Inputs:
  - `_ref\ifc_260529.npz`: triangles of the ASR IFC `260529_model.ifc`.
  - `_ref\units_dxf.json`: 37 unit outlines from the DXF room zones, made by `_stage28\dxf_flats.py` (ezdxf + shapely).
    Rooms are grouped across walls < 0.22 m. The units are 2NP A01–05, 3NP A06–13, 4NP A14–22, 5NP A23–31, and 6NP
    Byt 01–03 + A32–34. Floors 4–6 have galleries.
  - `_ref\site_skp.npz`: from the older SketchUp model (`scene_v1_before_blendkit.blend`, read only). It holds building B's roof
    (`Konstrukcie_Krytina`, which the IFC lacks), the paving with the garage ramp, the terrain, and building B's east end
    wall.
- Rules baked in:
  - What you can see from outside is kept; all walls, slabs and stairs are kept so windows don't look hollow.
  - Underground only where open to the sky (the ramp); the garage gate is closed.
  - Blinds rolled up; no stairs on 6NP.
  - Old mill = brick texture (`tex_brick`: the old Austrian format 290×140×65 mm in 10 mm joints, a 2.4×2.4 m patch
    where every brick differs - mostly buff, some cream, a few ochre / darker, the odd grey; mottled, worn edges, uneven
    joints; average sRGB ~`#DBCDAB`, as the ASR visualisations; textures exported as JPEG): building B (from the A–B link wall at IFC
    x 29.66), and in building A the old mill box (IFC x 0–30.2, y 0–11) up to the top of 3NP on every outer side that
    shows (south facade, west wall's south part, east wall above B's roof, east end of the north wall), plus the 4NP
    arch gable. Window reveals, sills and heads in those walls are brick too. Everything else of building A is white,
    slabs and balconies included, their tops too.
  - Frames, railings and copings (`Barva 09`): champagne, sRGB `#B0A48C`.
  - Building B's roof (SketchUp, an older design) is moved +0.62 m in x (`ROOF_DX`) to sit on the IFC gables and
    stretched in y onto the long walls' outer faces (`roof_y`), light zinc grey; its six roof-light openings in the valleys are capped (`ROOF_HOLES`, caps follow the valley).
  - Paving: the pavements have light-grey slabs in running bond; small generated textures, UV in metres (`TEX`,
    `tex_uv`).
  - Exterior notes 1–5 (10 Oct 2026, done in `zm_master.py`; they show after a selector rebuild + exterior bake):
    - Streets and parking aisles are asphalt (`asphalt`, was herringbone). Dashed centre lines on the north street, the
      west road and the curve into Pri Smaltovni.
    - Hall B's roof is anthracite (`roof_zinc`).
    - Lines and solar road studs on the 24 outdoor spaces E01–E24.
    - Grass fills the ~26 m² of holes in the ground.
    - 31 Oct (Jano: "yes" to trimming our lawn to its real outline): `clip_to_plot()` cuts SiteTerrain and GroundFill to our plot,
      `_ref\site_plot.json` = the red dashed "hranica riešeného územia" of the tender's `ASR\PDF\zastavovacia situácia.pdf`, taken
      as vectors and placed by the buildings' outlines at 1:200 (~0.5 m). The old SketchUp terrain's wedges (over the north street,
      under Accord's block east of the A–B junction, past hall B's east end) are gone; the plot line there runs down to hall B's
      north face, so that strip is Accord's.
    - The lines, studs and fills come from `flats\site_marks.py` → `_ref\site_marks.json` (a 0.25 m raster of the
      model's own surfaces; the parking from `C:\ZM-WEB\supabase\seed\parking.sql`, the site plan placed on the IFC
      parking strips). `site()` adds them as `SiteMarks` and `GroundFill`. Rerun `site_marks.py` when the site changes.
    - Replies posted with the Studio notes API (scratchpad script).
- IFC levels (IFC z, floor → underside of the slab above): 2NP 3.23–5.83, 3NP 6.16–8.76, 4NP 9.09–14.24,

- 26 Nov, seasonal far tree pictures (Jano's seasons decision, pipeline.md): `flats\_selector_tools\tree_imp_bare.py` (queue, EEVEE,
  ~2 min) writes `<library>\geodata\treekit\web\<kind>_imp_autumn.png` (leaves mapped onto the kind's October colour, AUTUMN table,
  a fifth of the green kept) and `<kind>_imp_bare.png` (bark of the NEAR model - the far models' bark is a pole - framed by the far
  box, so imp / imp_box hold) for the 9 broadleaf kinds; `imp_bare_report.json` (bark triangles, crown_cover). birch_silver's own
  models have no bare branches (far and near bark a pole, its twigs inside the green leaf cards; the pole set aside as
  `birch_silver_imp_bare_pole.png`), so its bare picture comes from `flats\_selector_tools\tree_imp_bare_donor.py -- kind=birch_silver
  donor=maple_field_a` (queue, EEVEE): the field maple's near branches, leaves out, scaled to the birch's far box (x0.96 y0.97 z1.18),
  bark tinted white (BARK table); same framing (asserted against web.json). Sheet `flats\_selector_test\stills\birch_bare_sheet.jpg`.
  Common Studio switches them in citytiles ("The far trees' pictures by the season"), one rule for near and far (26 Nov): autumn
  from 15 Oct to the end of November's leaf fall, bare once under half the trees are in leaf (about 16 Nov - 15 Apr), else leafy;
  a missing file -> leafy. Near models' autumn colour is tinted in the page (no textures). Sheet `flats\_selector_test\stills\tree_seasons_sheet.jpg`.
- 28 Nov, window guards fixed to the window (A13 note 21, Jano: "this guard is not realistic. it needs to be attached also to the window ...
  general review of whole building"; the engine's build_ifc_flat.py GUARD_FIX, commit 9447651 - the same rule, so the Exterior matches the
  flats): zm_master `shell()` gives every glass guard end that stands > 6 cm inside its window's side (all on a mullion) a fixing profile
  up the frame (40 mm, window face to 8 mm past the guard, guard height + 10 mm) and two clamp plates (60 x 50 x 6 mm, 8 cm from bottom and
  top), in the guard frame's style and element (so rails_off drops them with the guard), K "frame", appended to `rails_at` so build_selector
  keeps them whole. 26 ends built, 24 kept (16 windows of `walks_engine\machine\night_25nov_tools\rail_ends_28nov.md`). `ZM_GUARD_FIX=0`:
  none. Old script `flats\_bak\zm_master_1128_before_guardfix.py`. Local selector rebuilt + cut (q2825, 26.6 MB); stills
  `flats\_selector_test\stills\guards1128\` (A13 O20.1, A20 O26.1). The flats' HQ views / outside files and the Exterior bake get it at
  Jano's next Exterior bake; nothing uploaded.
- 29 Nov, the light-stills rule (pipeline.md "Rule, 29 Nov 2026"): check stills of the selector / Exterior are the live page
  (`_selector_test\freecam.mjs` / `stills.mjs`, headless Edge on the graphics card, ~40 s with loading). Its default already loads least:
  the far pictures stand in for the city past 100 m - `&farpano=0` is heavier (707 files, 35.5 MB against 62, 18.4 MB). Blender
  stills: `roof_preview.py` 800x450, 16 samples (Eevee; Cycles on the CPU only beside a bake); `bake_exterior.py`'s dry `shots=` 800x450,
  16 spp denoised; `selector_photo.py` stays full quality (it judges render quality) and takes `check=1` for 16 spp, 800x450.
  `selector_pano.mjs` (the far pictures: an output, not a check) is on the graphics card already; `ZM_FP_CPU=1` only beside a bake.
  Old scripts `flats\_bak\*_1129_before_lightstills.*`.
- 29 Nov, building-only Exterior bake (Jano: "never run exterior bake automatically, except for bake of our own building - but in that
  case only bake our building, nothing else"; Studio side walks_engine 5522c06): `bake_exterior.py ... scope=building` bakes only the
  groups `building` (facade, windows, balconies, brick details) and `roof` (hall B), in the full bake's scene (street, neighbours, trees
  still shade it), then reads the target's last `exterior.glb` back, swaps its LM_building / LM_roof for the new ones and writes it
  again; every other map (site, ground, context, lawn, beds, sky, people) is copied unchanged. exterior.json: the old record with the
  two maps new, `building` {time, quality, spp, maps, source_time}, `rest_from` (the full bake the rest is from). No last bake of the
  target -> it stops (a full bake only when Jano asks). `extbake.BUILDING_ONLY = True` lets the Studio queue it by itself. Dry run
  29 Nov (scratch copy): the same 7 meshes and both UV sets; page stills `flats\_selector_test\stills\bakescope_{old,new}\` show the
  site, lawns and street unchanged. hooks.py / selector_build / zm_master queue no Exterior bake of their own. Old scripts
  `flats\_bak\bake_exterior_1129_before_scope.py`, `flats\_bak\extbake_1129_before_scope.py`.
- 29 Nov, the dusk bake's shimmer found (the decision "a test of a baked 3D selector at dusk", step 1; `_selector_test\flicker.mjs`, rounds
  1-5 in `_selector_test\stills\flicker1129\flicker*.json`): depth fighting - the bake's exterior.glb ground and site (15 Nov) lie in the
  same place as the city layers' roads, ground and lawns. 1 cm camera step from the start view, changed pixels (> 8/255, 1600x900):
  live, all lights but the sun 105,442; bake 141,069; bake with the city layers a hair farther (polygon offset) 110,775. Not the light
  map (blurred 2 / 6 texels 135k / 133k, half / quarter size 137k / 136k against 137k, all live lights 0), not any single live light (each
  alone on the bake 122-155k, live 15-90k). The 13 Nov counts (357 / 11,000) were another measure and can't be compared. Round 1-2's
  first runs were inside the hall (the URL with fadenear / ellock; now `?night=1` and `__selector.start()` - a check hook added to
  selector\index.html). The sun's glare probe moves after every step: its counts are left out. Rule: pipeline.md "shimmer or flicker -
  first suspect two surfaces in the same place". Steps 2-4 (a layered bake of our building on building.glb's second UV set) must keep
  the bake's ground / site from lying on the city layers (or draw the city a hair below them).
- 29 Nov, fresh-air inlets on the Exterior's windows (H7 "hidden kind", Common Studio 7a73494; flats\window_inlets.json, 44 windows):
  zm_master `shell()` adds a dark slot on each picked window frame's outer face along its top (10 mm high, 6 mm under the frame top,
  5 cm in from the jambs, 8 mm into the frame, 1.5 mm proud), "blind" anthracite, the window's element, added last (after the French /
  fixed windows' parts went); `keep_more` ranges -> build_selector keeps them whole. `ZM_INLETS=0` / `WALKS_STD_28NOV=0`: none. Stills
  `_selector_test\stills\inlets1129\` (A03 O10.2 south, a north window). Old scripts `flats\_bak\zm_master_1129_before_inlets.py`,
  `flats\_bak\build_selector_1129_before_keepmore.py`.
- 29 Nov, rule: overlapping layers - the higher one wins (Jano: "whenever there is conflict between city asphalt and our model, our
  model should win. The priority is 1 our master model, 2 compass model, 3 city model. If any of those overlap, keep only the highest
  one"). Where two of these lie in the same place (paving on asphalt, ground on ground, a wall on a wall), only the highest stays and
  the lower one is cut away there: 1 our Master model (building, site, paving, roof), 2 Compass, 3 the city layers. Never the other
  way round (the first q3353 took our paving off the city asphalt - wrong, replaced). Applies to the selector, the Exterior and the
  flats' outside; R32 (tools/layer_fight.py) finds the pairs and must show none left after a rebuild. Also pipeline.md's shimmer rule.
  Jano, 29 Nov (on our old street asphalt, 696 m2, against the 29 Oct "their streets replace ours"): "this is such general rule it should
  be applied even in future projects. just make sure, nothing breaks down, so make it reversible" - ours wins there too; reversible by a
  switch / per-pair exception; an engine rule for every project (Common Studio).
  RULE, 30 Nov 2026 (Jano: "I don't know which is which. I don't know into which model you did edits. So whatever was visible in
  exterior model until now, should win. Everything that was hidden, should go."): for any overlap, the surface that was visible
  (on top, what he saw and approved) stays and the hidden one goes - over the 29 Nov layer ranks where the two disagree. Never ask
  Jano which layer or model a surface belongs to: that is ours to work out.
  North street, 29 Nov night (Jano, after the two stills `flats\_selector_test\stills\ourswin\ab_north_street.jpg` - a: the city street on
  top, b: ours wins, our old SketchUp plate pale, no lane marks - first "a", then on asking why it is the city model: "I would move it to
  compass model"). The north street by the blue building (road, north sidewalk, kerbs, setts, lines, with note 157's levels) is a layer
  of its own, `mtd_north` (`flats\_surroundings\city_roads_north.glb`, "priority": 2 = Compass's rank), written by city_roads.py
  (north_split: the triangles within 8.6 m south / 6 m north of the north kerb's line, model x -60.3..139.4; ZM_NORTH_TO_MTD=0 puts
  it back into the streets layer and removes the layer). Not nodes inside city_mtd.glb: Compass's web copy stores positions at 14 bits
  (~1 cm over a 200 m part) - too coarse for kerbs and setts. Our old road plate (asphalt, road paint, the old grey) under it goes for
  good in build_selector.py (`_ref\north_street_mtd.json`, the outline; ZM_NORTH_PLATE=1 keeps it) - no exception needed.
  city_mtd.py / city_mtd_web.py read the streets through roads_read() (city_roads.glb + city_roads_north.glb), so their ground stays cut
  under the whole street; the selector page has mtd_north in its light level (LIGHT_L). Other readers of city_roads.glb alone, only
  when re-run: street_bins.py, city_parcels.py, the engine's grass_layer.py. Also ours wins at Accord's corner: city_mtd.py clip
  ours_win() (their joint patches off our site paving; ZM_MTD_OURS_WIN=0). city_roads.py's ZM_OURS_WIN (cut its asphalt under our
  plate) off by default. Old scripts `flats\_bak\*_1129_before_north2mtd.*`.
  30 Nov (q3457, job 20261130-013950-b27cd2, the final model before the dusk test): build_selector.py also drops our street plate
  (not the soil) inside Compass's project_cut (`_pcut_outline`; the page never draws it there; ZM_PCUT_PLATE=1 keeps it) - R32's
  536 m2 SitePaving x ROADS_Asphalt on the south street went; in the north band only triangles on mtd_north's ROADS_Asphalt
  (5 cm, parallel; a first by-region drop left a pale hole by our ramp's mouth). Left: white sawtooth gaps along that seam (the
  centroid test took triangles across the asphalt's edge) - fix ready, not applied: scratchpad patch_bs_seam.py (middle and all
  three corners on their asphalt), for the Compass-vs-city job after the dusk test. Stills `flats\_selector_test\stills\final1130`.
  q.py from Git Bash: never pass `cmd /c` as words (MSYS turns /c into C:/ - q3456 ran nothing); pass the .cmd path alone.
  Compass vs the streets layer (30 Nov, Master: Compass wins, Jano's notes 84 / 94 / 105 kept as exceptions until he decides):
  city_roads.py prio_cut() at the write cuts the streets' flat faces lying on a higher layer's (parallel, 5 cm, middle + 2 corners,
  big faces split first - layerprio's test; records layer_cuts.json "roads"). Under mtd_north always (ZM_ROADS_PRIO=0: nothing);
  under Compass's city_mtd.glb held - ZM_ROADS_PRIO_MTD=1 - because the dry run showed the rest is Jano's work too (note 110's plaza
  paving 167 m2 x -90..-70 y -70..-20, the west main road's asphalt 236 m2 x -110..-100): only the bits within 5 cm would go, a
  patchwork. Exceptions in code: ROADS_Kit* + PRIO_KIT_NODES (note 84), PRIO_SPOTS n105 (BLOCK105), n94. city_mtd.py ours_win also
  takes their joint skirts (uprights under 0 m within 3 cm of our site's surfaces) off our kerb at Accord's corner (x 39.8).
  Job prio1130.cmd (q3481, after the dusk test); stills `flats\_selector_test\stills\prio1130(_before)`. Backups
  `flats\_bak\*_1130_before_prio.py`.
  q3490 (job 20261130-051701-d86934, 30 Nov morning, after the dusk test's judge q3489): the seam patch is in (a few specks left
  along the seam, the sawtooth gone; R32 SitePaving x mtd_north 1.09 m2 where our edge triangles reach under their asphalt), streets
  under mtd_north 10.7 m2 out (ROADS_Under105's 6.8 m2 pair gone), Accord's skirts 36 faces out (the 1.05 m2 pair gone). R32
  `scratchpad\r32_prio_all.json`: 56 B, all Compass x streets / ivy, held for Jano (Exterior notes 27, 84, 94, 105, 110 reopened).
  Dusk test judged (flickerL.json): layered moves 10-26 % more pixels than live under a 1 cm step (old one-map bake +34 %).
  RULE (Jano, 30 Nov 2026, on Exterior notes 27, 84, 94, 105, 110: "so they were done incorrectly in city model. they should be
  transferred to compass model"): Jano's Exterior edits go into the Compass layer (Compass's rank, priority 2), never into the city
  model (the streets layer city_roads.glb or another rank-3 layer); Compass's own surface cut under them - one surface. Their levels
  stay his (note 110 set the plaza to the sidewalk's height, note 105 the street sunken): a snap onto Compass's level (snap_to_mtd,
  ZM_EDITS_SNAP=1) moved only some corners of each piece - steps and tilts - so it is off. Done for those five: city_roads.py edits_split / snap_to_mtd -> layer mtd_edits (city_roads_edits.glb; EDIT_BOXES n27
  west main road, n110 plaza, n105 block west of us, n94 walk; note 84's kit by its nodes, whole length; ZM_EDITS_TO_MTD=0: back);
  city_mtd.py edits_win (their flat faces under 0.3 m under the edits out; ZM_EDITS_WIN=0: off; city_mtd_pre_edits.glb = the file
  before that cut, what city_roads.py reads of it - so its next run doesn't shrink); city_mtd_web.py's far grid off them too;
  roads_read() merges both moved layers; the page's LIGHT_L / LORD have mtd_edits. Jobs edits1130.cmd: q3535 (moved; R32 big pairs gone; far panorama timed out
  - "day: the page did not offer __panoBake" - so its stills show far tiles live, unlit) and q3581 (round 2: the paint on the kit
  goes with it, the edits cut under mtd_north, Compass's low uprights within 3 cm of the edits out, the panorama again). Notes 27, 84,
  94, 105, 110 answered only after q3581's stills (stills\edits1130 vs stills\ovl1130). Pending: the peephole on the IFC door
  Rounds 3-5 (edits1130b.cmd, city_roads only): one node a name in city_roads_edits.glb (two ROADS_Paint); paint never a winning
  surface in prio_cut; a street triangle cut only when its middle and all 3 corners are covered (the 2-of-3 test left sawtooth holes
  showing Compass's pale ground along the kit's setts by note 94). q3687's stills (stills\edits1130) clean; notes 27, 84, 94, 105,
  110 answered Done with them, 30 Nov afternoon.
  Rounds 6-8 (30 Nov evening): prio_cut tests a point on a face by plan containment (not 5 cm beside) and splits nothing (the
  splits left T-junction cracks); city_roads.py writes positions at 20 bits; the selector's copies of the street layers (roads,
  mtd_north, mtd_edits) at 20 bits on one fixed box (selector_city.py pos_bits, selector_cut.mjs, vis_cull.mjs) - at 14 bits a mesh
  each file rounded its corners to its own grid and the seams opened 4-8 mm. q3823's close still by note 94 (stills\edits1130\raw\
  n94_specks_close_all.jpg) clean; notes 27, 84, 94, 105, 110 re-answered Done with q3823's stills.
  meshes' corridor face (Jano's F15: middle of the leaf, 1.50 m, domed dark lens) at the next building-model rebuild.
  STATE 30 Nov 22:40 (Jano: "fix every remaining overlap", then the dusk test; near the weekly Claude limit - the selector first):
  chain q3910 (_selector_test\fix1130.cmd: city_roads.py + vis_win.py clip_under / drop_beside, city_mtd.py streets_win,
  vis_layers.py - ivy lifted 6.5 cm off what it lay on via _selector_tools\ivy_lift.mjs, planting instances moved, sources kept as
  city_ivy_src.glb / city_planting_src.glb, ZM_VIS_LAYERS=0 restores; build_selector.py sink_under: our plate's corners under
  their asphalt down 6 cm) -> q3913 (Common Studio: dusk_layers.py draft, needs q3910 done) -> q3914 (layered_judge2.cmd: stills
  stills\layered_judge2, flicker round L2 -> stills\flicker1129\flickerL2.json). Then: R32 r32_fix_all.json to 0 B, stills
  stills\fix1130, live | layered with the numbers to Master; Jano sees the bake in the Studio's 3D selector, Light "Baked (test)"
  (walks_engine 3fcf4a4: /walk/exterior/baked/layers/ served). Foliage test q3887: 140 786 ivy vertices, 323 plants moved.
  RESULT 1 Dec 01:50: q3910 done - R32 B 40 (~600 m2) -> 23 (~36 m2): left ivy faces whose own normals weren't parallel enough to
  lift (17 + 11 m2), Purple Reed Bush.395 on a facade 2.8 m2, ~12 pieces under 1 m2 (r32_fix_all.json). Bake q3913 (sig f1a3bf2ac4e7f07c,
  = the model's). q3914's flicker ran the wrong round (FLICKER_ROUND=L2 is no round: it measured the old single-map test); round L
  again as q4012: layered still +9..25 % over live (start 132.5k vs 105.8k), the same as q3349's (flickerL_q3349.json) - so the
  city overlaps were not its cause; a guess: the lit facade's contrast at the edges. Stills stills\layered_judge2. Not yet bakeable
  by Master's measure (layered <= live). Next if asked: a second foliage pass (ivy by face normal, the one plant).
  1 Dec morning (Jano in Baked (test): shimmer much better, Compass none; dark vertical stripes, dark arches, black lines on our
  sidewalk, pulled-out rectangles, balcony floodlights): stripes only baked, not live (stills\bake1201b\zoom_nw.jpg); nothing behind
  the face at x -18.8 within 40 cm (stripe_query2.py); along a facade piece's edge - the light-map islands lay 1 texel apart (half at
  the Draft's size): build_selector.py pack_islands margin 4 / px. Floodlights: selector\light.json evening flood 0 (was 1.08).
  Rectangles: live too - the IFC's sills and external-blind boxes, proud by design (stills\side1201) - Jano's call. Rebuild q4035
  (lm1201.cmd), then Common Studio's dusk bake, then the judge (flickL1201.cmd + bake1201.cmd / bake1201b.cmd stills).
  Blind boxes (Master 1 Dec: tender's window table - box "pod omietkou", flush with the plaster; sills stay): the rectangles are the
  blind units IfcBuildingElementProxy Obj0003 (ray-picked, outer face y -10.19 on the south facade; walls beside at -10.09, a face at
  -10.24 too). A zm_master rule (box back to the wall face above / beside it) found no clean reference - reverted; the attempt is
  _bak\zm_master_1201_blindflush_wip.py. NOTE: q4035's build ran with its first version, which moved 10 boxes 15 cm in - the next
  rebuild puts them back. To do: per window, the box's outer face to its own window head's plaster line.
  Chain: q4035 done -> q4036 (Common Studio, dusk Draft) -> q4037 judge1201.cmd (stills\judge1201, flickerL.json; previous
  numbers flickerL_q3913.json).
  RESULT 1 Dec ~10:00: bake q4036 (sig 9d23c5ca2d7147a2 = the model's), judge q4037: floodlights off, the sidewalk's dark triangles
  gone, the north facade's stripe fainter but there, the brick lintels and pier bands darker baked than live (recesses in shade - a
  guess). Flicker round L: layered +13..17 % over live (start 131.9k vs 113.4k; q3913 +9..25 %). Stills stills\judge1201\pair_*.jpg.
  Open: blind boxes per window (and the 10 moved 15 cm in this build), the faint stripe.
  1 Dec ~09:45: Jano's Studio still showed the floodlights - his browser's unsaved Light draft (localStorage sel.light.draft, "yours,
  unsaved") overrode light.json. index.html now drops a draft older than light.json's saved_at (drafts carry _at); light.json
  saved_at 2026-12-01T09:40; page copied to _export\selector. "Made ..." in the info box is the city cut's date, not the model's.
  Open: "dark corners around the brick building" (a guess: the ground's light map, 1024 px over 260 m).
  HAND-OVER (1 Dec ~11:20, the "3D selector and Exterior" session cleared after this; a fresh session picks up here):
  - RUNNING: q4051 rebuild (job 20261201-111333-df1490, _selector_test\lm1201.cmd: build_selector.py ZM_PLASTER2 - the plaster's
    hidden 2nd layer out - and ZM_PLASTER_WELD - the plaster welded 1 mm, one light-map island per flat stretch; LM islands 4 texels
    apart; restores the 10 blind boxes; then probe + grazing stills stills\side1201b) -> q4052 Common Studio's layered dusk Draft
    (job 20261201-111349-8ed68e, needs q4051; ignore q4050, it needed the stopped q4049) -> q4053 my judge (job
    20261201-111407-2dfa1b, _selector_test\judge1201.cmd): stills _selector_test\stills\judge1201\ (live, layered: Jano's start view
    + bearings 0/120/240; close_live, close_layered: bake_cams.json facade_struts(_close), arches_hall, arches_base, sidewalk and
    bake_cams2.json east/north/west/south_upper, nw_corner), numbers stills\flicker1129\flickerL.json (round L). Earlier for
    comparison: stills\judge1201_q4036, judge1201_draft, flickerL_q4036.json / _q3913 / _q3349.
  - DONE 1 Dec ~12:30: q4051 + q4052 + q4053 ran; the bake matches the model (sig 54b85829c28d09f6). Flicker round L: layered
    still +13..19 % over live (start 132.7k vs 112.6k) - about the same as q4036. The stills are NOT looked at yet: that's the
    next session's first step.
  - JANO 1 Dec ~13:30 on the 12:30 layered bake (Baked (test)): shimmer "almost completely gone except the black vertical stripes ...
    obviously got 99% better" (the +13..19 % pixel count doesn't show what he sees - trust his eye). Still there: the black vertical
    stripes, the plaster faces (his marked 154/155 - unchanged by q4051), the dark edges and arches ("looks like insufficient light?" -
    his question, not checked), the broken sidewalk round our building. Other lower-priority mistakes: later, his call.
  - JANO 1 Dec ~14:00, his own look at building.glb in Blender (flats\_jano_shots\blender_*_1201.*) - FIX THE MODEL FIRST, then bake:
    1. darker vertical rectangles in the plaster between the windows (where the black stripes are; blender_facade_rects): merge them
       into the facade - one plane, one surface with the rest.
    2. hiding the facade (Building) leaves some brick arches, window edges / reveals and some windows, others disappear with it
       (blender_facade_hidden): the edges belong to the facade layer and should be merged with it - if they can't be, at least
       they must not overlap the facade.
    3. the sidewalk (SiteTerrain / SitePaving) is not one flat surface but has breaks and slivers (blender_sidewalk_breaks: red
       arrows are examples, "there are much more"): one clean flat surface.
    4. then the Compass model is baked too (Jano: "If it's not baked, then the yesterday's work was pointless. We should bake it
       as well. But let's first fix the model.").
  - CHECK in them (live | layered pairs, as pair_*.jpg before): the vertical facade stripes (north facade x ~-18.8, nw_corner; Jano's
    150-155.webp in C:\Users\PC1\AppData\Local\Temp\claude\6d9181ecac2d4c50\692d5b85-8c9b-438e-b650-005be086f33c\images), the
    dark brick lintels / arches and pier bands (arches_base, arches_hall), the dark corners at the brick hall's base, the sidewalk;
    if stripes remain: the 20 cm full-height plaster face 47 cm behind the facade at x -19.01..-18.81 (stripe_query2.py) and
    under_plaster.py again on the new building.glb. Flicker: layered vs live (last +13..17 %). Report to Master in 3 lines.
    Jano sees it himself in the Studio: 3D selector, Light -> Baked (test) (a reload; old browser drafts are now dropped).
  - PULLED-OUT RECTANGLES: not the blind boxes (Jano: vertical, only at some windows; now he thinks separate or overlapping
    faces) - his marked screenshots are in: (Jano's marked screenshots, 1 Dec 11:11, Baked (test): flats\_selector_test\jano_1201\154.webp + 155.webp - a full-height dark vertical strip beside a window column, a dark strip under a window, a small box low left; his words: "maybe it's not pulled out, only looks like ... facade consists not from single face but multiple unmerged faces ... or overlapping faces?"); don't build the blind-box flush (_bak\zm_master_1201_blindflush_wip.py is only an
    attempt; zm_master.py is as before it).
  - R32 leftovers (r32_fix_all.json, 23 B ~36 m2): ivy faces not lifted (MatadorkaLiving__t002 17 m2, MTD_Rails 11 m2, 2 cm -
    lift_off's per-vertex normal test, par 0.9, missed them: lift by face normal), Purple Reed Bush.395 on a facade 2.8 m2, ~12
    pieces under 1 m2 (vis_layers.py / vis_win.py; city_ivy_src.glb / city_planting_src.glb are the sources).
  - PEEPHOLE (Jano's F15 via Master): the flats' entrance doors' corridor face in the building model (common areas, Exterior) -
    a door viewer, middle of the leaf at 1.50 m, slightly domed dark lens - mine, at the next building-model rebuild; send Master a
    corridor still.
  - Rules learnt: q.py from Git Bash never with 'cmd /c' words; never queue a .cmd before writing it; never edit a running .cmd;
    our chains: q.py --lane cpu, render steps phase --lane gpu --ram; I don't bake (Common Studio queues the dusk bakes, Jano's yes
    covers Draft only).
  MODEL FIX 1 Dec ~19:15 (Jano's Blender look, points 1-6; q4094, fix1201.cmd; backups _bak\build_selector_1201_before_modelfix.py,
  _bakrick_details_1201_before_archfull.py): build_selector.py ZM_FACADE_FLUSH (IfcColumn concrete faces 0-3 mm under / over the
  plaster out - the pier rectangles / black stripes), ZM_ONE_FACADE (BrickDetail, BrickArris, HallBWindows, WindowWings, ARevealPaving,
  HallEnd joined into Building; wall faces under the brick details cut out per detail cluster), ZM_SITE_CLEAN (SitePaving / SiteTerrain
  welded, T-joints split, coplanar faces dissolved and re-cut), ZM_SEL_ARRIS (toothed arris at every jamb), ZM_CRACKS (Building's
  corners snapped onto a coplanar open edge <= 12 mm, before the join), Draco positions 20 bits (ZM_DRACO_POS; 14 = a 4.6 mm grid that
  tilted faces and opened cracks - not in the IFC); brick_details.py ZM_ARCH_FULL (hall B's quarter-round windows' arches follow the curve
  to the sill). Checks: _selector_test\surface_audit*.json (before / q4092 / new), facade_rays.py, site_rays.py, diag1201*.py; stills
  stills\model1201, stills\jano1201 (jano1201_cams.json). Left: the coping's corner at A's SW top (parapet_sw still), surface_audit
  "gaps" up (mostly 0-0.4 mm at the details' cut edges), slivers 4001. Build step now --lane cpu. Draft dusk bake asked of Common Studio.
  ARCHES 1 Dec 21:39 (q4102, arches1201b.cmd, stills _selector_test\stills\arches1201): hall B's quarter arches continuous from the
  inner top corner to the sill - only the lower-ending side is followed, scanned from 5 cm inside the other jamb (the glass box middle
  lay in the wall near the top: the stubs); ring normals over +-25 cm. selector_build.py MODEL_SRC now has brick_details.py.
  The bake q4096 + judge (stills\judge1201) were made on the 19:03 model; the model changed since (arches) - the next bake needs the
  full chain first (fix1201.cmd: probe + checks). Coping notch at A's SW top: IFC (Z003 6.NP diagonal zero-thickness stub, z 25.0-25.45), not fixed.
  OVERNIGHT 1 Dec 21:41-23:10 (q4103 overnight1201.cmd: ZM_SW_CORNER - the Z003 diagonals out, the south face closed square; rebuild,
  probe, checks, stills stills\model1201 + stills\jano1201; q4104 Common Studio Draft layered dusk bake on it; q4105 judge stills\judge1201,
  flickerL.json): flicker layered +12..19 % over live (q4096 +13..19, q4053 +14..19 - unchanged). Kept for comparison: stills\*_q4094,
  judge1201_q4096, flickerL_q4096.json, surface_audit_q4094.json. Sills (Jano: "not straight horizontal"): ours (zm_master note 120, not
  in the IFC), sill_probe.py: 16 041 up-facing sill triangles, none twisted under hall B (3 pairs elsewhere: a mitre, a frame) - the
  diagonal crease is a guess: the jamb\'s sun shadow. STILL OPEN: parapet_sw still shows a notch at the coping\'s very top (z ~26.4-26.6;
  a guess: the IFC parapet\'s insulation / OSB layers ending at different x at the corner - corner_probe.json), surface_audit gaps
  323 m / slivers 3 895 (mostly sub-mm at the details\' cut edges).
  2 DEC 00:46 (Jano on the 23:10 bake, bake2311_*): q4109 model1202.cmd (build_selector.py: T-joints in Building closed, ZM_DOUBLES -
  faces lying twice / back to back out, ZM_LM_DETAILS - the brick details mapped onto the wall chart, pack CONVEX), q4110 Draft bake,
  q4111 judge2.cmd (jano2311_cams.json, live | layered + 1 cm pairs, stills\judge2). spots_probe.py: storey seams in the plaster
  5 057 -> 4 284 m (most remain), plaster/brick pairs on the west wall 180 -> 130 m2 (most remain) - the fixes reach too little: the
  seams are mostly not T-joints within 1 mm (look at what lies at z 2.9/3.05, 5.85/6.0 ... first). judge2: west_entrance and
  south_bricks cameras stand inside other buildings - take their places again from his screenshots; nw_corner valid.
  Backup _bak\build_selector_1202_before_lmdetails.py. Not yet checked: whether the brick details now share the wall's light map.
  2 DEC 09:08 (q4140 model1202b.cmd: ZM_SNAP_PLANES - plaster within 1 cm / 2.5 deg of a big facade plane onto it; back-to-back layers
  by their middle; SW coping aluminium cap; q4141 Draft bake done 09:05; q4142 judge2 - jano2311_cams.json retaken outside: nw_corner,
  east_entrance, south_bricks, stills\judge2 live | layered + 1 cm). spots_probe: plaster/brick pairs on the west wall 130 -> 21 m2.
  seam_probe: storey seams 4 774 -> 4 699 m (flush 2 016 -> 1 890) - NOT closed by the weld; next: check whether they are geometry or
  only LM-UV island edges in the glb (the bake's seam either way). seam_probe "detail_lm" share 0.99 -> 0.34 after this build - not
  explained yet (the probe's wall-face pick or the snap), check before the next bake. Layered stills at his spots: no floor lines,
  no dark brick rims, no corner shimmer visible at those distances.
  TO DO NEXT (Master, 1 Dec, the first job after the Claude limit's reset; Jano after the refresh, screenshot
  C:\Users\PC1\AppData\Local\Temp\claude\6d9181ecac2d4c50\692d5b85-8c9b-438e-b650-005be086f33c\images\153.webp: "after refresh
  everything is same, except the floodlights are off" - the 4-texel padding did not fix the stripes, arches, pier bands, corners):
   1. the real cause of the facade stripes and the dark arches / pier bands: close stills from his views (150/151/152/153.webp),
      the light-map texel density on those faces (the facade's long thin triangles, islands' scale after average_islands_scale),
      their UV islands, shadow-terminator / self-shadow artefacts in dusk_layers.py's bake (Common Studio's) - not the padding;
   2. the dark corners at the brick hall's base;
   3. the blind boxes per window (Obj0003, flush with the plaster at its own window head; first undo the 10 set 15 cm too deep
      by the first try - _bak\zm_master_1201_blindflush_wip.py has the attempts);
   4. then one dusk bake (Common Studio, Draft, this PC) and the flicker judge (judge1201.cmd).
  1 Dec ~10:00 (90 % of the weekly limit used): items 1-2 started lean. Hypothesis (not proven): the stripes run along the facade
  faces' vertical edges at the window columns (the outer face at y 7.129 ends at x -18.529; long thin triangles share these edges up
  the floors), so edge texels sample into the perpendicular jamb / reveal - a texel-density / sample effect of the Draft bake; the
  hall's dark base corners likewise the ground's coarse map (1024 px over 260 m). Test: Common Studio asked for a STANDARD dusk bake
  on the current model; then judge1201.cmd (stills\judge1201 overwritten - copy the Draft's first if needed). If Standard clears
  them: raise LM_PX / the bake's Draft sizes, or keep never-seen interior faces out of the building atlas; the ground: a smaller
  square or more px.
  UPDATE (Master, 1 Dec): Jano rejected the Draft-detail idea - no Standard bake. Master's render without S_plaster
  (_selector_test\noplaster\n_noplaster.png, noplaster.py): under the plaster a second layer of wall blocks (the IFC's insulation /
  masonry layers) with narrow vertical strips between them at the window columns. Next: measure how far behind the plaster face
  that layer lies (R32 tol 5 cm; stripe_query2.py found the plaster at y 7.129 and a 20 cm wide full-height face at y 6.658 at
  x -19.01..-18.81 - 47 cm in, so maybe the blocks' edges / ends nearer); if nothing sees it, drop it from the selector's model
  (build_selector / zm_master, like the other hidden-surface cuts) and rebake. Blind boxes: DON'T build the flush - the "pulled
  out rectangles" are vertical and only at some windows (Jano); his marked screenshots: jano_1201\154.webp, 155.webp. 10 boxes still 15 cm in from the
  first try in the current build: zm_master is reverted, the next rebuild restores them.
  1 Dec ~11:15: under_plaster.py (_selector_test): behind 14 % of the facade's plaster another plaster face, parallel, median 13.5 mm
  behind (8 612 of 62 984 points) - the IFC's wall layer and its plaster part both drawn. build_selector.py ZM_PLASTER2: an upright
  plaster face with a same-facing plaster face 0-5 cm in front of its middle and 4 corner points goes. Rebuild q4049 (lm1201.cmd,
  also restores the 10 blind boxes), then Common Studio's Draft dusk bake, then judge1201.cmd (Draft results kept in
  stills\judge1201_draft, flickerL_q4036.json).
  1 Dec ~11:15 (Jano's close-ups 154/155.webp: "the facade consists not from single face but multiple unmerged faces"): q4049
  stopped; build_selector.py also welds the plaster (ZM_PLASTER_WELD, remove_doubles 1 mm on S_plaster verts) so smart_project makes
  one island per flat stretch. No open slot at the north stripe (plaster continuous at y 7.129). Rebuild q4051
  (job 20261201-111333-df1490); Common Studio's Draft bake to follow it; then judge1201.cmd. Its stale lock (pid 448) removed.
  Our .cmd chains (Jano 30 Nov, pipeline.md "a job made of steps says each step's memory"): before each step
  `python C:\Users\PC1\Documents\walks_engine\tools\q.py phase "<step>" --ram <GB>` (or without --ram: use + 1 GB once flat 3 min;
  `q.py loaded [--later GB]`). Measured: city_mtd.py clip ~6 GB, selector_build ~8, R32 all pairs ~11, freecam ~3, city_roads ~3.
  Never edit a .cmd while its job runs (cmd.exe reads it as it goes).
  Lanes (Jano 30 Nov, pipeline.md "only a step that renders holds the graphics lane"): queue chains with `q.py --lane cpu`; mark
  only render steps `q.py phase "<step>" --lane gpu --ram GB` - freecam / stills, and selector_build when it rebuilds the city
  (its far panorama renders in Edge); city_*.py, probe, R32 in the processor lane. Every wait in a job has an end (the
  selector_build retry loop: 40 tries). Backups
  `flats\_bak\*_1130_before_edits.*`.
