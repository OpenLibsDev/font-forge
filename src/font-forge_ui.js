/*!
 * font-forge_ui — ready-made UI piece for picking a font AND styling it
 * for real: family, bold, italic, size, color — instead of every consumer
 * wiring a <select> + style controls by hand (as chart-maker's demo did
 * before this module existed). Re-exports font-forge in full — a consumer
 * only needs to import this one module to get both the data layer and
 * the UI.
 *
 * "Bold"/"italic" here select the real bold/italic FILE font-forge
 * resolves (magick-wasm has no fontWeight/fontStyle knob of its own) —
 * see font-forge.js's useFamily() for the fallback rules when a family
 * has no genuine bold or italic cut.
 *
 * Every element here carries Bootstrap classes only — no inline styles,
 * no browser/OS-specific styling. Color scheme follows the page's own
 * data-bs-theme (light/dark/auto) automatically through Bootstrap's own
 * CSS variables.
 *
 * Two things live here:
 *   mount(container, onChange)  the site's text + font block for any page
 *                               (src/shared/text-font.js, font-forge's data)
 *   init({ lang })              the font-forge PAGE: binds the markup of font-forge.html (text, family, upload,
 *                               size, bold/italic/underline, letter spacing, line height, preview) -> Promise<App-Kit
 *                               app>; texts, intro, help, journal, undo/redo, project, autosave (with the uploaded
 *                               fonts) and shortcuts come from App-Kit
 *
 * License: MIT.
 */
import { createApp } from "@openlibsdev/app-kit";
import FontForge, { APP } from "./font-forge.js";
import { mountTextFont } from "@openlibsdev/app-kit/shared/text-font.js";

/* The text + font block for any page, same as everywhere on the site
   (src/shared/text-font.js), fed with font-forge's own textFontData.
   onChange(state) fires on every change; state is { text, family, font,
   bold, italic, underline, size, letterSpacing, lineHeight } — `font` is the
   real registered name for family + bold/italic, or null while it loads.
   Returns a Promise resolving to { root, getState(), setState(partial),
   ready(), refresh() }; ready() resolves once the font is really loaded. */
async function mount(container, onChange) {
    const block = await mountTextFont(container, {
        data: FontForge.textFontData,
        onInput: function (st) { if (typeof onChange === "function") onChange(st); }
    });
    return { root: block.root, getState: block.getState, setState: block.setState, ready: block.ready, refresh: block.refresh };
}

/* ===================== The font-forge page: init() ===================== */
const $ = (id) => document.getElementById(id);
const DEFAULTS = { text: "", family: FontForge.DEFAULT_FAMILY, bold: false, italic: false, underline: false, size: 48, letterSpacing: 0, lineHeight: 1.2 };

let state = Object.assign({}, DEFAULTS);
let customFiles = {};          // uploaded font name -> File (kept for autosave)
let app = null;                 // App-Kit: texts, intro, help, journal, undo/redo, project, autosave, shortcuts

function injectOwnCss() {
    if (document.querySelector('link[href$="font-forge.css"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("./font-forge.css", import.meta.url).href;
    document.head.appendChild(link);
}

function t(key, params) { return app ? app.t(key, params) : key; }
function log(type, msg) { if (app) app.log(type, msg); }

function normalize(o) {
    o = Object.assign({}, DEFAULTS, o || {});
    const num = (v, d, lo, hi) => { v = parseFloat(v); return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
    return {
        text: typeof o.text === "string" ? o.text : "",
        family: typeof o.family === "string" && o.family ? o.family : DEFAULTS.family,
        bold: !!o.bold, italic: !!o.italic, underline: !!o.underline,
        size: num(o.size, DEFAULTS.size, 1, 500),
        letterSpacing: num(o.letterSpacing, 0, -10, 50),
        lineHeight: num(o.lineHeight, DEFAULTS.lineHeight, 0.8, 3)
    };
}
/* The text + font controls are the site's shared block (src/shared/text-font.js),
   fed with this module's own textFontData; this page only shows the preview. */
let block = null;
function familyInfo(name) { return FontForge.listFamilies().find(function (f) { return f.name === name; }); }
function syncControls() {
    if (block) { block.setState(state); block.ready().then(renderPreview); }
    renderPreview();
}
function renderPreview() {
    const p = $("ffPreview");
    const font = block ? block.getState().font : null;
    p.textContent = state.text || t("sampleText");
    p.classList.toggle("ff-underline", state.underline);
    p.classList.toggle("text-secondary", !state.text);
    if (font) p.style.setProperty("--ff-family", '"' + font + '"');
    p.style.setProperty("--ff-size", state.size + "px");
    p.style.setProperty("--ff-ls", state.letterSpacing + "px");
    p.style.setProperty("--ff-lh", String(state.lineHeight));
}

/* ----- state (App-Kit keeps the undo history and the project file) ----- */
function snapshot() { return Object.assign({}, state); }
function pushHistory() { if (app) app.commit(); }
function applyState(next) { state = normalize(next); syncControls(); }

/* ----- work (autosave) and project files ----- */
function getWork() {
    const fonts = {};
    Object.keys(customFiles).forEach(function (n) { fonts[n] = customFiles[n]; });
    return { state: snapshot(), fonts: fonts };
}
async function restoreWork(saved) {
    if (!saved || !saved.state) return;
    const fonts = saved.fonts || {};
    for (const n of Object.keys(fonts)) {
        if (familyInfo(n)) continue;
        try { const name = await FontForge.addFontFile(new File([fonts[n]], n + ".ttf")); customFiles[name] = fonts[n]; }
        catch (e) { log("error", t("fontError", { name: n })); }
    }
    if (block) block.refresh();
    applyState(saved.state);
}
/* ----- texts the page sets itself ----- */
function ownTexts() { renderPreview(); }

/* ----- wiring ----- */
async function mountBlock() {
    block = await mountTextFont($("ffTextFont"), {
        data: FontForge.textFontData,
        value: state,
        onInput: function (st) {
            ["text", "family", "bold", "italic", "underline", "size", "letterSpacing", "lineHeight"].forEach(function (k) { state[k] = st[k]; });
            renderPreview();
        },
        onChange: function (st, key) {
            if (key === "family") log("action", t("logFont", { name: st.family }));
            pushHistory();
        },
        onUpload: function (file, name) { customFiles[name] = file; log("action", t("logUploaded", { name: name })); }
    });
}
let started = null;
function init(options) {
    if (started) return started;
    const o = options || {};
    started = (async function () {
        injectOwnCss();
        state = normalize(Object.assign({}, DEFAULTS, { text: "" }));
        app = await createApp({
            slug: "font-forge", name: APP.name, version: APP.version, base: new URL("./", import.meta.url), lang: o.lang || "en",
            template: o.template || new URL("./font-forge_tpl.html", import.meta.url), mount: o.mount,
            state: { get: snapshot, set: applyState },
            project: { name: "font-forge-project.json" },
            work: { get: getWork, restore: restoreWork },     // the autosave keeps the uploaded fonts too
            onText: ownTexts
        });
        await mountBlock();
        await block.ready(); renderPreview();
        app.reset();
        return app;
    })();
    return started;
}

const FontForgeUI = Object.assign({ mount: mount, init: init }, FontForge);

export default FontForgeUI;
export { mount, init };
export * from "./font-forge.js";
