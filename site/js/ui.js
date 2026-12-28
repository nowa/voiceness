// Shared semantic primitives. Every platform stylesheet restyles these same classes.
import { ic } from "./icons.js";
import { t } from "./i18n.js";

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Fixture markup: [-dropped-] and [+fixed+] become <del> and <ins>.
export const marked = (s) =>
  esc(s)
    .replace(/\[-(.+?)-\]/g, "<del>$1</del>")
    .replace(/\[\+(.+?)\+\]/g, "<ins>$1</ins>")
    .replace(/\n/g, "<br>");
export const plain = (s) => String(s).replace(/\[-(.+?)-\]/g, "").replace(/\[\+(.+?)\+\]/g, "$1");
export const spoken = (s) => String(s).replace(/\[-(.+?)-\]/g, "$1").replace(/\[\+(.+?)\+\]/g, "");

const act = (a) => (a ? ` data-act="${esc(a)}"` : "");

export function btn(label, { a = "", v = "", icon = "", sm = false, cls = "" } = {}) {
  return `<button type="button" class="btn ${v} ${sm ? "sm" : ""} ${cls}"${act(a)}>${icon ? ic(icon) : ""}<span>${esc(label)}</span></button>`;
}

export function ib(icon, label, { a = "", cls = "", on = null } = {}) {
  const pressed = on === null ? "" : ` aria-pressed="${on}"`;
  return `<button type="button" class="ib ${cls}" aria-label="${esc(label)}" title="${esc(label)}"${pressed}${act(a)}>${ic(icon)}</button>`;
}

export function sw(on, label, a) {
  return `<button type="button" class="sw" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}"${act(a)}><i>${ic("check")}</i></button>`;
}

export function seg(items, cur, a, label = "") {
  return `<div class="seg" role="radiogroup" aria-label="${esc(label)}">${items
    .map(([v, l]) => `<button type="button" role="radio" aria-checked="${v === cur}"${act(`${a}:${v}`)}>${esc(l)}</button>`)
    .join("")}</div>`;
}

export function select(id, items, cur, a, label = "") {
  return `<span class="sel"><select id="${id}" aria-label="${esc(label)}" data-change="${esc(a)}">${items
    .map(([v, l]) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(l)}</option>`)
    .join("")}</select>${ic("updown")}</span>`;
}

export function field(id, { label = "", ph = "", v = "", a = "", type = "text", icon = "" } = {}) {
  return `<label class="field"><span class="field-l">${esc(label)}</span><span class="input">${icon ? ic(icon) : ""}<input id="${id}" type="${type}" autocomplete="off" placeholder="${esc(ph)}" value="${esc(v)}"${a ? ` data-input="${a}"` : ""}></span></label>`;
}

export const search = (id, ph, v, a) =>
  `<label class="input search">${ic("search")}<input id="${id}" type="search" autocomplete="off" aria-label="${esc(ph)}" placeholder="${esc(ph)}" value="${esc(v)}" data-input="${a}"></label>`;

// The Globe key is drawn, not shown as a colour emoji.
export const globes = (s) => s.replace(/🌐/g, `<span class="gkey">${ic("globe")}</span>`);
// Apple prints a globe next to "fn" on its keyboards.
const cap = (k) => (k === "fn" ? `<kbd class="fn">${ic("globe")}fn</kbd>` : `<kbd>${esc(k)}</kbd>`);
export const keys = (combo) => `<span class="keys">${combo.map(cap).join("")}</span>`;

export function pill(kind, label, icon = "") {
  return `<span class="pill ${kind}">${icon ? ic(icon) : ""}${esc(label)}</span>`;
}

// One list row: optional leading icon, title, description, trailing control. The icon has the brand color unless it stands for a state.
/** `below` is for what is too wide for the end of the row. */
export function row({ icon = "", tone = "brand", lead = "", title, desc = "", right = "", below = "", a = "", cls = "" }) {
  const head = lead || (icon ? `<span class="row-i tile t-${tone}">${ic(icon)}</span>` : "");
  const body = `${head}<span class="row-t"><b>${title}</b>${desc ? `<small>${desc}</small>` : ""}</span>${right ? `<span class="row-r">${right}</span>` : ""}${below}`;
  return a ? `<button type="button" class="row tap ${cls}"${act(a)}>${body}</button>` : `<div class="row ${below ? "tall" : ""} ${cls}">${body}</div>`;
}

export function group(title, rows, foot = "") {
  return `<section class="group">${title ? `<h3>${title}</h3>` : ""}<div class="rows">${rows.join("")}</div>${foot ? `<p class="foot">${foot}</p>` : ""}</section>`;
}

export const empty = (icon, title, desc, action = "") =>
  `<div class="empty">${ic(icon)}<b>${title}</b><p>${desc}</p>${action}</div>`;

// Twelve voiceprint bars. Heights come from --l so the level can move without a re-render.
const SHAPE = [0.05, 0.34, 0.94, 0.38, 0.1, 0.32, 0.46, 0.98, 0.36, 0.08, 0.72, 0.12];
export const voiceprint = (cls = "") =>
  `<span class="vp ${cls}" aria-hidden="true">${SHAPE.map((l, i) => `<i style="--b:${l};--n:${i}"></i>`).join("")}</span>`;

export const route = (local) =>
  local ? pill("shield", t("route.local"), "shield") : pill("cloud", t("route.cloud"), "cloud");

/** Choices that have to be seen: a card with a picture for each, and its name below. */
export function cards({ action, chosen, label, all, cls = "" }) {
  const one = ({ name, title, html }) => `<button type="button" role="radio" aria-checked="${chosen === name}"${act(`${action}:${name}`)}><span class="preview" aria-hidden="true">${html}</span><span>${title}</span></button>`;
  return `<div class="styles ${cls}" role="radiogroup" aria-label="${esc(label)}">${all.map(one).join("")}</div>`;
}
