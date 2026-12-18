import { isSaved } from "./bookmarks";

const controls = document.querySelector<HTMLElement>(".controls")!;
const search = controls.querySelector("input")!;
const sort = controls.querySelector("select")!;
const filters = Array.from(controls.querySelectorAll<HTMLButtonElement>(".filters button"));
const count = controls.querySelector(".count")!;
const saved = controls.querySelector<HTMLButtonElement>("#saved")!;
const grid = document.querySelector<HTMLElement>(".grid")!;
const empty = document.querySelector<HTMLElement>(".empty")!;
const reset = empty.querySelector("button")!;
const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const dishes = Array.from(grid.querySelectorAll<HTMLElement>(".dish"), (card, index) => {
  const title = card.querySelector("h2")!.textContent!;
  const category = card.querySelector(".eyebrow")!.textContent!;
  const { slug, keywords, steps } = card.dataset;
  return { card, title, category, index, slug: slug!, steps: Number(steps),
    text: normalize([title, category, slug!.replaceAll("-", " "), keywords].join(" ")) };
});

// Support links from the standalone viewer that used #recipe/<slug>.
if (location.hash.startsWith("#recipe/")) {
  const match = dishes.find(dish => dish.slug === location.hash.slice(8));
  if (match) location.replace(match.card.querySelector("a")!.href);
}

let category = 0;
let onlySaved = false;
function render() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let matched = 0;
  for (const dish of dishes) {
    dish.card.hidden = (onlySaved && !isSaved(dish.slug))
      || (category !== 0 && dish.category !== filters[category].textContent)
      || !terms.every(term => dish.text.includes(term));
    if (!dish.card.hidden) matched++;
  }
  count.textContent = `${matched} ${matched === 1 ? "recipe" : "recipes"}`;
  filters.forEach((button, i) => button.setAttribute("aria-pressed", String(category === i)));
  saved.setAttribute("aria-pressed", String(onlySaved));
  empty.hidden = matched > 0;
  if (!matched) {
    const noSaved = onlySaved && !dishes.some(dish => isSaved(dish.slug));
    empty.querySelector("h2")!.textContent = noSaved ? "No saved recipes yet" : "No recipes found";
    empty.querySelector("p")!.textContent = noSaved
      ? "Use the bookmark on a recipe to save it here." : "Try a different ingredient or clear your filters.";
    reset.textContent = noSaved ? "Browse recipes" : "Clear filters";
  }
  // Restore the same list when returning from a recipe, without putting search terms in links.
  const url = new URL(location.href);
  if (onlySaved) url.hash = "saved";
  else if (url.hash === "#saved") url.hash = "";
  history.replaceState({ category, query: search.value, sort: sort.value }, "", url);
}

function reorder() {
  dishes.sort((a, b) => {
    if (sort.value === "featured") return a.index - b.index;
    if (sort.value === "steps" && a.steps !== b.steps) return a.steps - b.steps;
    return a.title.localeCompare(b.title, "en");
  });
  grid.replaceChildren(...dishes.map(dish => dish.card));
  render();
}

function restore() {
  category = history.state?.category ?? 0;
  search.value = history.state?.query ?? "";
  sort.value = history.state?.sort ?? "featured";
  onlySaved = location.hash === "#saved";
  reorder();
}
filters.forEach((button, index) => button.addEventListener("click", () => { category = index; render(); }));
saved.addEventListener("click", () => { onlySaved = !onlySaved; render(); });
reset.addEventListener("click", () => {
  search.value = "";
  category = 0;
  onlySaved = false;
  render();
  search.focus();
});
search.addEventListener("input", render);
sort.addEventListener("change", reorder);
document.addEventListener("bookmarks-changed", render);
window.addEventListener("pageshow", event => { if (event.persisted) restore(); });
controls.hidden = false;
saved.hidden = false;
restore();
