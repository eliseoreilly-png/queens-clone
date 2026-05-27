# Queens Unlimited

A simple, public browser clone of [LinkedIn Queens](https://www.linkedin.com/help/linkedin/answer/a6269510) so you can play **more than one puzzle per day**.

Built for the SDLC Workshop. **No external APIs** — puzzles ship as stubbed data in `puzzles.js`.

See [queensprd.md](queensprd.md) for the full product requirements document.

## Play locally

```bash
cd ~/Desktop/cursor/projects/queens-clone
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

> ES modules require a local server (not `file://`).

## Verify puzzles

```bash
node validate-puzzles.mjs
```

## Rules

- One crown (♛) per row, column, and colored region
- Crowns cannot touch, including diagonally
- Tap a cell: empty → × → ♛ → empty

## Features (PRD v1)

- 5 built-in puzzles with puzzle picker
- **Generate new puzzle** in the browser (contiguous color regions, no API)
- **Give up and try again** while playing; **Generate new puzzle** after you win
- Auto-check violations, optional auto-place ×
- Undo, clear, region hint
- Keyboard: arrow keys + Space on the grid
- Win detection and next-puzzle flow

## Deploy (GitHub Pages)

1. Push this repo to GitHub (public).
2. **Settings → Pages →** Deploy from branch `main`, folder `/` (root).
3. Your game is live at `https://<user>.github.io/queens-clone/`.

## Project structure

| File | Purpose |
|------|---------|
| `queensprd.md` | Product requirements (local copy of Notion PRD) |
| `index.html` | Shell UI |
| `styles.css` | Layout and theme |
| `app.js` | UI wiring |
| `game.js` | Rules, validation, hints |
| `puzzle-generator.js` | Contiguous-region generator (browser + scripts) |
| `puzzles.js` | Built-in puzzle catalog |
| `validate-puzzles.mjs` | Dev check that solutions are valid |
| `scripts/generate-contiguous-puzzles.mjs` | CLI to print five new puzzles |

## License

MIT — see [LICENSE](LICENSE).

Not affiliated with LinkedIn.
