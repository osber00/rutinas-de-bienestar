# Rutinas de bienestar

Recurso educativo digital interactivo sobre cuidado ético, bienestar cotidiano, vínculos sensibles y autonomía acompañada en educación infantil. Los conceptos, casos y actividades se adaptaron del guion original, conservado localmente en `docs/`. Las respuestas se usan para dar retroalimentación en pantalla y se descartan al salir de la actividad.

[Abrir en GitHub Pages](https://osber00.github.io/rutinas-de-bienestar/) · [Abrir en Cloudflare Pages](https://rutinas-de-bienestar.pages.dev/)

## Vista local

Con Node.js 24:

```bash
npm ci
npm run dev
```

`npm run build` genera el sitio estático en `dist/`; `npm run preview` permite revisar esa compilación. La misma compilación funciona en la raíz de un dominio y en la subcarpeta de un repositorio. La navegación usa fragmentos de URL, por ejemplo `#cuidado/aplicar`.

## Publicación

- **GitHub Pages:** sube el proyecto a un repositorio y selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions**. El flujo de `.github/workflows/pages.yml` se ejecuta con cada push a `main` y también se puede ejecutar manualmente desde **Actions**.
- **Cloudflare Pages:** conecta el repositorio y usa el preset **React (Vite)**, comando `npm run build` y directorio de salida `dist`. Deja la raíz en la del repositorio y configura `NODE_VERSION` (por ejemplo, `24.11.1`) en **Settings → Variables and Secrets**. También puedes compilar localmente y subir `dist/` mediante **Direct Upload**.

## Contenido e imágenes

- `src/content.js`: desarrollo conceptual, casos, síntesis y bibliografía.
- `src/questions.js`: preguntas, opciones, respuestas y retroalimentación.
- `assets/`: logos y favicon originales de CECAR; tipografía Bricolage Grotesque con licencia SIL OFL en `public/`.

Las fotografías son ilustrativas y se sirven localmente. Créditos: [cottonbro studio (portada)](https://www.pexels.com/photo/6974489/), [Jonathan Borba (almuerzo)](https://www.pexels.com/photo/19773924/) y [Kampus Production (lavado de manos)](https://www.pexels.com/photo/7492914/), bajo la [licencia de Pexels](https://www.pexels.com/license/).

Para sustituir la escena ilustrativa de almuerzo por la del guion, utiliza una fotografía horizontal de al menos **1600 × 1067 px**: maestro sentado a la altura del niño, cubierto y pieza de fruta a la vista, mesa con individual lavable. Conserva el encuadre de manos y rostros y ajusta las coordenadas de `.pin-0`, `.pin-1` y `.pin-2` en `src/styles.css` si cambia la composición.
