// The first style: mountains above still water, and the strokes of instruments.
import { heightsOf, heightsOfRows, ridgeLine, ridgeRing, skyAbove, summitOf } from "./generated/ridge.js";
import { faceOf, LONGEST_STROKE, shareOf } from "./generated/strokes.js";
import { LABELS, round, sumOf, svg, text } from "./svg.js";

let made = 0; // names of gradients are shared by the whole page

/** A mountain whose foot is at 0. `nearness` from 0 to 1: what is far away is pale. */
function mountain(heights, width, height, nearness, hides) {
  const id = `rg${++made}`;
  const d = ridgeLine(heights, width, height);
  const stop = ([at, o]) => `<stop offset="${at}" stop-color="var(--brand)" stop-opacity="${round(o)}"/>`;
  const fade = (name, from, stops) => `<linearGradient id="${id}${name}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${from}" y2="0">${stops.map(stop).join("")}</linearGradient>`;
  const body = fade("a", -height, [[0, 0.18 + 0.42 * nearness], [1, 0.02]]);
  const edge = fade("b", -height * 0.3, [[0, 0.3 + 0.7 * nearness], [1, 0.12 + 0.1 * nearness]]);
  return `<defs>${body}${edge}</defs>${hides ? `<path d="${d}Z" fill="var(--ground, var(--bg))"/>` : ""}<path d="${d}Z" fill="url(#${id}a)"/><path d="${d}" fill="none" stroke="url(#${id}b)" vector-effect="non-scaling-stroke"/>`;
}

const ROW = { w: 104, h: 26 };
const VOICES = { row: ROW, smallRow: ROW, page: { w: 560, h: 64 }, hero: { w: 300, h: 76 }, large: { w: 560, h: 180 } };
/** The water, of the height of a picture. Below it is the reflection. */
const WATER = 0.76;
const STRETCHED = ' preserveAspectRatio="none"';

/** What one recording looked like, with its reflection. */
export function voice(bytes, size, cls) {
  const { w, h } = VOICES[size];
  const top = h * WATER;
  const heights = heightsOf(bytes);
  return svg(w, h, `<g transform="translate(0 ${round(top)})">${mountain(heights, w, top - 1, 1)}<path d="${ridgeLine(heights, w, top - h)}Z" fill="var(--brand)" opacity=".13"/></g>`, `ridge ${cls}`, STRETCHED);
}

/** The voice while someone speaks: ridges that rise and fall one after the other. */
export function live(voices, size, cls) {
  const { w, h } = VOICES[size];
  const top = h * WATER;
  const layers = voices.map((bytes, i) => `<g class="live-${i}">${mountain(heightsOf(bytes), w, (top - 1) * (1 - 0.18 * (voices.length - 1 - i)), (i + 1) / voices.length, true)}</g>`);
  return svg(w, h, `<g transform="translate(0 ${round(top)})">${layers.join("")}</g>`, `ridge live ${cls}`, STRETCHED);
}

/** Mountains one behind the other, `step` apart and up to `peak` high. The first one stands at `top`. */
const range = (rows, w, { step, peak, top = peak, left = 0 }) =>
  rows.map((row, i) => `<g transform="translate(${left} ${round(top + i * step)})">${mountain(row, w, peak - 1, (i + 1) / rows.length, true)}</g>`).join("");

/** The last days in small. */
export function smallDays(stretches, { w, isLarge }) {
  const depth = isLarge ? { step: 9, peak: 52 } : { step: 5, peak: 26 };
  const rows = heightsOfRows(stretches.map((s) => s.words));
  return svg(w, depth.peak + depth.step * (rows.length - 1) + 1, range(rows, w, depth), "ridge");
}

/** A number is text. The style sheet knows how large it is in its place. */
export const figure = (number) => `<b class="figure">${number}</b>`;

/** Of the radius: how far from the middle the line of the clock is where nothing was said. */
const SHORE = 0.5;

/** A face of strokes, and the hours as one fine line. */
export function clock(hours, size) {
  const outer = size / 2 - 1;
  const shore = outer * SHORE;
  const shoulder = outer - LONGEST_STROKE;
  const id = `rg${++made}`;
  const face = faceOf(outer).map(({ from, to, isHour }) => `<path d="M${round(from.x)} ${round(from.y)}L${round(to.x)} ${round(to.y)}" class="tick" opacity="${isHour ? 1 : 0.5}"/>`).join("");
  const ring = ridgeRing(heightsOfRows([hours])[0], shore, shoulder - 4 - shore);
  const lake = `M0 ${-shore}a${shore} ${shore} 0 1 0 .01 0Z`;
  const shade = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${round(shoulder)}"><stop offset="${round(shore / shoulder)}" stop-color="var(--brand)" stop-opacity=".03"/><stop offset="1" stop-color="var(--brand)" stop-opacity=".6"/></radialGradient>`;
  const drawn = `${face}<path d="${ring}${lake}" fill="url(#${id})" fill-rule="evenodd"/><path d="${lake}" stroke="var(--brand)" stroke-opacity=".2"/><path d="${ring}" stroke="var(--brand)"/>`;
  return svg(size, size, `<defs>${shade}</defs><g transform="translate(${size / 2} ${size / 2})" fill="none">${drawn}</g>`, "ridge");
}

const RULER = 12;

/** A ruler with a hundred strokes. */
export function share(part, w) {
  const strokes = shareOf(part).map(({ isLit, isTenth }, i) => {
    const h = isLit ? RULER : RULER * (isTenth ? 0.6 : 0.35);
    return `<rect x="${round((i / 99) * (w - 1.5))}" y="${round(RULER - h)}" width="${isLit ? 1.5 : 1}" height="${round(h)}"${isLit ? "" : ' class="rest"'}/>`;
  });
  return svg(w, RULER, `<g fill="var(--brand)">${strokes.join("")}</g>`, "ridge share");
}

const DEPTH = { week: { step: 42, peak: 112, nth: 1 }, month: { step: 11.5, peak: 74, nth: 7 }, year: { step: 26, peak: 100, nth: 1 } };
/** Of what is above the highest summit, so much stays for its label. */
const LABEL = 24;

/** Days or months as a landscape with their names, their sums, the hours below, and a label on the highest summit. */
export function days(stretches, { w, range: name, isNarrow, count, summitLabel }) {
  const { nth, ...depth } = DEPTH[name];
  // Narrow pictures are as deep as wide ones, but not as steep.
  const [step, peak] = [depth.step, depth.peak].map((length) => length * (isNarrow ? 0.82 : 1));
  const wide = w - LABELS.left - LABELS.right;
  const rows = heightsOfRows(stretches.map((s) => s.words));
  const top = peak - Math.max(0, skyAbove(rows, step, peak) - LABEL);
  const y = (i) => top + i * step;
  const x = (hour) => LABELS.left + (wide * hour) / 24;
  const best = Math.max(...stretches.map((s) => s.total.words));
  // Every text is a dot on the water, in the hour in which it was said.
  const dots = (s, i) => s.texts.flatMap((n, hour) => Array.from({ length: n }, (_, k) => `<circle cx="${round(x(hour + (k + 0.5) / n))}" cy="${round(y(i))}" r="${round(Math.min(1.6, wide / 24 / n / 2.6))}" opacity="${round(0.35 + (0.65 * (i + 1)) / rows.length)}"/>`)).join("");
  const marks = name === "week" ? `<g fill="var(--brand)">${stretches.map(dots).join("")}</g>` : "";
  const names = stretches.map((s, i) => ((stretches.length - 1 - i) % nth ? "" : text(0, y(i) + 4, s.title) + text(w, y(i) + 4, sumOf(s, count), { anchor: "end", cls: s.total.words === best ? "best" : "" })));
  const foot = y(rows.length - 1) + 10;
  const ruler = Array.from({ length: 25 }, (_, hour) => `<path d="M${round(x(hour))} ${round(foot)}v${hour % 6 ? 4 : 8}" class="tick"/>${hour % 6 ? "" : text(x(hour), foot + 23, hour, { anchor: "middle" })}`);
  const mountains = range(rows, wide, { step, peak, top, left: LABELS.left });
  return { how: [`stat.how.lines.${name}`], html: svg(w, foot + 28, `${mountains}${marks}${names.join("")}${ruler.join("")}${flag()}`, "ridge scape") };

  function flag() {
    const summit = summitOf(rows);
    if (!summit) return "";
    const [cx, cy] = [x(summit.index + 0.5), y(summit.row) - summit.height * (peak - 1)];
    return `<circle class="summit" cx="${round(cx)}" cy="${round(cy)}" r="4"/>${text(cx, cy - 11, summitLabel(summit.index, stretches[summit.row].words[summit.index]), { anchor: "middle", cls: "flag" })}`;
  }
}
