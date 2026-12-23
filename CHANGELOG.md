# Changelog

## 1.1.0

- New: `textOutline()`, `outlineFont()`, `fontFile()`, `loadFontFile()` and `fabricSVG()`: text as the real outlines of its glyphs, set by HarfBuzz. The logo maker and the image editor save SVG text with them. They need the `harfbuzzjs` entry of the import map.
- The app in the package: its interface (`src/font-forge_ui.js`, `import { init } from "@openlibsdev/font-forge/ui"`), its HTML template (`src/font-forge_tpl.html`), styles and texts in 29 languages, a demo page (`demo/index.html`) and types (`ui.d.ts`). `init({ template })` takes a template of your own. The app is built on [`@openlibsdev/app-kit`](https://github.com/OpenLibsDev/app-kit).
- Release notes: https://openlibs.dev/en/blog/library-updates-1-1-0/#font-forge

## 1.0.1

- The default font family now follows the language: `DEFAULT_FAMILY` is Zakon Text on Ukrainian, English, Polish and Indonesian pages and DejaVu Sans on all others, because Zakon Text has no letters such as ё, ä, ç, č, ő or ș, and in a canvas, an image or a PDF a missing letter is lost. New `defaultFamily(lang)` gives the default for any language. Keep the `dejavu-fonts/` entry of the import map (see Install).

## 1.0.0

First release as a separate package (ES module) on npm and GitHub.

Documentation: https://openlibs.dev/en/lib/font-forge/
