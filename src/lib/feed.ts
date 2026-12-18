import { createHash } from "node:crypto";
import cookbook from "../data/cookbook.json";

// Preserve the order and schema used by installed MIRA companions.
const recipes = cookbook.map(({ recipe }) => recipe);
const version = createHash("sha256").update(JSON.stringify(recipes)).digest("hex");
export const feed = { schema: 1, version, recipes };
export const manifest = { schema: 1, version, count: recipes.length };
