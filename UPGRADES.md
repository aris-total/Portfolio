# UPGRADES — what is done and what to do next

The v13 “Taste & Fix” build ships the main features from this list plus the specific fixes: a four-face type system, an elevation system, a rebuilt single-focus Reach ending, a framed print + Subject file + die-cut sticker sheet for Who I Am, a rebuilt 404, no-JS/reduced-motion handling and canonical tags pointing at the Vercel URL. This file is now the next-step list.

---

## P0 — before sharing the link

1. **Real domain (S).** Canonical, OG, JSON-LD, `sitemap.xml` and `robots.txt` now point at `https://portfolio-livid-one-10.vercel.app/`. If a custom domain is added, replace that URL in those files and add it in Vercel → Domains. This is what makes a WhatsApp/Instagram DM unfurl correctly.
2. **Real phone pass (S).** The site is verified at 320–430 px in emulation; test Safari/Android on 4G: Vimeo previews, native share, `mailto`, clipboard and the bottom dock. Native share can only be truly checked on a phone.
3. **Vimeo privacy check (S).** For each of the six videos, allow embedding on the new domain. The preview and dossier both use Vimeo embeds; the “Open on Vimeo” link is the fallback.
4. **Analytics (S).** Vercel Analytics or Plausible. Track preview starts, dossier opens, tile clicks, share/copy and the mailto CTA. Cookie-free.
5. **Per-part social cards (M).** A Vercel edge function that renders a 1200 × 630 card with the part’s poster + title, so sharing `#SS-PF-08` previews that plate instead of the homepage. Biggest remaining sharing win.

---

## P1 — the next visible level-up

6. **A real showreel hero (M).** The hero currently uses a static frame (intentionally — the old stop-motion loop was removed). If you want motion, a 10–15 s muted, compressed loop behind the name with a play/pause control would be the next step. Keep the poster as LCP and load the video only on interaction or after idle; test the mobile data cost.
7. **Per-part “how it was made” strip (M).** One short paragraph or 3 stills in each dossier. The current one-line notes are good; a process strip would make the AI work feel more authored.
8. **A `SURPRISE ME` random-part button (S).** Small mono button near the archive instructions; opens a random dossier. Add `R` as a shortcut.
9. **A `Ctrl/Cmd+K` palette (L).** Jump to a part, channel, email or Instagram. Invisible to most visitors, delightful for the tech crowd.
10. **Sticky chapter rail part hover labels (S).** The rail shows 01–10 while in the archive; on hover, show the work title in a tiny chrome tooltip. Does not change the layout.
11. **Pause auto-previews when the tab is hidden or reduced-motion is on (done for visibility; test reduced-motion on a phone).** Already handled in JS, but worth a real-device check.
12. **Service worker version automation (S).** Right now `CACHE` is bumped by hand. A tiny build step could inject the date/hash into `sw.js` so deploys never serve stale assets.

---

## P2 — content and conversion

13. **Rate card / services panel (M).** Edit, AI video, design and full production, with starting points and timelines. It can live as an accordion/sticker in Reach.
14. **Testimonials (S).** Two or three one-liners from Muthoot/S'QB collaborators, styled as receipt annotations or sticker notes.
15. **Real contact form (M).** Formspree/Resend as a secondary path to the mailto. Keep the tear-off receipt as the primary CTA.
16. **Press kit PDF (S).** Bio, selected stills, credits, contact. Link a tiny “PRESS KIT ↓” in the colophon.
17. **Hidden CH.05 (S).** Konami sequence or five eye clicks unlocks one unlisted experiment. Pure personality.
18. **Archive filters (M).** All / Films / Plates / Client / Spec. The grid is carefully locked; prototype the reflow before committing.
19. **Bilingual toggle (L).** English/Hindi for the bio and CTA, stored in localStorage. Only if the audience is genuinely mixed.

---

## Performance / maintenance notes

- Current mobile 4G budget: **~761 KB first load, LCP 0.34 s, CLS 0**, desktop **~837 KB / 0.50 s**.
- Keep the **name render + first poster** preloaded; anything new above the fold should be ≤ 200 KB and have dimensions or an aspect-ratio box.
- New video should be **poster-first, click/hover-to-play**, never autoplay-with-sound.
- Re-run the 4G check after adding anything above the fold. Do not use 3G as the reference any more; 4G is the floor.
- If you add a third-party script (analytics/chat), load it after `load` and keep it under 20 KB. The only runtime third party now is Vimeo, and only when a preview or dossier opens.
- If you replace an image and the browser shows the old one: hard-refresh, then bump `CACHE` in `sw.js` and redeploy.
- Bump `CACHE` on every deploy that changes public assets. Current version: `saish-v13-1`; next one `saish-v13-2`, etc.

---

## Aesthetic notes

- **One giant type moment per page** is the name. Keep the other headings quieter; Reach deliberately pairs the chapter title `REACH` with the single invitation `LET'S TALK`.
- **The hero air is intentional.** The static frame + chrome name is enough; do not add another loop just to fill it.
- **The receipts are the brand.** New features should be a receipt line, stamp, sticker, decal or docket number — not a rounded card.
- **Lime is one signal.** It lives on the Reach CTA arrow/hover, the cursor, the progress line and active states. Kickers, labels and status lights stay ice/chrome.
- **Four faces only:** Anybody (display), Inter (text), JetBrains Mono (labels), Courier Prime (receipts). Do not add a pixel face back.
- **Motion budget:** one ambient loop (ticker/float), one interaction response (preview/peel), one entrance per section, one channel-change ident. Don't add a fifth.
- **The cursor is a control, not a toy.** Keep the ring at 30 px, lime only on interactive targets, and never scale it past ~55 px.
- **Sound:** preview sound is per-preview and muted by default; keep it that way.

---

## What I would *not* do

- Don't convert this to React/Next just to add a page. The single HTML file is the advantage: fast, portable, previewable anywhere.
- Don't add a cookie banner — there are no tracking cookies.
- Don't add a generic “About / Services / Contact” nav. The channel metaphor is the navigation.
- Don't chase Awwwards-style WebGL. The reference is taste and density, not technology.
- Don't re-enable the 24-frame scrub. The user asked for real playback; the hover preview is the replacement.
