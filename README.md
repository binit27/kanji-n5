# Kanji N5 Flashcards

Flashcards for the **120 JLPT N5 kanji** (#1–120) from Meguro Language Center's
*Basic Kanji 320*. Single static file — no backend, no build step, no
dependencies, no external requests.

## What's inside

- `index.html` — the whole app (~167 KB): kanji, readings, vocabulary, example
  sentences with furigana, stroke-order animation and writing practice.
- `.nojekyll` — stops GitHub from running Jekyll on the site.
- `_headers` — no-cache rule used by Netlify / Cloudflare. **Ignored by GitHub
  Pages** (harmless to keep).
- `README.md` — this file.

Progress is stored in the visitor's browser `localStorage`, so **each browser and
device keeps its own stats** (PC and phone do not sync).

## Run locally

Double-click `index.html`. Works offline, from a USB stick, anywhere.

## Live site

**https://binit27.github.io/kanji-n5/** — published from this folder via GitHub
Pages (`main` / root). Phone: open the URL → *Add to Home Screen*.

## How it is published (GitHub Pages, free)

1. Create a **public** repository named `kanji-n5` on github.com (Pages in
   private repos needs a paid plan).
2. Upload the contents of this folder to the repository root — `index.html`
   must sit at the top level, not in a subfolder.
3. Repository **Settings → Pages → Source: Deploy from a branch** →
   Branch `main`, folder `/(root)` → **Save**.
4. Wait 1–2 minutes. The site appears at
   `https://<your-username>.github.io/kanji-n5/`.

Using it on a phone: open that URL, then *Add to Home Screen*.

## Updating the live site

1. Edit `index.html` and bump the `v3.1` badge in the footer.
2. In this folder run `git add -A; git commit -m "update"; git push`.
   (Or, without git: repository → **Add file → Upload files** → upload the new
   `index.html` → **Commit changes**.)
3. Pages redeploys in about a minute.
3. GitHub's CDN may serve the previous copy for up to ~10 minutes; hard-refresh
   (`Ctrl+F5`) to confirm the new badge. GitHub Pages does not support custom
   cache headers, so `_headers` does nothing here.

## Alternative hosts

- **Cloudflare (Workers / Pages)** — drag the folder, no git needed, `_headers`
  is honoured so updates appear immediately. Free plan, no bandwidth cap.
- **Netlify Drop** — `app.netlify.com/drop`, drag the folder. `/drop` always
  creates a *new* site; update an existing one from its **Deploys** tab. Free
  sites with no recent deploy can be reclaimed.

Always upload the **whole folder**, not just `index.html`, or `_headers` and
`.nojekyll` are lost.

## Notes

- Each visitor's progress is private to their own browser; clearing browser data
  wipes it (no export yet).
- Vocab, example sentences and glosses come from the MLC book; a public
  repository makes that content publicly readable.
- Stroke-order data from [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0).
