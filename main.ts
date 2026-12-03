// Fridge Raid Breakfast entry: writes one complete 10-minute,
// high-protein breakfast recipe to entry.txt.
// Node 22, no dependencies. Deterministic: same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One-Pan Cheesy Egg & Oat Scramble
Serves 1 · 10 minutes · ~32g protein per serving

Ingredients
- 2 eggs
- 40g rolled oats
- 100g Greek yogurt
- 1 slice bread, torn into chunks
- 1 small handful frozen mixed veg
- 30g grated cheese
- 1 tsp butter or oil
- Salt, pepper and a pinch of chilli flakes

Steps
1. Melt the butter in a pan over medium heat and tip in the frozen veg; cook 2 minutes until soft.
2. Beat the eggs with the oats, yogurt, salt and pepper, then pour into the pan.
3. Scatter over the bread chunks and cheese; stir gently until the eggs just set, about 3 minutes.
4. Take the pan off the heat and let it sit 30 seconds so the cheese sets, then slide onto a plate, sprinkle with chilli flakes and eat straight away.

Tip: stale bread works best here — it soaks up the egg without going soggy.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
