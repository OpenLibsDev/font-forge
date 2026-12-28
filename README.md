# Font preview

[![npm](https://img.shields.io/npm/v/@openlibsdev/font-forge?label=npm&color=0d6efd)](https://www.npmjs.com/package/@openlibsdev/font-forge) [![CI](https://github.com/OpenLibsDev/font-forge/actions/workflows/ci.yml/badge.svg)](https://github.com/OpenLibsDev/font-forge/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-198754)](https://github.com/OpenLibsDev/font-forge/blob/main/LICENSE) [![Texts in 29 languages](https://img.shields.io/badge/texts-29_languages-6f42c1)](https://openlibs.dev/en/lib/font-forge/)

**Font families for web pages, canvas and other engines: Google Fonts, system fonts and your own files, with regular, bold and italic. Fonts are registered in the browser and handed to engines that need font bytes.**

[Live app](https://openlibs.dev/en/app/font-forge/) · [Documentation](https://openlibs.dev/en/lib/font-forge/) · [Demo page](demo/index.html) · [npm](https://www.npmjs.com/package/@openlibsdev/font-forge) · [All OpenLibs libraries](https://openlibs.dev/en/lib/)

<a href="https://openlibs.dev/en/app/font-forge/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/OpenLibsDev/font-forge/main/.github/screenshots/dark.png">
    <img src="https://raw.githubusercontent.com/OpenLibsDev/font-forge/main/.github/screenshots/light.png" alt="Font preview: the app" width="880">
  </picture>
</a>

`@openlibsdev/font-forge` is the code of the free [Font preview](https://openlibs.dev/en/app/font-forge/) app on OpenLibs, in two parts:

- **the library** — `import FontForge from "@openlibsdev/font-forge"`: an ES module with no interface and no texts, for your own UI;
- **the app** — `import { init } from "@openlibsdev/font-forge/ui"`: the same app as on openlibs.dev, with its HTML template, styles, texts in 29 languages and a light and a dark theme, built on [App-Kit](https://github.com/OpenLibsDev/app-kit).

It runs in the browser: files are processed on the device and are not uploaded anywhere. Free, no sign-up.

**Documentation in 29 languages:** [العربية](https://openlibs.dev/ar/lib/font-forge/) · [བོད་ཡིག](https://openlibs.dev/bo/lib/font-forge/) · [Català](https://openlibs.dev/ca/lib/font-forge/) · [Čeština](https://openlibs.dev/cs/lib/font-forge/) · [Deutsch](https://openlibs.dev/de/lib/font-forge/) · [English](https://openlibs.dev/en/lib/font-forge/) · [Español](https://openlibs.dev/es/lib/font-forge/) · [Euskara](https://openlibs.dev/eu/lib/font-forge/) · [فارسی](https://openlibs.dev/fa/lib/font-forge/) · [Français](https://openlibs.dev/fr/lib/font-forge/) · [עברית](https://openlibs.dev/he/lib/font-forge/) · [हिन्दी](https://openlibs.dev/hi/lib/font-forge/) · [Hrvatski](https://openlibs.dev/hr/lib/font-forge/) · [Magyar](https://openlibs.dev/hu/lib/font-forge/) · [Bahasa Indonesia](https://openlibs.dev/id/lib/font-forge/) · [Íslenska](https://openlibs.dev/is/lib/font-forge/) · [Italiano](https://openlibs.dev/it/lib/font-forge/) · [日本語](https://openlibs.dev/ja/lib/font-forge/) · [한국어](https://openlibs.dev/ko/lib/font-forge/) · [Polski](https://openlibs.dev/pl/lib/font-forge/) · [Português](https://openlibs.dev/pt/lib/font-forge/) · [Português (Brasil)](https://openlibs.dev/pt-BR/lib/font-forge/) · [Română](https://openlibs.dev/ro/lib/font-forge/) · [Русский](https://openlibs.dev/ru/lib/font-forge/) · [Shqip](https://openlibs.dev/sq/lib/font-forge/) · [Türkçe](https://openlibs.dev/tr/lib/font-forge/) · [Українська](https://openlibs.dev/uk/lib/font-forge/) · [简体中文](https://openlibs.dev/zh-Hans/lib/font-forge/) · [繁體中文](https://openlibs.dev/zh-Hant/lib/font-forge/)

## Install

```sh
npm install @openlibsdev/font-forge
```

The app also needs `@openlibsdev/app-kit` and `bootstrap`:

```sh
npm install @openlibsdev/app-kit bootstrap
```

Or install nothing: the import maps below load everything from jsDelivr.

## The library

```js
import FontForge from "@openlibsdev/font-forge";

FontForge.defineGoogleFamily("Roboto", [400, 700]);
const name = await FontForge.useFamily("Roboto", { bold: true });   // name to use in CSS or canvas
const ctx = document.createElement("canvas").getContext("2d");
ctx.font = `32px "${name}"`;
```

Without a build step:

```html
<script type="module">
  import FontForge from "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/+esm";
</script>
```

### Files loaded at run time

Some files are loaded only when they are needed (`dejavu-fonts/`, `google-fonts/`). The library finds them through the page's import map, so add these entries (or point them at your own copies):

```html
<script type="importmap">
{
  "imports": {
    "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
    "google-fonts/": "https://fonts.googleapis.com/"
  }
}
</script>
```

### API

- `FontForge.DEFAULT_FAMILY` — Family used when none is given: Zakon Text on Ukrainian, English, Polish and Indonesian pages, DejaVu Sans on all others.
- `FontForge.TEXT_DEFAULTS` — Default values of a text block: text, family, bold, italic, underline, size, letter spacing, line height.
- `FontForge.addBackend(key, fn)` — Adds an engine that receives every registered font (as image-forge does for ImageMagick).
- `FontForge.addFont(name, bytes)` — Registers a font from bytes.
- `FontForge.addFontFile(file)` — Registers a font from a file chosen by the user.
- `FontForge.defaultFamily(lang)` — The default family for a language ("uk", "de"…; without one, the page's language): Zakon Text where it has every letter (Ukrainian, English, Polish, Indonesian), otherwise DejaVu Sans.
- `FontForge.defineFamily(name, variants, opts)` — Defines a family from your own files.
- `FontForge.defineGoogleFamily(name, weights)` — Defines a family from Google Fonts with the given weights.
- `FontForge.defineSystemFamily(name)` — Defines a system font family.
- `FontForge.fabricSVG(canvas, toSVG, opts)` — The SVG of a fabric.js canvas with its text as the real glyphs' outlines, set by HarfBuzz as on the canvas: fabricSVG(canvas, () => canvas.toSVG(), { skip, onError }) gives a Promise of the markup.
- `FontForge.fontFile(family, opts)` — The file (bytes) of a face already loaded, for a family and a CSS weight and style; null when there is none.
- `FontForge.isRegistered(name)` — Whether a font is registered.
- `FontForge.listCatalogFonts()` — Names of the fonts added to the catalog with registerCatalogFont (loaded only when used).
- `FontForge.listFamilies()` — Lists the defined families.
- `FontForge.listRegisteredFonts()` — Names of the fonts already registered in the browser.
- `FontForge.loadFontFile(family, opts)` — Loads the face of a family for a CSS weight and style and gives its file (bytes); null for a system font.
- `FontForge.outlineFont(family, opts)` — The face as outlines, set by HarfBuzz as browsers set text: hasChar(ch), path(text, x, y, size) as SVG path data, advance(text, size); null without a file.
- `FontForge.registerCatalogFont(name, url)` — Adds a font to the catalog by name and file address without loading it; useCatalogFont loads it later.
- `FontForge.removeBackend(key)` — Removes an engine.
- `FontForge.setUrls(o)` — Sets the addresses of font files.
- `FontForge.textFontData` — Data for a text and font block: the font list, loading a font style, adding a font file, the block's labels in a language and the default values.
- `FontForge.textFontTexts(lang)` — Labels of the text and font block in the given language (English for a missing language).
- `FontForge.textOutline(text, opts)` — A text in a family's real glyphs as SVG path data, set by HarfBuzz: { d, width, missing } (missing: the letters the face has no glyph for).
- `FontForge.useCatalogFont(name)` — Loads and registers a catalog font on first use and returns its name.
- `FontForge.useFamily(family, opts)` — Loads a family style ({bold, italic}) and returns the font name to use.

The full reference, in 29 languages: https://openlibs.dev/en/lib/font-forge/ · TypeScript types: `index.d.ts`.

## React, Vue and Svelte

Ready components, one file each: they draw when they mount, follow new props and clean up when they unmount.

- React 18 and 19: [`examples/react/FontPreview.jsx`](https://github.com/OpenLibsDev/font-forge/blob/main/examples/react/FontPreview.jsx)
- Vue 3 (`<script setup>`): [`examples/vue/FontPreview.vue`](https://github.com/OpenLibsDev/font-forge/blob/main/examples/vue/FontPreview.vue)
- Svelte 5 (runes): [`examples/svelte/FontPreview.svelte`](https://github.com/OpenLibsDev/font-forge/blob/main/examples/svelte/FontPreview.svelte)

Install the library with npm, and give the page the import map of the files it loads at run time (above). With server rendering (Next.js, Nuxt, SvelteKit), show the component only in the browser. On the [documentation page](https://openlibs.dev/en/lib/font-forge/#usage) each one opens as a ready Vite project on StackBlitz.

## The app

The whole app in a page of yours: Bootstrap 5.3 for the look, an import map for the modules, an element where the app goes.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Font preview</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <script type="importmap">
  {
    "imports": {
      "@openlibsdev/font-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge.js",
      "@openlibsdev/font-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge_ui.js",
      "@openlibsdev/font-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/",
      "@openlibsdev/app-kit": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/app-kit/app-kit.js",
      "@openlibsdev/app-kit/shared/": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/shared/",
      "@openlibsdev/image-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge.js",
      "@openlibsdev/image-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge_ui.js",
      "@openlibsdev/image-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/",
      "@openlibsdev/text-to-speech": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech.js",
      "@openlibsdev/text-to-speech/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech_ui.js",
      "@openlibsdev/text-to-speech/": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/",
      "@imagemagick/magick-wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/index.js",
      "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
      "@popperjs/core": "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/+esm",
      "@simonwep/pickr": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/pickr.min.mjs",
      "@simonwep/pickr/dist/themes/classic.min.css": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/themes/classic.min.css",
      "bootstrap": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.esm.min.js",
      "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
      "google-fonts/": "https://fonts.googleapis.com/",
      "harfbuzzjs": "https://cdn.jsdelivr.net/npm/harfbuzzjs@1.6.4/dist/index.mjs",
      "imagetracerjs": "https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/+esm",
      "jspdf": "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/+esm"
    }
  }
  </script>
</head>
<body>
  <main class="container py-3">
    <div data-ol-mount></div>
  </main>
  <script type="module">
    import { init } from "@openlibsdev/font-forge/ui";
    const app = await init({ lang: "en" });
  </script>
</body>
</html>
```

`init(options)` builds the app and resolves with it (`App` in `ui.d.ts`):

- `lang` — the language of its texts, one of the 29 below; `"en"` by default;
- `mount` — where it goes: an element or a CSS selector; by default the element with `data-ol-mount`, else the end of `<body>`;
- `template` — the address of your own template (see below).

The running app: `app.setLang("de")`, `app.log("ok", "Done")`, `app.project()` (the project as an object), `app.exportProject()`, `app.openProject(data)`, `app.t(key)` …

### Language and theme

The texts come in 29 languages: `ar`, `bo`, `ca`, `cs`, `de`, `en`, `es`, `eu`, `fa`, `fr`, `he`, `hi`, `hr`, `hu`, `id`, `is`, `it`, `ja`, `ko`, `pl`, `pt`, `pt-BR`, `ro`, `ru`, `sq`, `tr`, `uk`, `zh-Hans`, `zh-Hant`. Switch without a reload with `app.setLang(code)` or with the event the OpenLibs apps listen to:

```js
document.dispatchEvent(new CustomEvent("app:lang", { detail: { code: "de" } }));
```

The app sets `<html lang dir>`: Arabic, Hebrew and Persian go right to left.

The light or dark look is Bootstrap's `data-bs-theme` on `<html>`. After you switch it, tell the app, so that what it draws itself (canvases, previews) follows:

```js
document.documentElement.setAttribute("data-bs-theme", "dark");
document.dispatchEvent(new CustomEvent("app:theme", { detail: { mode: "dark", dark: true } }));
```

### The template

The app's markup is `src/font-forge_tpl.html`: blocks (`<template data-block="name">`) that go into App-Kit's frame — the title bar, the toolbar, the "Settings" and "Result" cards, the windows. Its texts are keys (`data-i18n="key"`), filled from `src/locales/<lang>.json`.

- **One block of your own**: put `<template data-block="name">…</template>` into your page; the app takes it instead of its own.
- **A template of your own**: copy `src/font-forge_tpl.html`, change it, and pass its address: `init({ template: "/my/font-forge_tpl.html" })`.
- **Only some blocks**: a template that builds on this one gives only the blocks it changes: `<template data-extends="@openlibsdev/font-forge/src/font-forge_tpl.html"></template>` and then its blocks (the address is found through the import map).

Keep the `id` and `data-*` attributes the code uses; the classes and the layout are yours. The common styles are `src/shared/layout.css` of App-Kit (linked by the app when the page does not), its own are in `src/font-forge.css`.

### Working offline

The toolbar gets an **Offline** button: it keeps the app and everything it needs on the device, so the app opens and works without the network. It needs one file on your site, App-Kit's service worker: copy `src/app-kit/offline-worker.js` of `@openlibsdev/app-kit` next to your page as `sw.js` and register it there:

```html
<script>
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
</script>
```

Without it there is no button, so a page never shows one that cannot work. The worker serves only the files the button kept (your site's files from the network first, so an update is never mixed with old code; the kept copy only without the network); every other request of your site goes to the network as before. The button's texts come in the 29 languages.

### Demo

`demo/index.html` is a page with the app, a light / dark switch and a language menu. Serve the package folder and open it:

```sh
npx serve .
# then http://localhost:3000/demo/
```

It loads the package's own files from `../src/` and the rest from jsDelivr. Its `sw.js` is App-Kit's worker: the Offline button works there too.

## Dependencies

| Package | Version | License |
|---|---|---|
| [@imagemagick/magick-wasm](https://github.com/dlemstra/magick-wasm) | 0.0.35 | Apache-2.0 |
| [@popperjs/core](https://github.com/floating-ui/floating-ui) | 2.11.8 | MIT |
| [@simonwep/pickr](https://github.com/simonwep/pickr#readme) | 1.10.2 | MIT |
| [bootstrap](https://getbootstrap.com/) | 5.3.9 | MIT |
| [bootstrap-icons](https://icons.getbootstrap.com/) | 1.11.3 | MIT |
| [dejavu-fonts-ttf](https://dejavu-fonts.github.io/) | 2.37.3 | Bitstream-Vera |
| [Google Fonts](https://fonts.google.com/) |  | OFL-1.1 (each font its own) |
| [harfbuzzjs](https://harfbuzz.github.io/harfbuzzjs) | 1.6.4 | MIT |
| [imagetracerjs](https://github.com/jankovicsandras/imagetracerjs#readme) | 1.2.6 | Unlicense |
| [jspdf](https://github.com/parallax/jsPDF) | 4.2.1 | MIT |

Each is loaded from its own address (jsDelivr, esm.sh, unpkg or the import map you give); this package holds none of their files.

## Contributing

Bug reports, ideas and better translations are welcome: see [CONTRIBUTING.md](https://github.com/OpenLibsDev/font-forge/blob/main/CONTRIBUTING.md). A security problem: please report it privately, as [SECURITY.md](https://github.com/OpenLibsDev/font-forge/blob/main/SECURITY.md) says.

## License

MIT © 2026 OpenLibs team · [openlibs.dev](https://openlibs.dev)
