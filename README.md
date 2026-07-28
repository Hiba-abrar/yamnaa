# For Yamna 🎂 — a 19th birthday website

A small multi-page birthday site: home (blow-out-the-candles cake), memories
gallery, an openable letter, a quiz, a "reasons we adore you" generator, and a
wishes wall. Pure HTML/CSS/JS — no build step, no dependencies beyond one
Google Fonts link.

## Pages
- `index.html` — home, with a 19-candle cake; one tap blows them all out and
  triggers a "Happy Birthday" banner + confetti
- `awards.html` — a set of flip cards with silly, sweet birthday "superlatives"
- `letter.html` — tap the envelope to reveal a birthday letter, signed by Hiba
- `quiz.html` — a short, deliberately rigged quiz (custom questions included)
- `reasons.html` — tap for a random reason you adore her, 20 in the pool
- `wishes.html` — leave a wish, watch it float up as a colorful balloon

## Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g. `yamna-birthday`).
2. Push all these files to the repo, keeping the folder structure
   (`css/`, `js/`, `images/`, and the `.html` files at the root).
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch",
   pick the `main` branch and `/ (root)` folder, then save.
5. GitHub will give you a URL like `https://yourusername.github.io/yamna-birthday/`
   — that's the link to send her. It can take a minute or two to go live.

## Customizing the words
- The letter text lives directly in `letter.html` inside `.letter-content`.
- The quiz questions live near the top of the `quiz()` function in `js/main.js`.
- The 20 "reasons" live in the `reasons` array in `js/main.js`.
- The superlative award cards live in `awards.html` — copy/paste a whole
  `<div class="award-card">...</div>` block to add more, or edit the emoji,
  title, and back-of-card text on any existing one.
- Colors and fonts are all defined as CSS variables at the top of `css/style.css`
  under `:root` if you want to tweak the palette.

## Notes on the interactive bits
- Blowing out all the candles on the home page (or hitting "Celebrate" on the
  wishes page) triggers a "Happy Birthday" banner + confetti burst.
- Confetti pieces are positioned relative to the *viewport*, not the page —
  if you add new confetti triggers, pass in coordinates from
  `element.getBoundingClientRect()` directly, without adding `window.scrollX`
  / `window.scrollY`.

Happy birthday, Yamna. 🩷
