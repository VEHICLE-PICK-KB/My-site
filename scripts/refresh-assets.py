"""Refresh local CSS/JS cache fingerprints before publication (stdlib only)."""
from pathlib import Path
import hashlib
import re

root = Path(__file__).resolve().parents[1] / "dist"
content = root / "content.js"
text = content.read_text()
text = re.sub(r"(assets/[^'\"?]+)\?v=[a-f0-9]+", lambda m: m[1] + "?v=" + hashlib.sha256((root / m[1]).read_bytes()).hexdigest()[:12], text)
content.write_text(text)
index = root / "index.html"
text = index.read_text()
text = re.sub(r"((?:base|style)\.css|(?:content|project-view|app)\.js)\?v=[a-f0-9]+", lambda m: m[1] + "?v=" + hashlib.sha256((root / m[1]).read_bytes()).hexdigest()[:12], text)
index.write_text(text)
print("Asset fingerprints refreshed.")
