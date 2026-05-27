/**
 * Stub puzzle catalog — no external API.
 * Each region is a single connected color block (orthogonal adjacency).
 */
export const PUZZLES = [
  {
    id: "puzzle-01",
    title: "Starter (4×4)",
    size: 4,
    regions: [
      [3, 2, 2, 1],
      [3, 3, 1, 1],
      [0, 0, 1, 1],
      [0, 0, 1, 1],
    ],
    solution: [
      [0, 2],
      [1, 0],
      [2, 3],
      [3, 1],
    ],
  },
  {
    id: "puzzle-02",
    title: "Garden (5×5)",
    size: 5,
    regions: [
      [0, 0, 0, 2, 2],
      [0, 0, 2, 2, 1],
      [0, 0, 2, 1, 1],
      [4, 4, 4, 1, 1],
      [3, 3, 3, 1, 1],
    ],
    solution: [
      [0, 3],
      [1, 1],
      [2, 4],
      [3, 0],
      [4, 2],
    ],
  },
  {
    id: "puzzle-03",
    title: "Terraces (5×5)",
    size: 5,
    regions: [
      [3, 3, 3, 3, 3],
      [2, 2, 2, 4, 4],
      [0, 0, 1, 4, 4],
      [0, 1, 1, 1, 1],
      [0, 0, 1, 1, 1],
    ],
    solution: [
      [0, 3],
      [1, 1],
      [2, 4],
      [3, 0],
      [4, 2],
    ],
  },
  {
    id: "puzzle-04",
    title: "Mosaic (6×6)",
    size: 6,
    regions: [
      [0, 4, 4, 4, 4, 4],
      [0, 0, 4, 2, 2, 2],
      [0, 0, 2, 2, 2, 2],
      [0, 1, 1, 5, 5, 5],
      [0, 1, 1, 5, 5, 3],
      [0, 1, 1, 1, 3, 3],
    ],
    solution: [
      [0, 0],
      [1, 2],
      [2, 4],
      [3, 1],
      [4, 3],
      [5, 5],
    ],
  },
  {
    id: "puzzle-05",
    title: "Challenge (7×7)",
    size: 7,
    regions: [
      [3, 3, 3, 3, 2, 2, 2],
      [3, 3, 1, 1, 1, 2, 2],
      [3, 3, 6, 1, 1, 1, 0],
      [4, 4, 6, 6, 0, 0, 0],
      [4, 4, 6, 6, 0, 0, 0],
      [4, 4, 6, 6, 5, 5, 0],
      [4, 4, 6, 6, 5, 5, 5],
    ],
    solution: [
      [0, 0],
      [1, 5],
      [2, 3],
      [3, 1],
      [4, 4],
      [5, 2],
      [6, 6],
    ],
  },
];
