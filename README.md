# Kanji N5 & N4 Flashcards

Flashcards for the **320 kanji** in Meguro Language Center's *Basic Kanji 320* —
**N5** (#1–120) and **N4** (#121–320). The app is a single static `index.html`
(no build step, no dependencies, no tracking) plus a small PWA layer so it can be
installed and used offline.

Live: **https://binit27.github.io/kanji-n5/**

## Features

- **N5 / N4 / Both** level selector in the sticky header, shared by flashcards,
  writing practice, search and stats, and remembered between visits.
- **Flashcards**: read the kanji, flip to check readings and vocabulary (example
  sentences optional), then mark Correct or Later. Later cards return soon and
  stay in the weak pile. Sessions can be quit and resumed.
- **Writing practice**: Watch, Trace, Ghost and Memory modes with forgiving
  stroke checking, plus a **Free Write** mode — draw the whole kanji from memory,
  then Check. Free Write requires the exact stroke count, matches strokes
  regardless of order, and highlights matched strokes (green), missing strokes
  (dashed red) and extra strokes (orange); pass at 80% with every stroke matched.
  Best scores are saved per kanji.
- **Practise from any flashcard**: Stroke order → *Practice writing* opens inside
  the flashcard dialog. Closing it returns to the same card with flip state and
  queue untouched.
- **Picker search and filters**: search by kanji, reading, vocabulary or gloss;
  filter All / Not practised / Practised / Weak. Practised and weak kanji are
  marked in the grid.
- **Dark mode**: Auto (follows the system), Light or Dark, applied before first
  paint and saved per browser.
- **Install and offline**: installable PWA with a service worker app-shell cache.
  On iOS use Share → *Add to Home Screen*. A **Download offline copy** link on
  the home screen saves the single-file app for local use.
- **Mobile-friendly**: sticky app bar, bottom-sheet dialogs on phones, sticky
  Later/Correct actions while studying, and swipe left/right on a flipped card to
  mark Later/Correct.

## Files

- `index.html` — the whole app: kanji data, stroke paths, styles and logic.
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA manifest, offline cache and
  app icons.
- `LICENSE` — MIT for the app code; third-party data notes are included.
- `.nojekyll` — stops GitHub from running Jekyll on the site.
- `_headers` — no-cache rule used by Netlify / Cloudflare (ignored by GitHub
  Pages, harmless to keep).
- `README.md` — this file.

## Progress and data

Progress (`mastered`, `weak`, `showExamples`, `level`, best writing scores,
theme) is stored in this browser's `localStorage`, so each browser and device
keeps its own stats. Progress from earlier versions is picked up automatically.

- Readings, vocabulary, example sentences and glosses were extracted from the
  *Basic Kanji 320* PDF; entries keep the book's numbering (N5 #1–120, N4
  #121–320).
- Stroke-order paths come from [KanjiVG](https://kanjivg.tagaini.net/)
  (CC BY-SA 3.0).
- A few kanji have no vocabulary in the book itself (#61 天 and N4 #133 映, #159
  勉, #213 質, #239 野, #243 研, #245 試, #252 公); the card says so instead of
  inventing vocabulary.
- The offline PWA copy and the downloaded HTML file keep progress separately
  from the hosted site (browser storage is per origin).

## Run locally

- Installable/offline mode needs `http://localhost` or HTTPS; serve the folder
  with any static server, for example `npx serve .` or Python's
  `python -m http.server`.
- Double-clicking `index.html` (`file://`) also works for the app itself and the
  Download offline copy link; the service worker is not registered there.

## Updating the live site

1. Edit the app and bump the version:
   - `const CFG = { version: "v3.3", ... }` in `index.html`
   - the footer `<span class="ver">v3.3</span>`
   - the cache name `kanji320-v3.3.0` in `sw.js` whenever app files change (this
     triggers the in-app "update ready" banner for installed/returning visitors)
2. Run `git add -A; git commit -m "update"; git push`.
3. GitHub Pages redeploys in about a minute. Installed/offline users see an
   **Update ready** button and reload into the new version.

If installed from the hosted site, the service worker serves the cached app
offline and checks for updates in the background. Users on the downloaded HTML
copy update by downloading it again.

## Publishing (GitHub Pages)

1. Keep the repository files at the root (not in a subfolder).
2. Repository **Settings → Pages → Source: Deploy from a branch** → branch
   `main`, folder `/(root)`.
3. After the Pages workflow finishes, open
   `https://<your-username>.github.io/kanji-n5/`.

Prefer another static host? Netlify Drop or Cloudflare Pages/Workers can serve
the same folder; `_headers` is honoured there.
