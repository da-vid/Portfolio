export {};

const recipe = document.querySelector<HTMLElement>("[data-recipe]")!;
const printButton = recipe.querySelector<HTMLButtonElement>("#print")!;
const reset = recipe.querySelector<HTMLButtonElement>("#reset")!;
const inputs = Array.from(recipe.querySelectorAll<HTMLInputElement>('.ingredients input'));
const key = `recipe-box:checks:${recipe.dataset.recipe}`;

printButton.hidden = false;
printButton.addEventListener("click", () => window.print());
function update() {
  const checks = inputs.map(input => input.checked);
  reset.hidden = !checks.some(Boolean);
  try { sessionStorage.setItem(key, JSON.stringify(checks)); } catch { /* Storage unavailable. */ }
}
try {
  const checks = JSON.parse(sessionStorage.getItem(key) ?? "[]");
  inputs.forEach((input, i) => { input.checked = checks[i] === true; });
} catch { /* Start unchecked. */ }
inputs.forEach(input => input.addEventListener("change", update));
reset.addEventListener("click", () => {
  inputs.forEach(input => { input.checked = false; });
  inputs[0]?.focus();
  update();
});
update();
