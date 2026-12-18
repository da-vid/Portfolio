const key = "recipe-box:saved:v1";
const buttons = document.querySelectorAll<HTMLButtonElement>("[data-save]");

function readSaved(): Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(ids)) return new Set(ids.filter(id => typeof id === "string"));
  } catch { /* The viewer also works with browser storage disabled. */ }
  return new Set();
}

let saved = readSaved();
export function isSaved(id: string) { return saved.has(id); }

function refresh() {
  buttons.forEach(button => {
    const active = isSaved(button.dataset.save!);
    button.hidden = false;
    button.setAttribute("aria-pressed", String(active));
    button.title = active ? "Remove from saved recipes" : "Save recipe";
    const label = button.querySelector("span");
    if (label) label.textContent = active ? "Saved" : "Save";
  });
  document.dispatchEvent(new Event("bookmarks-changed"));
}

buttons.forEach(button => button.addEventListener("click", () => {
  const id = button.dataset.save!;
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try { localStorage.setItem(key, JSON.stringify([...saved])); } catch { /* In-memory only. */ }
  refresh();
}));

function sync() { saved = readSaved(); refresh(); }
window.addEventListener("storage", sync);
window.addEventListener("pageshow", event => { if (event.persisted) sync(); });
refresh();
