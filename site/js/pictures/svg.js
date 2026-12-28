// What both ways to draw have in common.
export const round = (v) => Math.round(v * 100) / 100;

export const svg = (w, h, inner, cls = "", more = "") =>
  `<svg class="pic ${cls}" viewBox="0 0 ${round(w)} ${round(h)}" aria-hidden="true"${more}>${inner}</svg>`;

export const text = (x, y, words, { anchor = "start", cls = "" } = {}) =>
  `<text x="${round(x)}" y="${round(y)}" text-anchor="${anchor}"${cls ? ` class="${cls}"` : ""}>${words}</text>`;

/** What is written on both sides of a picture that shows days one above the other. */
export const LABELS = { left: 46, right: 52 };
export const sumOf = ({ total }, count) => (total.words ? count(total.words) : "–");
