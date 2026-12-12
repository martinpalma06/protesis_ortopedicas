
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parent
DIST = ROOT / "dist"
TEMPLATE = (ROOT / "templates" / "index.html").read_text(encoding="utf-8")

# Reemplazar las rutas estáticas de Flask.
HTML = re.sub(
    r"\{\{\s*url_for\('static',\s*filename='([^']+)'\)\s*\}\}",
    r"/static/\1",
    TEMPLATE,
)

# Crear nuevamente la carpeta dist.
if DIST.exists():
    shutil.rmtree(DIST)

DIST.mkdir(parents=True)

# Generar la página principal.
(DIST / "index.html").write_text(HTML, encoding="utf-8")

# Copiar archivos estáticos.
shutil.copytree(ROOT / "static", DIST / "static")

# Copiar archivos SEO.
for filename in ("sitemap.xml", "robots.txt"):
    source = ROOT / filename
    if source.exists():
        shutil.copy2(source, DIST / filename)
        print(f"Copiado: {filename}")
    else:
        print(f"ADVERTENCIA: No se encontró {filename}")

print(f"Sitio estático generado en: {DIST}")
