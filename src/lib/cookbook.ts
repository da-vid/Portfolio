import cookbook from "../data/cookbook.json";

export const categories = [
  "All recipes", "Mains", "Pasta & noodles", "Soups & stews", "Breakfast & baking", "Sides & sauces",
];

function category(id: string) {
  if (/brownies|cookies|waffles|stromboli|swoalts|granola|pudding|scented-cream/.test(id)) return categories[4];
  if (/marinade|esquites|green-beans|broccoli|frozen-peas|pesto|miso-caesar|sweet-potato/.test(id)) return categories[5];
  if (/chili(?!-mac)|soup|gumbo|bourguignon|goulash|ramen/.test(id)) return categories[3];
  if (/pasta|noodles|lasagna|bolognese|ragu|rigatoni|mac-and-cheese|penne|spaghetti|linguine|shells|ravioli|ziti|macaroni|chili-mac/.test(id)) return categories[2];
  return categories[1];
}

const featured = [
  "oven-roasted-chicken-shawarma", "spaghetti-with-lemon-and-basil",
  "salted-chocolate-chunk-shortbread-cookies", "instant-pot-lasagna-soup",
  "yeasted-buttermilk-vanilla-waffles", "miso-caesar-dressing-and-salad",
];

export const entries = cookbook.map(({ recipe, makes, ...credits }) => {
  const portions = String(recipe.servings);
  const yieldText = makes || (/^\d+([–-]\d+)?$/.test(portions)
    ? `${portions} ${portions === "1" ? "serving" : "servings"}` : portions);
  const count = recipe.steps.length;
  const index = featured.indexOf(recipe.id);
  return {
    ...recipe, ...credits, category: category(recipe.id),
    order: index < 0 ? featured.length : index,
    meta: [yieldText, recipe.time, `${count} ${count === 1 ? "step" : "steps"}`].filter(Boolean),
  };
}).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "en"));

export type Entry = typeof entries[number];

// Keep the companion feed unchanged while typesetting common cooking fractions on the web.
const fractions: Record<string, string> = {
  "1/8": "⅛", "1/4": "¼", "1/3": "⅓", "3/8": "⅜", "1/2": "½",
  "5/8": "⅝", "2/3": "⅔", "3/4": "¾", "7/8": "⅞",
};
export function displayAmount(text: string) {
  return text
    .replace(/(?<!\/)\b(\d+(?: \d+\/\d+)?) cup\b/g, (value, n: string) => Number.parseInt(n) > 1 || n.includes(" ") ? `${n} cups` : value)
    .replace(/\b(?:(\d+) )?(\d+\/\d+)\b/g, (value, whole, part) =>
      fractions[part] ? (whole ?? "") + fractions[part] : value);
}
