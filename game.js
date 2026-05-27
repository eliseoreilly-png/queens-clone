/** @typedef {'empty' | 'x' | 'queen'} CellState */

export const CELL_EMPTY = "empty";
export const CELL_X = "x";
export const CELL_QUEEN = "queen";

const NEIGHBORS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

/**
 * @param {import('./puzzles.js').typeof import('./puzzles.js').PUZZLES[0]} puzzle
 */
export function createBoard(puzzle) {
  const { size } = puzzle;
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => CELL_EMPTY),
  );
}

/**
 * @param {CellState[][]} board
 * @param {number} row
 * @param {number} col
 */
export function cycleCell(board, row, col) {
  const order = [CELL_EMPTY, CELL_X, CELL_QUEEN];
  const idx = order.indexOf(board[row][col]);
  board[row][col] = order[(idx + 1) % order.length];
}

/**
 * @param {CellState[][]} board
 * @param {import('./puzzles.js').typeof import('./puzzles.js').PUZZLES[0]} puzzle
 */
export function getViolations(board, puzzle) {
  const { size, regions } = puzzle;
  const violations = new Set();
  const queens = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === CELL_QUEEN) queens.push({ r, c });
    }
  }

  const rowCounts = Array(size).fill(0);
  const colCounts = Array(size).fill(0);
  const regionCounts = new Map();

  for (const { r, c } of queens) {
    rowCounts[r]++;
    colCounts[c]++;
    const region = regions[r][c];
    regionCounts.set(region, (regionCounts.get(region) || 0) + 1);
  }

  for (let i = 0; i < size; i++) {
    if (rowCounts[i] > 1) {
      for (let c = 0; c < size; c++) {
        if (board[i][c] === CELL_QUEEN) violations.add(key(i, c));
      }
    }
    if (colCounts[i] > 1) {
      for (let r = 0; r < size; r++) {
        if (board[r][i] === CELL_QUEEN) violations.add(key(r, i));
      }
    }
  }

  for (const count of regionCounts.values()) {
    if (count > 1) {
      for (const { r, c } of queens) violations.add(key(r, c));
    }
  }

  for (let i = 0; i < queens.length; i++) {
    for (let j = i + 1; j < queens.length; j++) {
      const a = queens[i];
      const b = queens[j];
      if (Math.abs(a.r - b.r) <= 1 && Math.abs(a.c - b.c) <= 1) {
        violations.add(key(a.r, a.c));
        violations.add(key(b.r, b.c));
      }
    }
  }

  return violations;
}

/**
 * @param {CellState[][]} board
 * @param {import('./puzzles.js').typeof import('./puzzles.js').PUZZLES[0]} puzzle
 */
export function isSolved(board, puzzle) {
  const { size, regions } = puzzle;
  const queens = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (board[r][c] === CELL_QUEEN) queens.push({ r, c });
    }
  }

  if (queens.length !== size) return false;
  if (getViolations(board, puzzle).size > 0) return false;

  const regionsSeen = new Set();
  for (const { r, c } of queens) regionsSeen.add(regions[r][c]);
  const uniqueRegions = new Set(regions.flat());
  return regionsSeen.size === uniqueRegions.size;
}

/**
 * @param {CellState[][]} board
 * @param {number} row
 * @param {number} col
 */
export function autoPlaceXs(board, row, col, size) {
  if (board[row][col] !== CELL_QUEEN) return;
  for (const [dr, dc] of NEIGHBORS) {
    const nr = row + dr;
    const nc = col + dc;
    if (nr >= 0 && nr < size && nc >= 0 && nc < size && board[nr][nc] === CELL_EMPTY) {
      board[nr][nc] = CELL_X;
    }
  }
}

/**
 * Returns a region id that still needs a crown, or null if every region has one.
 * @param {import('./puzzles.js').typeof import('./puzzles.js').PUZZLES[0]} puzzle
 * @param {CellState[][]} board
 */
export function hintRegion(puzzle, board) {
  const regionsWithQueen = new Set();
  for (let r = 0; r < puzzle.size; r++) {
    for (let c = 0; c < puzzle.size; c++) {
      if (board[r][c] === CELL_QUEEN) {
        regionsWithQueen.add(puzzle.regions[r][c]);
      }
    }
  }
  const allRegions = [...new Set(puzzle.regions.flat())];
  const needsCrown = allRegions.filter((id) => !regionsWithQueen.has(id));
  if (needsCrown.length === 0) return null;
  return needsCrown[Math.floor(Math.random() * needsCrown.length)];
}

function key(r, c) {
  return `${r},${c}`;
}

export function parseKey(k) {
  const [r, c] = k.split(",").map(Number);
  return { r, c };
}
