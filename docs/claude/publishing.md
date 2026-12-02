# Publishing the 3D to the site

Moved out of CLAUDE.md on 25 Nov 2026. Read this before any upload (R2, update_3d.py, sitepublish).

## Publishing the 3D to the site

```
python scripts\update_3d.py              # all walkthroughs + selector from flats\_export
python scripts\update_3d.py a32 selector # only these
```

The script mirrors `flats\_export\<name>\` into `public\walk\<name>\` and adds a back button. On the walkthroughs it
is top left, "Späť na výber priestorov", to the selector (Jano, 9 Oct). On the selector it is top right, "Späť na web",
to `/`. `--patch-only` updates the buttons already in `public\walk` without copying anything. Then commit and deploy.
Size is about 14 MB per walkthrough and 1 MB for the selector.

- Language (Jano, 10 Oct): the home page's "Ponuka priestorov" opens the selector with `?lang=sk|en|de`, the visitor's
  language. The selector shows its texts in that language (`T` in `flats\selector\index.html`; model names such as
  "Ateliér 32" become "Studio 32" / "Atelier 32") and passes `?lang=` on to the walkthroughs. The walkthroughs read it
  themselves (walker.html, once re-exported). Both back buttons keep `location.search` and translate their own label.
  The home page takes `?lang=` over its IP-based guess.

- 13 Oct: **flat bakes now go to Cloudflare R2, not git.** A flat line with "After bake commit & push" is exported
  (`export_web.py`) and uploaded with `r2publish.py <flat>` (bakepanel `_r2_publish`, in `flats\_publish\.venv`) to
  `3d.ziegermill.sk/walk/<flat>/`, which also refreshes the selector's `walks.json`. The selector's light
  (`selector-bake`) goes the same way. The git route below (sitepublish.py) is now used only for an exterior target that the
  website repo carries, and there is none today. Needs one Studio restart to take effect.
- 28 Oct (Jano: the Studio's Website check "takes forever"): `r2publish.py` copies nothing to temp any more (the rewritten page /
  plates.json / walks.json stay in memory; update_3d's patch_* write through `U.open`), caches MD5s in `flats\_publish\md5cache.json`
  (path + size + mtime) and lists the bucket once per run. A warm `--dry` over all 39 exports: 0.5 s (was minutes; the temp files
  cost ~50 ms an open). `--all` skips `aligner`.
- 24 Nov (Jano, on the website: "why don't we see the prices and other flat data on the screens?"): since the engine move (20 Oct) the walker reads
  plates.json only when flat.json has `"plates": true`, and nothing set it - every published TV showed the logo alone although plates.json lay beside
  the page. `r2publish.py` now puts the flag into the uploaded flat.json (`with_plates`), and `python flats
2publish.py --plates` updates only
  plates.json + that flag for every walkthrough on R2, reading each flat.json from R2 (use it after a new price list; nothing else of a walk is touched).
  Old script `flats\_bak
2publish_1124_before_plates_flag.py`.
- 14 Oct: `r2publish.py` also puts `plates.json` next to every walkthrough (the TVs' and door plates' price, areas, rooms,
  orientation, levels; the Studio serves the same live as `/api/plates` from `cennik.sql`). Before, production's TVs showed
  only the logo and number. After a new price list, run `python flats\r2publish.py --all` (only plates.json changes).
- From the Studio (9 Oct, Jano): each line of the bake queue window has "After bake commit & push".
  - When a line finishes with it ticked, `bakepanel.py` publishes it. The same happens when it is ticked afterwards,
    or Retried. Lines waiting at the same time go up in one commit.
  - For a flat bake or brightness run, the Studio first makes the export (`export_web.py`). `run_pipeline.ps1` no
    longer exports: `export_after_bake` stays off.
  - Then `flats\sitepublish.py` runs in the Studio's own checkout of this repo: a git worktree at
    `flats\_publish\site`, detached and reset to `origin/atelier-walkthrough` every time. It never touches this
    folder's uncommitted or unpushed work.
  - The publish step:
    - runs `update_3d.py <flat>` (using this repo's copy of the script), or mirrors `flats\exterior\<target>\` to
      `public\walk\exterior\<target>\` (no page uses those yet);
    - commits as Jan Skacel (`-c user.name/email`, no git config change) and pushes to `atelier-walkthrough`;
    - git never prompts. A missing GitHub login comes back as status "login": the window says "GitHub login missing
      on this computer - not pushed" and offers Retry / Retry all, with no new bake.
  - The checkbox is labelled "After bake commit & push" (Jano, 9 Oct: it is the commit and push; Vercel then builds).
  - The website is **https://ziegermill.vercel.app**. That is Jano's alias (made 6 Oct) in project
    `ziegermill-sales`, and Vercel moves it to each new build of `atelier-walkthrough`. It is not listed under the
    project's domains (it was set as an alias). The branch's own long address is
    `ziegermill-sales-git-atelie-e0f401-janskacel-slovakias-projects.vercel.app`. Production (`main`) is never
    touched; `ziegermill-sales.vercel.app` gives 404.
  - Log: `flats\_publish\log.txt`. The lines and their upload results are in `flats\studio_jobs.json`.
  - The "when the bakes finish" countdown waits for the uploads.
  - By hand: `python flats\sitepublish.py flat=a32 [exterior=walk] [test]` (test = commit without pushing).
    It publishes the current export (make it first with `export_web.py flat=X`).
  - Because the Studio pushes on top of GitHub's branch, this folder's local branch falls behind: rebase or merge
    before pushing from here.
  - 9 Oct: this notebook has no GitHub login stored (Git Credential Manager). The night's three uploads (a32, a25,
    byt01) failed for that reason. Jano signs in once with `git credential-manager github login`; never handle
    credentials for him.
- `scripts/update-walks.sh` is the old bash/rsync version from the Optiplex.
