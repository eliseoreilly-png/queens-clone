# PRD: Queens Unlimited (SDLC Workshop)

> **Document type:** Product Requirements Document (PRD)  
> **Product:** Queens (unlimited play clone)  
> **Status:** Draft v1.0  
> **Last updated:** 2026-05-27  
> **Source:** SDLC Workshop planning note  
> **Notion:** [PRD: Queens Unlimited (SDLC Workshop)](https://www.notion.so/36dda74ef04580a692a9cbd5e81ade38)

---

## 1. Executive summary

Build a lightweight, browser-based clone of LinkedIn’s **Queens** logic puzzle so players can solve **more than one puzzle per day**. The product ships as a **public**, **client-only** web app: no backend, no external APIs, and puzzle content delivered from **stubbed local data**.

---

## 2. Problem statement

LinkedIn releases one Queens puzzle daily at midnight PT. Players who enjoy the game cannot replay archived puzzles or play multiple boards in one session without waiting for the next release. We need an independent, unlimited-play experience that preserves the core rules and feel of Queens.

---

## 3. Goals

| Goal | Success criteria |
|------|------------------|
| Unlimited play | User can start and complete multiple distinct puzzles in one session |
| Rule fidelity | Gameplay matches LinkedIn Queens rules (see §5) |
| Zero external dependencies | No API keys, no LinkedIn integration, no server required to play |
| Public & shareable | Open-source repo; static deploy (e.g. GitHub Pages) |

---

## 4. Non-goals (out of scope for v1)

- Daily puzzle feed from LinkedIn or third-party puzzle APIs
- Accounts, leaderboards, social sharing, or streaks synced to LinkedIn
- Native mobile apps
- Multiplayer or competitive modes
- User-generated puzzle editor
- Analytics backend or telemetry pipelines

---

## 5. Game rules (must match)

1. The board is a grid divided into **colored regions**.
2. Place exactly **one crown (queen)** in each **row**, **column**, and **colored region**.
3. Two crowns **must not touch**, including **diagonally** (8-neighbor adjacency).
4. Cells cycle through: **empty → X (eliminated) → crown → empty** on click/tap.
5. X marks are player aids only; they do not satisfy win conditions.
6. A puzzle is **won** when every row, column, and region has exactly one crown and no adjacency violations exist.

---

## 6. User stories

| ID | As a… | I want to… | So that… |
|----|-------|------------|----------|
| US-1 | Player | Pick any puzzle from a list | I can play more than once per day |
| US-2 | Player | Place crowns and X marks on the grid | I can solve using the same mechanics as LinkedIn |
| US-3 | Player | See when I violate rules or win | I get clear feedback without guessing |
| US-4 | Player | Undo my last move or clear the board | I can recover from mistakes |
| US-5 | Developer | Run the app with only static files | Deployment stays simple and public |

---

## 7. Functional requirements

### 7.1 Puzzle catalog (stubbed)

- **FR-1:** Ship at least **5** hand-authored puzzles in `puzzles.js` (or equivalent).
- **FR-2:** Each puzzle defines: `id`, `title`, `size`, `regions` (2D region IDs), and optional `solution` for dev/testing.
- **FR-3:** Puzzle picker UI loads catalog from local module only (no fetch to external hosts for puzzle data).

### 7.2 Core gameplay

- **FR-4:** Render grid with region background colors.
- **FR-5:** Click/tap cycles cell state: empty → X → crown → empty.
- **FR-6:** Validate constraints on demand or after each crown placement (configurable **auto-check**).
- **FR-7:** Detect win when all rows, columns, and regions have exactly one crown and no adjacency violations.
- **FR-8:** **Undo** removes the last state change; **Clear** resets the current puzzle.

### 7.3 Optional v1 enhancements (implement if low effort)

- **FR-9:** **Auto-place X’s** — when a crown is placed, mark orthogonally and diagonally adjacent cells with X if still empty.
- **FR-10:** Simple **hint** — highlight one region that still needs a crown (no LinkedIn API).

---

## 8. Non-functional requirements

| Category | Requirement |
|----------|-------------|
| Architecture | Static HTML + CSS + vanilla JavaScript; no build step required for v1 |
| Privacy | No cookies, accounts, or third-party trackers |
| Performance | Board interaction < 16ms perceived latency on modern desktop/mobile browsers |
| Accessibility | Keyboard-focusable cells; sufficient color contrast for regions |
| Licensing | MIT (or equivalent permissive) license in repo root |

---

## 9. Data model (stub — no API)

```javascript
{
  id: "puzzle-01",
  title: "Warm-up",
  size: 6,
  regions: [[0,0,1,1,...], ...],  // size × size region IDs
  solution: [[0,2], [1,4], ...]   // optional [row, col] crowns
}
```

Puzzles are **not** fetched from LinkedIn. Any future expansion adds entries to the local catalog only.

---

## 10. UX & UI requirements

- Header: product name, current puzzle title, puzzle selector
- Main: interactive grid, legend for controls
- Footer actions: Undo, Clear, (optional) Hint, toggle Auto-check / Auto-X
- Win state: non-blocking celebration message + button to pick another puzzle
- Mobile: responsive grid; touch targets ≥ 44px

---

## 11. Technical approach

| Layer | Choice |
|-------|--------|
| UI | Single-page `index.html` |
| Logic | `game.js` — validation, win detection, undo stack |
| Content | `puzzles.js` — stub catalog |
| Deploy | GitHub Pages or any static host |

**Repository:** `queens-clone` (public)

---

## 12. Success metrics (v1)

- Player can complete **3 different stub puzzles** in one session without errors
- All automated rule checks pass on included `solution` arrays
- Lighthouse performance score ≥ 90 on desktop for static deploy

---

## 13. Milestones

1. **M1 — PRD & scaffold:** PRD published, repo initialized, empty grid renders
2. **M2 — Core loop:** Placement, validation, win detection, 5 stub puzzles
3. **M3 — Polish:** Undo/clear, settings toggles, responsive layout, README + public repo

---

## 14. Open questions

- Target grid sizes for v1 (6×6 only vs mixed 6–8)?
- Branding: generic “Queens” vs workshop-specific name?
- Include puzzle numbers mimicking LinkedIn style for nostalgia?

---

## 15. Original intent (preserved)

> I want to build a clone of the linkedin puzzle game “queens” so I can play it more than once a day.

---

## 16. Implementation reference

Local prototype lives in this repository (`queens-clone`): static web app, stubbed `puzzles.js`, no external APIs. Validate puzzles with:

```bash
node validate-puzzles.mjs
```
