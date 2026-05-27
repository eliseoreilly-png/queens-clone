import { PUZZLES } from "./puzzles.js";
import {
  CELL_QUEEN,
  autoPlaceXs,
  createBoard,
  cycleCell,
  getViolations,
  hintRegion,
  isSolved,
} from "./game.js";

const REGION_COLORS = [
  "#f4a4a4",
  "#f4c27a",
  "#f4e87a",
  "#a8e6a1",
  "#7ad4f4",
  "#a4b4f4",
  "#d4a4f4",
  "#f4a4d4",
  "#c8b496",
  "#96c8b4",
  "#b496c8",
  "#96b4c8",
  "#e8c896",
];

const els = {
  grid: document.getElementById("grid"),
  puzzleSelect: document.getElementById("puzzle-select"),
  puzzleTitle: document.getElementById("puzzle-title"),
  status: document.getElementById("status"),
  btnUndo: document.getElementById("btn-undo"),
  btnClear: document.getElementById("btn-clear"),
  btnHint: document.getElementById("btn-hint"),
  autoCheck: document.getElementById("auto-check"),
  autoX: document.getElementById("auto-x"),
  winBanner: document.getElementById("win-banner"),
  btnNext: document.getElementById("btn-next"),
};

/** @type {import('./puzzles.js').typeof PUZZLES[0]} */
let currentPuzzle = PUZZLES[0];
/** @type {import('./game.js').CellState[][]} */
let board = createBoard(currentPuzzle);
/** @type {string | null} */
let hintRegionId = null;
let focusRow = 0;
let focusCol = 0;
const history = [];

function init() {
  PUZZLES.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.title;
    els.puzzleSelect.appendChild(opt);
  });
  els.puzzleSelect.value = currentPuzzle.id;
  loadPuzzle(currentPuzzle.id);

  els.puzzleSelect.addEventListener("change", (e) => loadPuzzle(e.target.value));
  els.btnUndo.addEventListener("click", undo);
  els.btnClear.addEventListener("click", clearBoard);
  els.btnHint.addEventListener("click", showHint);
  els.btnNext.addEventListener("click", nextPuzzle);
  els.autoCheck.addEventListener("change", render);
  els.autoX.addEventListener("change", render);
}

function loadPuzzle(id) {
  const puzzle = PUZZLES.find((p) => p.id === id) ?? PUZZLES[0];
  currentPuzzle = puzzle;
  board = createBoard(puzzle);
  history.length = 0;
  hintRegionId = null;
  focusRow = 0;
  focusCol = 0;
  els.winBanner.hidden = true;
  els.puzzleTitle.textContent = puzzle.title;
  els.puzzleSelect.value = puzzle.id;
  render();
}

function snapshot() {
  return board.map((row) => [...row]);
}

function pushHistory() {
  history.push(snapshot());
  if (history.length > 200) history.shift();
}

function undo() {
  const prev = history.pop();
  if (prev) {
    board = prev;
    hintRegionId = null;
    els.winBanner.hidden = true;
    render();
  }
}

function clearBoard() {
  pushHistory();
  board = createBoard(currentPuzzle);
  hintRegionId = null;
  els.winBanner.hidden = true;
  render();
}

function showHint() {
  const region = hintRegion(currentPuzzle, board);
  if (region === null) {
    hintRegionId = null;
    setStatus("Hint: every region already has a crown.");
  } else {
    hintRegionId = String(region);
    setStatus("Hint: place a crown in the highlighted region.");
  }
  render();
}

function nextPuzzle() {
  const idx = PUZZLES.findIndex((p) => p.id === currentPuzzle.id);
  const next = PUZZLES[(idx + 1) % PUZZLES.length];
  loadPuzzle(next.id);
}

function activateCell(row, col) {
  pushHistory();
  cycleCell(board, row, col);
  if (els.autoX.checked && board[row][col] === CELL_QUEEN) {
    autoPlaceXs(board, row, col, currentPuzzle.size);
  }
  hintRegionId = null;
  render();
}

function onCellClick(row, col) {
  focusRow = row;
  focusCol = col;
  activateCell(row, col);
}

function onCellKeydown(e, row, col) {
  const size = currentPuzzle.size;
  let r = row;
  let c = col;

  switch (e.key) {
    case "ArrowUp":
      r = Math.max(0, r - 1);
      break;
    case "ArrowDown":
      r = Math.min(size - 1, r + 1);
      break;
    case "ArrowLeft":
      c = Math.max(0, c - 1);
      break;
    case "ArrowRight":
      c = Math.min(size - 1, c + 1);
      break;
    case " ":
    case "Enter":
      e.preventDefault();
      activateCell(row, col);
      return;
    default:
      return;
  }

  e.preventDefault();
  focusRow = r;
  focusCol = c;
  focusCellButton(r, c);
}

function focusCellButton(row, col) {
  const btn = els.grid.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  btn?.focus();
}

function setStatus(msg) {
  els.status.textContent = msg;
}

function render() {
  const { size, regions } = currentPuzzle;
  const violations = els.autoCheck.checked ? getViolations(board, currentPuzzle) : new Set();
  const solved = isSolved(board, currentPuzzle);

  els.grid.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  els.grid.innerHTML = "";

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const regionId = regions[r][c];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cell";
      btn.style.backgroundColor = REGION_COLORS[regionId % REGION_COLORS.length];
      btn.dataset.row = String(r);
      btn.dataset.col = String(c);
      btn.setAttribute("role", "gridcell");
      btn.setAttribute(
        "aria-label",
        `Row ${r + 1}, column ${c + 1}, region ${regionId + 1}`,
      );

      const state = board[r][c];
      if (state === "x") btn.classList.add("is-x");
      if (state === "queen") btn.classList.add("is-queen");
      if (violations.has(`${r},${c}`)) btn.classList.add("is-violation");
      if (hintRegionId !== null && String(regionId) === hintRegionId) {
        btn.classList.add("is-hint");
      }

      btn.textContent = state === "queen" ? "♛" : state === "x" ? "×" : "";
      btn.addEventListener("click", () => onCellClick(r, c));
      btn.addEventListener("keydown", (e) => onCellKeydown(e, r, c));
      btn.addEventListener("focus", () => {
        focusRow = r;
        focusCol = c;
      });
      els.grid.appendChild(btn);
    }
  }

  focusCellButton(focusRow, focusCol);

  if (solved) {
    els.winBanner.hidden = false;
    setStatus("Puzzle solved! Pick another from the menu or click Next.");
  } else if (!els.status.textContent.startsWith("Hint:")) {
    const crownCount = board.flat().filter((s) => s === CELL_QUEEN).length;
    setStatus(`${crownCount} of ${size} crowns placed. Tap a cell: empty → × → ♛.`);
  }

  els.btnUndo.disabled = history.length === 0;
}

init();
