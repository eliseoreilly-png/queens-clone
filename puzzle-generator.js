const ORTH = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
];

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
  while (stack.length) {
    const [r, c] = stack.pop();
    for (const [dr, dc] of ORTH) {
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

function growContiguousRegions(size) {
  const grid = Array.from({ length: size }, () => Array(size).fill(-1));
  const seeds = [];
  const used = new Set();

  for (let id = 0; id < size; id++) {
    let placed = false;
    for (let attempts = 0; attempts < 200; attempts++) {
      const r = Math.floor(Math.random() * size);
      const c = Math.floor(Math.random() * size);
      const key = `${r},${c}`;
      if (!used.has(key)) {
        used.add(key);
        grid[r][c] = id;
        seeds.push([r, c]);
        placed = true;
        break;
      }
    }
    if (!placed) return null;
  }

  const queues = seeds.map((seed, id) => [[...seed]]);
  let remaining = size * size - size;

  while (remaining > 0) {
    const order = [...Array(size).keys()].sort(() => Math.random() - 0.5);
    let grew = false;
    for (const id of order) {
      if (queues[id].length === 0) continue;
      const idx = Math.floor(Math.random() * queues[id].length);
      const [r, c] = queues[id][idx];
      const neighbors = [];
      for (const [dr, dc] of ORTH) {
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
      const [nr, nc] = neighbors[Math.floor(Math.random() * neighbors.length)];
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

/**
 * @param {number} size Grid dimension (4–8 recommended).
 * @param {number} maxAttempts
 * @returns {{ id: string, title: string, size: number, regions: number[][], solution: number[][] } | null}
 */
export function generatePuzzle(size, maxAttempts = 8000) {
  const clamped = Math.min(8, Math.max(4, size));
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const regions = growContiguousRegions(clamped);
    if (!regions) continue;
    const solution = solve(clamped, regions);
    if (solution) {
      return {
        id: `generated-${Date.now()}-${attempt}`,
        title: `Random (${clamped}×${clamped})`,
        size: clamped,
        regions,
        solution,
      };
    }
  }
  return null;
}

/**
 * Yields to the browser occasionally so the UI stays responsive.
 * @param {number} size
 * @param {number} maxAttempts
 */
export async function generatePuzzleAsync(size, maxAttempts = 8000) {
  const clamped = Math.min(8, Math.max(4, size));
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt % 150 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    const regions = growContiguousRegions(clamped);
    if (!regions) continue;
    const solution = solve(clamped, regions);
    if (solution) {
      return {
        id: `generated-${Date.now()}-${attempt}`,
        title: `Random (${clamped}×${clamped})`,
        size: clamped,
        regions,
        solution,
      };
    }
  }
  return null;
}
