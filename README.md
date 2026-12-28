# Saish Sharma — portfolio site (deployable build)

This folder is the **whole website**. It is deployed on **Vercel** at <https://portfolio-livid-one-10.vercel.app/>, built from the GitHub repo `aris-total/portfolio` (`main`, root = this folder). There is no build step and no framework.

```
site/
├── index.html            ← the site (CSS + JS inline, ~133 KB)
├── 404.html              ← on-brand not-found page
├── sw.js                 ← service worker (offline shell + repeat-visit cache)
├── .nojekyll             ← tells GitHub Pages to serve files as-is
├── public/
│   ├── art/              ← chrome pieces, name render, avatar (AVIF + WebP)
│   ├── fonts/            ← self-hosted woff2 (5 files, ~180 KB)
│   ├── vendor/           ← vimeo-player.js (only loads when a preview starts)
│   ├── posters/          ← 6 video posters (AVIF + WebP)
│   ├── plates/           ← 4 plate tiles + 4 full-size plates (AVIF + WebP)
│   ├── favicon.svg
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   └── og.jpg            ← 1200 × 630 social card
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── vercel.json           ← Vercel headers/caching config
├── netlify.toml          ← optional Netlify config
├── README.md
└── UPGRADES.md           ← prioritised next steps / ideas
```

---

## Preview it locally

**Easiest (Windows):** double-click `preview.cmd`. It starts a local server at <http://localhost:4174> and opens the site.

**Or manually**, from this folder:

```powershell
python -m http.server 4174
```

Then open <http://localhost:4174>. Use a server, not `file://`, so fonts, the service worker, the manifest and Vimeo behave normally.

While editing, add `?nosw=1` to the URL to bypass the service worker cache: <http://localhost:4174/?nosw=1>.

---

## Deploy — Vercel (current)

Push `main` in this folder to `https://github.com/aris-total/portfolio.git` and Vercel rebuilds automatically (project `portfolio`, team `aris-total`, framework **Other**, no build command, output directory `.`). `vercel.json` adds headers and caching.

Git command (bundled with GitHub Desktop, since `git` is not on PATH):

```powershell
& "C:\Users\saish\AppData\Local\GitHubDesktop\app-3.7.1\resources\app\git\cmd\git.exe" push origin main
```

Then check <https://portfolio-livid-one-10.vercel.app/>. If you prefer the GUI: open the repo in GitHub Desktop and click **Push origin**.

`index.html` must sit at the repo root, with `public/` beside it. Do not create a `site/` subfolder in the repo.

### Optional: Netlify / GitHub Pages

- **Netlify:** drag this folder into <https://app.netlify.com/drop>. `netlify.toml` sets caching/headers.
- **GitHub Pages:** the repo root can also publish from `main` `/ (root)`, but the canonical tags point at the Vercel URL.

### If you add a custom domain later

The tags currently use **`https://portfolio-livid-one-10.vercel.app/`**. If you move to a custom domain, replace that string in:

- `index.html` — canonical, `og:url`, `og:image`, `twitter:image`, JSON-LD
- `sitemap.xml`
- `robots.txt`

`public/og.jpg` already matches the site's chrome name and the “AI/Creative Director” line.

---

## Day-to-day editing (plain English)

### Change availability

Open `index.html`, find:

```js
var AVAILABILITY = "OPEN";
```

Use `"OPEN"`, `"BOOKED"` or `"CLOSED"`. The Reach status strip updates itself.

### Add or edit a project

Find `var WORKS = [` in `index.html`. Each line is one part. The grid, the receipt ledger and the dossier all read from this one list.

- **Video:** change `title`, `vimeo` (the numeric ID), `role`, `tools`, `note`, `dur`, `spec`.
- **Plate:** change `title`, `img` (path without `_tile` / `_full`), `ratio`, `with`.
- `part` must stay unique — it is also the deep link (`#SS-VW-01`).

### Replace images (same filenames — easiest)

| What | Where | Notes |
|---|---|---|
| Video poster | `public/posters/SS-VW-01.webp` + `.avif` | match the tile ratio |
| Plate grid image | `public/plates/SS-PF-07_twt_tile.webp` + `.avif` | 4:5 |
| Plate full image | `public/plates/SS-PF-07_twt_full.webp` + `.avif` | larger 4:5 |
| Chrome art | `public/art/*.webp` | keep filenames; transparent WebP |
| Name render | `public/art/name.webp` + `name.avif` | transparent chrome name |
| Social card | `public/og.jpg` | 1200 × 630 |

If you only replace the `.webp`, delete the matching `.avif` (the browser will fall back to WebP), or regenerate the AVIF. If you only replace the `.avif`, the WebP stays as the fallback. Image cache is 1 day; hard-refresh (Ctrl+F5) to see a replacement immediately.

### Archive previews

Video tiles now load a **muted Vimeo loop** on hover (desktop) or when the play mark is pressed (touch). The play mark pins / unpins the preview. The title or the poster opens the full dossier player. The old 24-frame scrub sprites are no longer used; the originals remain in `trail-site/public/scrub/` if you want them later.

### Change contact / links

Search and replace `saishsharma205@gmail.com`, `@saishcreatesitall`, `wa.me/917982233922` in `index.html`.

### Fonts

Fonts are self-hosted in `public/fonts/` (Anybody, Inter, JetBrains Mono, Courier Prime — SIL Open Font License). That is four faces; Silkscreen was removed in v13. Don't delete the folder; if you change fonts, update the `@font-face` block near the top of `index.html`, the `CORE` list in `sw.js` and the files.

### Service worker / cache

`sw.js` caches the shell, fonts, name and posters so the second visit is instant and the site opens offline. Vimeo iframes are never cached. When you ship a big asset change, bump `const CACHE = "saish-v13-1";` near the top of `sw.js` so old clients get the new files. The current build is `v13-1`.

---

## What changed in this build (v13 — Taste & Fix)

**Elevation system**
- Added `--sh-1`, `--sh-2`, `--sh-3` (plus `--hi` / `--hi-paper` top-light) and applied them across receipts, pins, stickers, toons, the Subject print and file, keycaps, CTAs, the dossier sheet/stage/spec, previews/plate tiles and toasts. Hover lifts always move up one shadow step. No text shadows.

**CH.04 Reach — one ending**
- New two-column layout on wide screens: `LET'S TALK` headline, one human line (“Tell me what you want made. I'll tell you how it should move.”), the email address as the primary CTA (`mailto:` + Gmail fallback), a quiet `Copy email` button and a tidy contact row (Instagram, Open in Gmail, WhatsApp, Delhi). The old five-row stats table, lime `TOTAL` panel and scattered draggable stickers are gone.
- The exit receipt is now a short souvenir docket pinned on the right: brand, date, a single `TIME ON SITE` line, `THANK YOU FOR VISITING!`, barcode, docket stamp, `NO REFUNDS` stamp and the tear-off email stub. Print receipt redraws this same docket to PNG.
- `OVER-CREATE` and `NO SHOOT DAYS` moved to the Subject file as stamps. Stickers no longer drag; they still peel/cycle/copy, and links work as expected.
- Fixed the lime overload: lime is now only the CTA arrow/hover signal (plus the existing cursor/progress/active states). Status LED, kickers, labels, the Archive decal text and the Instagram sticker are neutral/ice/chrome.

**CH.03 Who I Am — real depth**
- Portrait is now a framed print: paper mount, tape, hairline border, corner ticks, `Fig. 01 — Subject` caption, slight tilt, layered shadow and grain. The avatar is no longer lazy-loaded so it paints immediately.
- The essay sits on a dark “Subject file” panel (`SS-03 / Mind`) with dot-grid texture, hairline border, corner ticks, layered shadow and a 60–68ch measure. All words are kept.
- The three annotations became labelled fact rows inside the file; the stamps sit at the bottom.
- Every `.toon` is now a die-cut sticker with a hard white outline, layered drop shadow, rotation, hover lift and shadowed tag bubbles. On wide screens the two rails hug the side columns with a 300px safe zone; below 1100px they collect into a dense 5/6-column sticker sheet below the file.

**Type, copy, colour**
- Four typefaces max (Anybody, Inter, JetBrains Mono, Courier Prime). Silkscreen and both font files were removed from CSS and the service worker.
- Body copy is 16–17px, caps tracking is ≤ .12em, captions are ≥ 11px (mobile toon bubbles 10px bold), heading orphans are balanced with `text-wrap: balance`.
- Archive’s two all-caps mono instruction paragraphs are now one quiet sentence-case line: “Six that move. Four that don’t. Hover to preview muted; play pins it; the title opens the player.”
- Focus rings are ice, `[data-ch]` sections get a 92px scroll margin so the fixed HUD never clips `REACH` or `WHO I AM` on anchor jumps.

**All-in**
- `404.html` rebuilt with the same tokens, elevation, corner ticks, paper docket stamp and 44px tap targets.
- `sw.js` bumped to `saish-v13-1`; CORE list trimmed to the four font families (31 assets).
- OG card, boot, reduced-motion and no-JS paths checked. No-JS now hides the boot overlay and cursor so the page is readable.
- Canonical/OG/JSON-LD/sitemap/robots point at the Vercel production URL.

**Mobile / a11y**
- Tap targets are ≥ 44px on touch layouts (HUD brand link has an expanded hit area; ledger links, card links and credits expand their hit box without changing receipt density).
- Verified at 320, 390, 700, 768, 980, 1024, 1100, 1440 px: no horizontal scroll, no overlaps, no clipped CTA email, no overflowing receipt.
- Every image has alt text (toon stickers included); all interactive controls are real links/buttons; reduced-motion and no-JS are safe.

## What changed in v12

- **Hero background:** the intro-reel still is gone. The nameplate now uses only the site’s grid + scanline background; the grid is applied site-wide for consistency.
- **Smaller cursor:** ring 30px, hover grows to ~39px, click halo 36px.
- **Preview sound:** live previews have a speaker button (muted by default). It uses the vendored Vimeo Player API to unmute/mute and updates the badge to `Live preview · sound on`.
- **S&rsquo;QB line:** duration is `1 year 6 months · 2025–2026`; “Did” now reads “Turned stories that couldn't be filmed into AI-led shows — then cut commercials and edits that land.”
- **Reach layout:** stacks cleanly below 1400px (centred receipt + wrapping sticker sheet, chrome bits hidden); the scattered exhibition layout only runs at 1400px and up. Split view / 1063px is now clean.
- **GitHub Pages:** canonical/OG/sitemap/robots now point to `https://aris-total.github.io/`; `.nojekyll` added; manifest uses relative start/scope.

## What changed in v11

**Your fixes**
- **Archive videos actually play.** Hover (desktop) or press the play mark (touch) loads a muted, looping Vimeo preview inline. Press the mark again to pin/pause; the poster/title opens the full player with sound. The 1-second frame-scrub effect is gone.
- **Hero background is now a still.** The bad stop-motion sprite loop is removed. The hero uses a static frame from the intro reel behind the chrome name, with no frame stepping.
- **New interactive cursor.** A circular chrome ring with a separated centre dot, replacing the chrome image cursor. It grows and turns signal-green on links/buttons, shrinks on press, and pulses on click. Native cursor is hidden only on precise pointers.
- **The line through the caution decals is gone.** The solid `border-left` inside every decal was removed.
- **The eye matches the chrome.** Rebuilt as a chrome sphere with a lime iris, rim highlight and chrome lid; pupil follow and click-blink still work.
- **Print receipt bands removed.** The two odd vertical shaded strips in the downloaded PNG are gone.
- **Copy updated to “AI/Creative Director”** in the hero, page title, meta, JSON-LD, ticker and OG card.

**New features**
- **Channel-change transition.** Clicking the HUD keycaps, the mobile dock or the new chapter rail triggers a 440 ms scanline sweep with a short `CH.02 — THE ARCHIVE` ident. It never locks scrolling and is disabled under reduced motion.
- **Sticky chapter rail** on screens ≥ 1100 px: 00–04 on the left edge, with part numbers 01–10 appearing while the archive is active. Links scroll straight to a tile.
- **Native share on phones.** The dossier’s Share button uses `navigator.share()` when available (iOS/Android share sheet); otherwise it copies the deep link. Label and fallback adapt.
- **AVIF images with WebP fallbacks** for the name, posters and plates. Name 145 → 81 KB; the four full plates are 33–52% smaller.
- **Service worker** for repeat visits and an offline shell. Caches the index, fonts, name and posters; never Vimeo.
- **Tiles show a play/pause overlay**, a duration in the meta and a “Live preview · muted” badge while playing.
- **Tab/Enter accessibility** on the new preview controls; the dossier share control announces its state.

**Kept from v10**
- Deployable structure, all assets wired in, 404/OG/sitemap/robots/manifest.
- Mobile dock, 2-column archive mosaic, dense cartoon sheet, centred tablet receipts, 320 px support, no horizontal overflow.
- Scroll reveals, progress line, self-hosted fonts, lazy loading, reduced-motion/data-saver handling, focus trap, deep links, print PNG.
- Receipt tag overlap fix, contrast lift, safe-area padding.

---

## Verified

Tested with Playwright in Chromium at **320, 360, 390, 430, 700, 701, 768, 820, 899, 900, 959, 960, 1024, 1099, 1100, 1179, 1180, 1280, 1440 and 1600 px**.

- 10/10 tiles render; 6/6 video previews and 4/4 plates wired.
- AVIF is selected in Chrome (`currentSrc` ends in `.avif`); WebP remains the fallback.
- Hover starts a Vimeo preview iframe; the play mark pins/unpins it; the title opens the dossier with autoplay.
- Dossier open/close, ← → stepping, Escape, focus trap and deep links all pass.
- Chapter rail appears ≥ 1100 px, highlights the active channel and reveals part numbers while the archive is active.
- Channel switch overlay triggers on HUD, dock, rail and 1–4 keys, then clears itself.
- Native-share fallback copies the link; copy email and sticker cycle pass.
- Receipt PNG downloads with no vertical bands.
- Service worker registers, caches 33 shell assets, and the site reloads **offline** with tiles, name, poster and fonts intact.
- No console errors from our code; no horizontal overflow; no local 4xx/5xx.
- Reduced-motion mode shows all content, skips the boot and disables the transition.

**v12 checks**
- Hero has no image background; grid/scanline is site-wide.
- Cursor is 30px (39px on links); click halo is 36px.
- Preview sound button appears only during preview; in real Chrome the Vimeo Player API unmutes and re-mutes it (badge updates to `Live preview · sound on` / `muted`).
- S’QB card shows `1 year 6 months · 2025–2026` and the new “Did” line.
- Reach is single-column with a wrapping sticker sheet at 1399px and below; the scattered two-column layout starts at 1400px. Screenshot-checked at 1063 and 1280px.

**v13 checks (Playwright, Chromium)**
- 1440×900 and 390×844 screenshots of nameplate, archive top, archive grid, ledger, Subject full including toons, Reach header/CTA/receipt/stickers/footer, dossier open and reduced-motion are saved in `../screenshots/after-*.png`.
- Receipt PNG downloads (`saish-sharma-receipt-DKT-…png`); copy email, sticker cycle, HUD 1–4 keys and anchor jumps pass; console clean apart from Vimeo’s own headless embed response.
- Mobile 390×844: `scrollWidth == innerWidth`, every interactive target ≥ 44px, no overlaps; 320px receipt and print button stay inside the viewport.
- Only four font families are used in computed styles. Elevation shadows confirmed on print, file panel, ledger, reach docket, stickers, keycaps, print button and dossier sheet.
- `sw.js` CORE: 31 assets, all present locally; cache name `saish-v13-1`.
- No-JS: boot overlay hidden, content readable, noscript notes shown in the archive, ledger and docket.

**Speed (throttled 4G: 9 Mbps, 40 ms, mobile 390 × 844)**
- HTML: **1.84 MB → 128 KB**.
- First mobile load: **~761 KB**, FCP **0.32 s**, LCP **0.34 s**, DCL **0.39 s**, CLS **0**.
- Desktop 1440 × 900: **~837 KB**, LCP **0.50 s**, CLS **0**.
- Repeat visits are served from the service worker.

**Note on Vimeo:** embed playback can be blocked inside a headless test browser, but the preview and dossier players load normally in real Chrome (confirmed). If a video shows a restriction after deploy, check the video's Vimeo **Privacy → Where can this be embedded** setting and allow your domain. Each dossier also has an “Open on Vimeo” link as a fallback.

---

## If something looks wrong

- **Images missing:** confirm the file is inside `public/` with the exact case-sensitive name; the tile will otherwise show its “ASSET — PENDING” plate and print the expected path on hover.
- **Old image still showing:** hard-refresh once. If you changed the image content, bump `CACHE` in `sw.js` and redeploy.
- **Fonts look like Times New Roman:** open through `preview.cmd`/a server, not `file://`; check `public/fonts/` exists.
- **Video won’t play:** check the Vimeo embed privacy setting and the numeric ID.
- **Clipboard blocked:** on `file://` or some browsers, the copy button falls back to showing the email. On the deployed HTTPS site it works.
- **Service worker confused after editing:** load with `?nosw=1`, or DevTools → Application → Service Workers → Unregister + Clear storage.

Character artwork is used with the owner's files and remains the property of the respective studios/artists. Fonts are SIL OFL. Site and copy © Saish Sharma.
