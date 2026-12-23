// Type definitions for @openlibsdev/font-forge 1.1.0: the library (src/font-forge.js).
// Made from the library's own exports. Documentation: https://openlibs.dev/en/lib/font-forge/

/** Font families for web pages, canvas and other engines: Google Fonts, system fonts and your own files, with regular, bold and italic. Fonts are registered in the browser and handed to engines that need font bytes. */
declare const FontForge: {
  /** Family used when none is given: Zakon Text on Ukrainian, English, Polish and Indonesian pages, DejaVu Sans on all others. */
  readonly DEFAULT_FAMILY: string;
  /** Default values of a text block: text, family, bold, italic, underline, size, letter spacing, line height. */
  readonly TEXT_DEFAULTS: Record<string, any>;
  /** Adds an engine that receives every registered font (as image-forge does for ImageMagick). */
  readonly addBackend: (key?: any, fn?: any) => any;
  /** Registers a font from bytes. */
  readonly addFont: (name?: any, bytes?: any) => Promise<any>;
  /** Registers a font from a file chosen by the user. */
  readonly addFontFile: (file?: any) => Promise<any>;
  /** The default family for a language ("uk", "de"…; without one, the page's language): Zakon Text where it has every letter (Ukrainian, English, Polish, Indonesian), otherwise DejaVu Sans. */
  readonly defaultFamily: (lang?: any) => any;
  /** Defines a family from your own files. */
  readonly defineFamily: (name?: any, variants?: any, opts?: any) => any;
  /** Defines a family from Google Fonts with the given weights. */
  readonly defineGoogleFamily: (name?: any, weights?: any) => any;
  /** Defines a system font family. */
  readonly defineSystemFamily: (name?: any) => any;
  /** The SVG of a fabric.js canvas with its text as the real glyphs' outlines, set by HarfBuzz as on the canvas: fabricSVG(canvas, () => canvas.toSVG(), { skip, onError }) gives a Promise of the markup. */
  readonly fabricSVG: (canvas?: any, toSVG?: any, opts?: any) => Promise<any>;
  /** The file (bytes) of a face already loaded, for a family and a CSS weight and style; null when there is none. */
  readonly fontFile: (family?: any, opts?: any) => any;
  /** Whether a font is registered. */
  readonly isRegistered: (name?: any) => any;
  /** Names of the fonts added to the catalog with registerCatalogFont (loaded only when used). */
  readonly listCatalogFonts: () => any;
  /** Lists the defined families. */
  readonly listFamilies: () => any;
  /** Names of the fonts already registered in the browser. */
  readonly listRegisteredFonts: () => any;
  /** Loads the face of a family for a CSS weight and style and gives its file (bytes); null for a system font. */
  readonly loadFontFile: (family?: any, opts?: any) => Promise<any>;
  /** The face as outlines, set by HarfBuzz as browsers set text: hasChar(ch), path(text, x, y, size) as SVG path data, advance(text, size); null without a file. */
  readonly outlineFont: (family?: any, opts?: any) => Promise<any>;
  /** Adds a font to the catalog by name and file address without loading it; useCatalogFont loads it later. */
  readonly registerCatalogFont: (name?: any, url?: any) => any;
  /** Removes an engine. */
  readonly removeBackend: (key?: any) => any;
  /** Sets the addresses of font files. */
  readonly setUrls: (o?: any) => any;
  /** Data for a text and font block: the font list, loading a font style, adding a font file, the block's labels in a language and the default values. */
  readonly textFontData: Record<string, any>;
  /** Labels of the text and font block in the given language (English for a missing language). */
  readonly textFontTexts: (lang?: any) => any;
  /** A text in a family's real glyphs as SVG path data, set by HarfBuzz: { d, width, missing } (missing: the letters the face has no glyph for). */
  readonly textOutline: (text?: any, opts?: any) => Promise<any>;
  /** Loads and registers a catalog font on first use and returns its name. */
  readonly useCatalogFont: (name?: any) => Promise<any>;
  /** Loads a family style ({bold, italic}) and returns the font name to use. */
  readonly useFamily: (family?: any, opts?: any) => any;
};
export default FontForge;

export declare const APP: any;
export declare const DEFAULT_FAMILY: typeof FontForge["DEFAULT_FAMILY"];
export declare const TEXT_DEFAULTS: typeof FontForge["TEXT_DEFAULTS"];
export declare const addBackend: typeof FontForge["addBackend"];
export declare const addFont: typeof FontForge["addFont"];
export declare const addFontFile: typeof FontForge["addFontFile"];
export declare const defaultFamily: typeof FontForge["defaultFamily"];
export declare const defineFamily: typeof FontForge["defineFamily"];
export declare const defineGoogleFamily: typeof FontForge["defineGoogleFamily"];
export declare const defineSystemFamily: typeof FontForge["defineSystemFamily"];
export declare const fabricSVG: typeof FontForge["fabricSVG"];
export declare const fontFile: typeof FontForge["fontFile"];
export declare const isRegistered: typeof FontForge["isRegistered"];
export declare const listCatalogFonts: typeof FontForge["listCatalogFonts"];
export declare const listFamilies: typeof FontForge["listFamilies"];
export declare const listRegisteredFonts: typeof FontForge["listRegisteredFonts"];
export declare const loadFontFile: typeof FontForge["loadFontFile"];
export declare const outlineFont: typeof FontForge["outlineFont"];
export declare const registerCatalogFont: typeof FontForge["registerCatalogFont"];
export declare const removeBackend: typeof FontForge["removeBackend"];
export declare const setUrls: typeof FontForge["setUrls"];
export declare const textFontData: typeof FontForge["textFontData"];
export declare const textFontTexts: typeof FontForge["textFontTexts"];
export declare const textOutline: typeof FontForge["textOutline"];
export declare const useCatalogFont: typeof FontForge["useCatalogFont"];
export declare const useFamily: typeof FontForge["useFamily"];
