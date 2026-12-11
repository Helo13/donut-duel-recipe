import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Brown-Butter Potato Donuts (12)\n" +
  "Dough: 250g bread flour, 100g cooled mashed potato, 40g sugar, 5g instant yeast, 3g salt, 1 egg (50g), 90ml warm milk (35°C), 35g soft butter. Glaze: 180g icing sugar, 45ml milk, 30g butter, 1 tsp vanilla, pinch salt. Oil for frying.\n" +
  "1. Mix all but butter; knead 5 min. Add butter, knead 8-10 min till smooth, elastic, slightly sticky. Don't add flour.\n" +
  "2. Cover, proof 60 min till doubled. Roll 1.5cm thick, cut 7cm rings onto floured parchment squares. Proof 30-40 min till puffy; finger dent springs back slowly.\n" +
  "3. Heat 5cm oil to 175°C. Lower in 3-4 donuts, remove parchment with tongs. Fry 60-90 sec/side, flipping once, till golden with pale white ring. Drain on rack 2 min.\n" +
  "4. Brown glaze butter 2-3 min till nutty. Whisk with sugar, milk, vanilla, salt till thick but pourable. Dip tops, let excess drip, set 10 min till crackly.\n" +
  "Potato keeps crumb pillowy tomorrow; brown-butter glaze tastes like toffee.";

if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`entry length ${LINE.length} outside 1..1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
