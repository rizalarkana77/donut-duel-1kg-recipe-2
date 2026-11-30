import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const recipe = `1KG HIGH-PROTEIN DONUTS (makes ~24)
Ingredients: 1000g high-protein bread flour (13%+ protein), 30g skim milk powder, 520g warm milk (35C), 120g sugar, 14g instant yeast, 12g salt, 2 eggs (100g), 100g soft butter, 10g vanilla extract.
Method:
1. Knead: mix all except butter 3 min; add butter, knead 12 min until smooth windowpane, dough temp 26C.
2. Proof: cover, rise 60 min at 28C until doubled.
3. Shape: roll to 12mm thick, cut 8cm rings, rest 30 min on floured tray.
4. Fry: oil 5cm deep at 170C, fry 60-75 sec per side, flip once, until golden; drain on rack.
Glaze A Vanilla: whisk 250g icing sugar + 40g milk + 5g vanilla; dip warm (not hot) donuts.
Glaze B Chocolate: whisk 200g icing sugar + 30g cocoa + 50g milk; dip warm donuts.
Fail-proof tips:
1. Poke test: dent springs back slowly = ready; fast = underproofed.
2. Hold oil at 168-172C and fry small batches so temp never crashes.
3. Milk max 35C - hotter kills yeast; butter must be soft, never melted.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} chars to ${join(outputDir, "entry.txt")}`);
