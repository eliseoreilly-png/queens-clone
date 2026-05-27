import { generatePuzzle } from "../puzzle-generator.js";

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
  const puzzle = generatePuzzle(size, 12000);
  if (!puzzle) {
    console.error(`Failed to generate puzzle for size ${size}`);
    process.exit(1);
  }
  puzzles.push({
    ...puzzle,
    id: `puzzle-${String(i + 1).padStart(2, "0")}`,
    title: titles[i],
  });
}

console.log(JSON.stringify(puzzles, null, 2));
