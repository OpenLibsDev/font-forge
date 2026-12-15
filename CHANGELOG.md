# Changelog

## 1.0.1

- The default font family now follows the language: `DEFAULT_FAMILY` is Zakon Text on Ukrainian, English, Polish and Indonesian pages and DejaVu Sans on all others, because Zakon Text has no letters such as ё, ä, ç, č, ő or ș, and in a canvas, an image or a PDF a missing letter is lost. New `defaultFamily(lang)` gives the default for any language. Keep the `dejavu-fonts/` entry of the import map (see Install).

## 1.0.0

First release as a separate package (ES module) on npm and GitHub.

Documentation: https://openlibs.dev/en/lib/font-forge/
