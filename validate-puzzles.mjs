import { PUZZLES } from "./puzzles.js";
import { CELL_QUEEN, createBoard, getViolations, isSolved } from "./game.js";

function isRegionContiguous(regions, size, regionId) {
  const cells = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (regions[r][c] === regionId) cells.push([r, c]);
    }
  }
  if (cells.length === 0) return false;
  const seen = new Set([`${cells[0][0]},${cells[0][1]}`]);
  const stack = [cells[0]];
  const orth = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of orth) {
      const nr = r + dr;
      const nc = c + dc;
      const key = `${nr},${nc}`;
      if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
      if (regions[nr][nc] !== regionId || seen.has(key)) continue;
      seen.add(key);
      stack.push([nr, nc]);
    }
  }
  return seen.size === cells.length;
}

let failed = false;

for (const puzzle of PUZZLES) {
  const board = createBoard(puzzle);
  for (const [r, c] of puzzle.solution) {
    board[r][c] = CELL_QUEEN;
  }
  const violations = getViolations(board, puzzle);
  const solved = isSolved(board, puzzle);
  const regionIds = [...new Set(puzzle.regions.flat())];
  const contiguous = regionIds.every((id) =>
    isRegionContiguous(puzzle.regions, puzzle.size, id),
  );
  const ok = violations.size === 0 && solved && contiguous;
  console.log(
    `${puzzle.id}: violations=${violations.size} solved=${solved} contiguous=${contiguous} ${ok ? "OK" : "FAIL"}`,
  );
  if (!ok) failed = true;
}

process.exit(failed ? 1 : 0);
