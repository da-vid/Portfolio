"""Import the public cookbook as portfolio content. Never read the private CookCLI bundle."""
import argparse
import hashlib
import json
from pathlib import Path
import re
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("archive", type=Path, help="Public recipe-box.zip")
args = parser.parse_args()
with ZipFile(args.archive) as archive:
    manifest = json.loads(archive.read("data/version.json"))
    feed = json.loads(archive.read("data/recipes.json"))
    page = archive.read("index.html").decode()

def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))

recipes = feed["recipes"]
digest = hashlib.sha256(compact(recipes).encode()).hexdigest()
if (manifest != dict(schema=1, count=len(recipes), version=digest)
        or feed["version"] != digest or feed["schema"] != 1 or not recipes):
    raise ValueError("Invalid public recipe feed or version")

match = re.search(r'<script id="recipe-data" type="application/json">(.*?)</script>', page, re.S)
if not match:
    raise ValueError("Missing public viewer data")
viewer = {item["id"]: item["recipe"] for item in json.loads(match[1])}
content = []
for recipe in recipes:
    slug = recipe["id"]
    if not re.fullmatch(r"[a-z0-9-]+", slug):
        raise ValueError("Invalid slug")
    entry = viewer.pop(slug)
    meta = entry["metadata"]["map"]
    if meta["title"] != recipe["title"]:
        raise ValueError(f"Title mismatch for {slug}")
    content.append(dict(
        recipe=recipe,
        author=meta.get("author", ""),
        source=meta.get("source-name") or meta.get("source-author", ""),
        url=meta.get("source-url", ""),
        makes=meta.get("makes", ""),
        equipment=list(dict.fromkeys(item["name"] for item in entry["cookware"])),
    ))
if viewer:
    raise ValueError("Unmatched recipes in public viewer")
# One record per line keeps subsequent changes localized to the affected recipes.
text = "[\n" + ",\n".join("  " + compact(row) for row in content) + "\n]\n"
if re.search(r'(?:drive|docs)\.google\.com|file://|/home/|/Users/|[\w.+-]+@[\w.-]+\.[a-z]{2,}', text, re.I):
    raise ValueError("Possible private data in cookbook")
(Path(__file__).resolve().parents[1] / "src/data/cookbook.json").write_text(text, encoding="utf-8")
print(f"Imported {len(content)} recipes from the public archive ({digest})")
