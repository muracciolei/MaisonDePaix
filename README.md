# MaisonLingo 🦉🇫🇷

Un clon de Duolingo **hecho a medida para aprender francés desde el español argentino**. Es una PWA 100% frontend: no hay backend, no hay build, no hay dependencias. Se instala en el celular o la compu y funciona sin conexión.

**Web:** https://muracciolei.github.io/MaisonDePaix/

## Qué incluye

- Curso de 6 unidades y 24 lecciones con progresión real: saludos, `être` y `avoir`, artículos, comida y café, familia y casa, ciudad y compras, clima, pasado, futuro y opiniones.
- 5 tipos de ejercicio: opción múltiple, escritura, armar frases con fichas, escuchar y elegir (voz francesa del navegador) y emparejar.
- Explicaciones y pistas en español argentino natural (`vos`, `che`, `¿viste?`, `subte`, `mate`).
- XP, vidas, racha diaria, meta diaria, nivel, estadísticas, gráfico semanal, insignias y repaso de errores.
- Animaciones, sonidos generados con WebAudio, confeti y modo oscuro.
- Progreso guardado en **IndexedDB** (con respaldo en `localStorage` si el navegador no lo permite).
- Service worker con caché offline, manifiesto PWA e íconos propios. Nada se sube a ningún servidor.

## Estructura

```
index.html              Entrada de la app
styles.css              Todos los estilos (responsive + dark mode)
sw.js                   Service worker (caché offline)
manifest.webmanifest    Configuración PWA
js/content.js           Curso: unidades, lecciones y ejercicios
js/db.js                IndexedDB, vidas, rachas y XP
js/media.js             Voz francesa y sonidos WebAudio
js/app.js               Router, pantallas y motor de ejercicios
icons/                  Íconos PWA (generados con tools/make-icons.py)
tools/make-icons.py     Generador opcional de íconos (requiere Pillow)
tools/validate-content.mjs  Validador del contenido didáctico
```

## Desarrollo local

Cualquier servidor estático sirve:

```bash
python3 -m http.server 8080
# abrir http://localhost:8080
```

Para validar el contenido:

```bash
node tools/validate-content.mjs
```

> Los módulos ES y el service worker necesitan `http://`, no abrir `index.html` con `file://`.

## Deploy en GitHub Pages

El sitio se publica con GitHub Pages desde la raíz (`/`). Para actualizar, pusheá el mismo commit a `main` y a `gh-pages`:

```bash
git add .
git commit -m "Actualizar MaisonLingo"
git push origin main gh-pages
```

GitHub Pages republica automáticamente en unos segundos. Si el sitio no responde, revisar en *Settings → Pages* que la fuente sea **Deploy from a branch → gh-pages → / (root)** (o `main`, si preferís cambiar la configuración).

## Privacidad

Todo el progreso queda en el dispositivo del usuario. No hay analytics, cuentas ni llamadas a servidores externos.
