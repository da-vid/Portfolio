import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import cookbook from "../src/data/cookbook.json" with { type: "json" };

function read(path: string) {
  const content = readFileSync(new URL(`../dist/recipes/${path}`, import.meta.url), "utf8");
  assert.doesNotMatch(content, /(?:drive|docs)\.google\.com|file:\/\/|\/home\/agent\/|\/Users\/|sources\.json|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  return content;
}

const library = read("index.html");
const recipes = cookbook.map(({ recipe }) => recipe);
const version = createHash("sha256").update(JSON.stringify(recipes)).digest("hex");
assert.ok(recipes.length > 0);
assert.equal(new Set(recipes.map(recipe => recipe.id)).size, recipes.length);
assert.deepEqual(JSON.parse(read("data/version.json")), { schema: 1, version, count: recipes.length });
assert.deepEqual(JSON.parse(read("data/recipes.json")), { schema: 1, version, recipes });

for (const { id, ingredients, steps } of recipes) {
  assert.match(id, /^[a-z0-9-]+$/);
  assert.ok(library.includes(`/recipes/${id}/"`), `Missing library link for ${id}`);
  const page = read(`${id}/index.html`);
  assert.ok(page.includes(`data-recipe="${id}"`));
  assert.equal(page.match(/class="step"/g)?.length, steps.length, id);
  assert.equal(page.match(/type="checkbox"/g)?.length, ingredients.length, id);
}
console.log(`Checked ${recipes.length} recipe pages and MIRA feed ${version}.`);
