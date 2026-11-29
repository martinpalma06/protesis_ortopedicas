from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
TEMPLATE = (ROOT / "templates" / "index.html").read_text(encoding="utf-8")

# Replace Flask's static URL helper with regular static-site paths.
HTML = re.sub(
    r"\{\{\s*url_for\('static',\s*filename='([^']+)'\)\s*\}\}",
    r"/static/\1",
    TEMPLATE,
)

if DIST.exists():
    shutil.rmtree(DIST)
DIST.mkdir(parents=True)
(DIST / "index.html").write_text(HTML, encoding="utf-8")
shutil.copytree(ROOT / "static", DIST / "static")
print(f"Sitio estático generado en: {DIST}")
