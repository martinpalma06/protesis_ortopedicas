# Prótesis Ortopédicas a Domicilio

Sitio informativo de una página para Nelson Fernando Palomino Silva.

## Desarrollo local en Visual Studio Code

Requisitos: Python 3.9 o superior.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

Abrir http://127.0.0.1:5000

## Publicación como sitio estático en Render

La página no necesita procesos dinámicos en producción. Se conserva Flask para el desarrollo local y `export_static.py` genera la versión HTML/CSS/JS para Render Static Site.

Para probar la exportación local:

```powershell
python export_static.py
```

Se creará la carpeta `dist/`. Para verla localmente se puede usar la extensión Live Server de VS Code abriendo `dist/index.html`.

En Render, crear **New > Static Site**, conectar el repositorio y configurar:

- Build Command: `python export_static.py`
- Publish Directory: `dist`

También se incluye `render.yaml` con esa configuración.

## Estructura

```text
protesis_ortopedicas_web/
├── app.py
├── export_static.py
├── render.yaml
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── css/style.css
    ├── js/main.js
    └── img/
```

El sitio no incluye formularios, pagos, base de datos ni panel administrativo.
