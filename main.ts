import { mkdirSync, writeFileSync } from "node:fs";

// One Pan, One Perfect Omelette — written fresh from the spec in
// competition.yaml / RULES.txt: exact amounts, step-by-step cooking with
// times and heat, two variations, three tips. Gate: 1-1000 UTF-8 chars.
// v2: tightened to fit the 1000-char gate; kept every required element.
const RECIPE = `One Pan, One Perfect Omelette
Serves 1, 6 minutes, 20 cm pan

Ingredients
- 3 large eggs, room temp
- 1 tbsp butter (15 g)
- 2 tbsp grated Gruyere
- 1 tbsp chopped chives
- 1/2 tbsp cream
- Salt, white pepper

Steps
1. Whisk eggs, cream, salt, pepper 20 sec till one pale gold liquid.
2. Melt butter over medium heat 1 min till foaming and nutty; swirl to coat.
3. Pour in eggs; stir slow circles 30 sec, scraping edges in, till soft curds.
4. Stop stirring; shake pan flat; cook 30 sec till top is just set, still glossy.
5. Scatter cheese and chives on one half, fold in thirds, slide onto a warm plate.

Variations
- Smoky mushroom: fry 3 sliced mushrooms in the butter first; use smoked cheddar, pinch of paprika.
- Green goddess: fold in spinach and a spoon of pesto; finish with lemon zest.

Tips
1. Room-temp eggs cook evenly; cold eggs seize and go rubbery.
2. Medium heat only: high heat browns the eggs before they set.
3. Pull it off while the top still shines; it finishes on the plate.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
