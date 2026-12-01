import { mkdirSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl: Midnight Miso Butter Ramen.
// One pack of instant noodles, upgraded with exact amounts, timed steps,
// two variations and three tips — the whole entry, 1 to 1000 characters.
const ENTRY =
  "Midnight Miso Butter Ramen — one pack, upgraded.\n" +
  "Broth boost (400ml water): pack sachet, 1 tsp miso, 1 tsp soy, 1 tsp sesame oil, 1 tsp rice vinegar, 1/2 tsp chilli crisp, 15g butter.\n" +
  "Protein: 1 egg, 60g shredded roast chicken.\n" +
  "Veg: 1 spring onion, sliced; 40g peas; 30g carrot, shredded; 30g spinach.\n" +
  "Toppings: 1 tsp sesame seeds, more chilli crisp.\n" +
  "Cook: boil 400ml water on high. Whisk in sachet, miso, soy; noodles 2 min on medium-high. Add peas and carrot, 1 min. Crack in the egg; poach 2 min, don't stir. Off heat, stir in butter, oil, vinegar till silky; spinach wilts in 30 seconds. Top with chicken, spring onion, sesame.\n" +
  "Variations: (1) Tom yum — swap miso and butter for 1 tbsp lime juice + 1 tsp fish sauce. (2) Creamy peanut — swap miso for 1 tbsp peanut butter, top with crushed peanuts.\n" +
  "Tips: (1) 400ml, not 500ml — richer broth. (2) Butter in off the heat, so it emulsifies. (3) Eat in 5 minutes — noodles drink the broth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
