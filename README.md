# Kanji N5 &amp; N4 Flashcards

Flashcards for the **320 kanji** in Meguro Language Center's *Basic Kanji 320* —
**N5** (#1–120) and **N4** (#121–320). Single static file — no backend, no build
step, no dependencies, no external requests.

## What's inside

- `index.html` — the whole app (~400 KB): kanji, readings, vocabulary, example
  sentences with furigana, stroke-order animation, and writing practice.
  - **N5 / N4 / Both** level selector, shared by the flashcard deck and the
    writing-practice kanji picker, and remembered between visits.
  - **Flashcards**: read the kanji, flip to check readings + vocabulary, then
    mark Correct or Later. Later cards come back soon and stay in the weak pile.
  - **Writing practice**: Watch, Trace, Ghost and Memory modes with forgiving
    stroke checking. Open **Stroke order → Practice writing** from any flashcard
    to practise that kanji right there; closing the dialog returns to the same
    card with its flip state untouched.
- `.nojekyll` — stops GitHub from running Jekyll on the site.
- `_headers` — no-cache rule used by Netlify / Cloudflare. **Ignored by GitHub
  Pages** (harmless to keep).
- `README.md` — this file.

Progress is stored in the visitor's browser `localStorage`, so **each browser and
device keeps its own stats** (PC and phone do not sync). Existing v3.1 progress
is picked up automatically; new fields default to "both levels".

## Data notes

- Readings, vocabulary, example sentences and glosses were extracted from the
  *Basic Kanji 320* PDF; entries keep the book's numbering (N5 #1–120, N4 #121–320).
- N4 stroke-order paths come from [KanjiVG](https://kanjivg.tagaini.net/)
  (CC BY-SA 3.0); N5 stroke data is the original set.
- A few kanji have no vocabulary in the book itself (#61 天 and N4 #133 映, #159 勉,
  #213 質, #239 野, #243 研, #245 試, #252 公); the card says so instead of inventing
  vocabulary.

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
4. Wait 1-2 minutes. The site appears at
   `https://<your-username>.github.io/kanji-n5/`.

Using it on a phone: open that URL, then *Add to Home Screen*.

## Updating the live site

1. Edit `index.html` and bump the `v3.2` badge in the footer.
2. In this folder run `git add -A; git commit -m "update"; git push`.
   (Or, without git: repository → **Add file → Upload files** → upload the new
   `index.html` → **Commit changes**.)
3. Pages redeploys in about a minute. GitHub's CDN may serve the previous copy
   for up to ~10 minutes; hard-refresh (`Ctrl+F5`) to confirm the new badge.
   GitHub Pages does not support custom cache headers, so `_headers` does
   nothing here.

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
