# Little Hands – Interactive Alphabet Writing Game

A static handwriting-tracing game for children aged 3–7. Plain HTML, CSS, vanilla JS and Bootstrap 5.2.3 (CDN). No build step – open `index.html` in a browser.

```
index.html        page structure
css/style.css     all styles and animations
js/lessons.js     ALL lesson content (languages, letters, words, strokes)
js/app.js         app logic: Progress, Home, Board (SVG), Tracer (pointer events), Coach (mascot + hand), Celebrate
assets/images/    optional images   assets/icons/  optional icons
```

## How tracing works
Strokes live on a 100 × 100 grid (letters sit between y = 15 and y = 85). Each stroke is a separate SVG path with a number, start, end and direction. As the child draws, points sampled along each guide stroke are marked "covered" when the finger passes within `COVER_RADIUS`. When ~70 % (`COVER_NEEDED`) of every stroke is covered, the lesson celebrates. No scores, no penalties. Drawings are never cleared automatically.

## Add a new letter
In `js/lessons.js`, add to a language's `lessons` array:
```js
{ letter: "A", word: "Apple", meaning: "Apple", image: "🍎",
  strokes: strokes("M50 15 L22 85", "M50 15 L78 85", "M33 58 L67 58") }
```
Write strokes in real writing order and direction; use absolute SVG commands (M, L, C, Q). Start/end coordinates are read from each path automatically. `image` may be an emoji or swap the rendering to an `<img>` from `assets/images/`.

## Add a new language
Copy one language object in `LITTLE_HANDS_LANGUAGES` and change `code`, `name`, `nativeLabel`, `sample`, `theme` (`sky`, `mango`, `berry`, or add a `.theme-x` class in CSS), `fontFamily`, the `ui` texts and the `lessons`. The home screen picks it up automatically. Add a Google Font link in `index.html` if the script needs one.

## Tamil and Telugu – placeholder strokes
Tamil (அ ஆ இ ஈ உ) and Telugu (అ ఆ ఇ ఈ ఉ) lessons are marked `placeholder: true` with `strokes: []` because verified handwriting stroke data was not available. They show the real letter as a faint reference and allow free practice (completing after enough drawing). To add verified data, replace `strokes: []` with `strokes(...)` paths from an authoritative handwriting source in authentic order, and remove `placeholder: true`.

## Publish on GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (index.html at the root).
2. Repository → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)` → Save.
3. After a minute your site is live at `https://<username>.github.io/<repo>/`. All paths are relative, so nothing else is needed.

## Tracing hints
The 💡 Hints button (saved per device) lets the owl offer a short encouraging prompt when a child pauses (4.5 s after lifting the finger, or 9 s without drawing; at most 3 per letter). Hints come from the Lovable app's `/api/hint`; on GitHub Pages or offline a built-in hint is shown instead.
