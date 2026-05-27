/**
 * Generate puzzles where each color region is one connected block (4-neighbor).
 * Run: node scripts/generate-contiguous-puzzles.mjs
 */

function canPlace(queens, r, c) {
  for (const [qr, qc] of queens) {
    if (qc === c) return false;
    if (Math.abs(qr - r) <= 1 && Math.abs(qc - c) <= 1) return false;
  }
  return true;
}

function solve(size, regions, row = 0, queens = [], usedCols = new Set(), usedRegions = new Set()) {
  if (row === size) return queens;
  for (let c = 0; c < size; c++) {
    const region = regions[row][c];
    if (usedCols.has(c) || usedRegions.has(region)) continue;
    if (!canPlace(queens, row, c)) continue;
    const next = [...queens, [row, c]];
    const res = solve(
      size,
      regions,
      row + 1,
      next,
      new Set([...usedCols, c]),
      new Set([...usedRegions, region]),
    );
    if (res) return res;
  }
  return null;
}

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

function allRegionsContiguous(regions, size) {
  const ids = [...new Set(regions.flat())];
  return ids.every((id) => isRegionContiguous(regions, size, id));
}

/** Multi-source BFS growth: each region expands from a seed into a connected blob. */
function growContiguousRegions(size) {
  const grid = Array.from({ length: size }, () => Array(size).fill(-1));
  const seeds = [];
  const used = new Set();

  for (let id = 0; id < size; id++) {
    let attempts = 0;
    while (attempts < 200) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      const key = `${r},${c}`;
      if (!used.has(key)) {
        used.add(key);
        grid[r][c] = id;
        seeds.push([r, c]);
        break;
      }
      attempts++;
    }
    if (grid.flat().filter((v) => v === id).length === 0) return null;
  }

  const queues = Array.from({ length: size }, (_, id) => [[...seeds[id]]]);
  let remaining = size * size - size;

  while (remaining > 0) {
    const order = [...Array(size).keys()].sort(() => Math.random() - 0.5);
    let grew = false;
    for (const id of order) {
      if (queues[id].length === 0) continue;
      const idx = Math.floor(Math.random() * queues[id].length);
      const [r, c] = queues[id][idx];
      const orth = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
      ];
      const neighbors = [];
      for (const [dr, dc] of orth) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr][nc] === -1) {
          neighbors.push([nr, nc]);
        }
      }
      if (neighbors.length === 0) {
        queues[id].splice(idx, 1);
        continue;
      }
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      const [nr, nc] = pick;
      grid[nr][nc] = id;
      queues[id].push([nr, nc]);
      remaining--;
      grew = true;
      break;
    }
    if (!grew) return null;
  }

  if (!allRegionsContiguous(grid, size)) return null;
  return grid;
}

const sizes = [4, 5, 5, 6, 7];
const titles = [
  "Starter (4×4)",
  "Garden (5×5)",
  "Terraces (5×5)",
  "Mosaic (6×6)",
  "Challenge (7×7)",
];
const puzzles = [];

for (let i = 0; i < sizes.length; i++) {
  const size = sizes[i];
  let found = null;
  for (let attempt = 0; attempt < 8000; attempt++) {
    const regions = growContiguousRegions(size);
    if (!regions) continue;
    const solution = solve(size, regions);
    if (solution) {
      found = { regions, solution };
      break;
    }
  }
  if (!found) {
    console.error(`Failed to generate puzzle for size ${size}`);
    process.exit(1);
  }
  puzzles.push({
    id: `puzzle-${String(i + 1).padStart(2, "0")}`,
    title: titles[i],
    size,
    regions: found.regions,
    solution: found.solution,
  });
}

console.log(JSON.stringify(puzzles, null, 2));
