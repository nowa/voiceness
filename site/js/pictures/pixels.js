// The second style: the same mountains in small square lights, as an old screen would show them.
import { NOW_HOUR } from "../samples.js";
import { greatestOf, LIGHT, shareOf } from "./generated/cells.js";
import { dialOf } from "./generated/dial.js";
import { DIGIT_ROWS, digitCells } from "./generated/digits.js";
import { rangesOf, sideBySide, smallRange, voiceRange } from "./generated/mountains.js";
import { LABELS, round, sumOf, svg, text } from "./svg.js";

const OPACITY = [0.06, 0.34, 0.62, 1];
/** Of the way from one cell to the next, how much a cell fills. */
const FILL = 0.8;
/** How long a row of cells is, without the gap after the last one. */
const lengthOf = (cells) => cells - (1 - FILL);

/** Cells of the same light are one path. */
function drawn(cells, pitch, color = "var(--brand)") {
  const side = round(pitch * FILL);
  const paths = OPACITY.map(() => "");
  for (const { column, row, light } of cells) paths[light] += `M${round(column * pitch)} ${round(row * pitch)}h${side}v${side}h${-side}z`;
  return paths.map((d, light) => (d ? `<path d="${d}" fill="${light === LIGHT.off ? "var(--fg)" : color}" opacity="${OPACITY[light]}"/>` : "")).join("");
}

/** A drawing that is so wide, for a place in a larger picture. */
function placed({ cells, columns, rows }, w) {
  const pitch = w / lengthOf(columns);
  return { inner: drawn(cells, pitch), pitch, h: lengthOf(rows) * pitch };
}

/** A picture as wide as its place. Its cells stay square. */
function panel(drawing, w, cls = "") {
  const { inner, h } = placed(drawing, w);
  return svg(w, h, inner, `px ${cls}`);
}

const PITCH = 8 / 3;
const VOICES = { row: { w: 104, rows: 9, pitch: PITCH }, smallRow: { w: 62, rows: 9, pitch: PITCH }, page: { w: 560, rows: 15, pitch: 4 }, hero: { w: 300, rows: 18, pitch: 4 }, large: { w: 330, rows: 30, pitch: 4 } };
const columnsOf = ({ w, pitch }) => Math.floor(w / pitch + (1 - FILL));

/** What one recording looked like. */
export function voice(bytes, size, cls) {
  const columns = columnsOf(VOICES[size]);
  return panel(voiceRange(bytes, columns, VOICES[size].rows), lengthOf(columns) * VOICES[size].pitch, cls);
}

/** The voice while someone speaks: some moments of it, one after the other. */
export function live(voices, size, cls) {
  const { rows, pitch } = VOICES[size];
  const columns = columnsOf(VOICES[size]);
  const moments = voices.map((bytes, i) => `<g class="live-${i}">${drawn(voiceRange(bytes, columns, rows).cells, pitch)}</g>`);
  return svg(lengthOf(columns) * pitch, lengthOf(rows) * pitch, moments.join(""), `px live ${cls}`);
}

/** The words of each hour of the last days. The rest of today has none yet. */
const hoursSoFar = (stretches) => stretches.map((s, day) => s.words.map((n, hour) => (day === stretches.length - 1 && hour > NOW_HOUR ? null : n)));

/** The last days in small. */
export const smallDays = (stretches, { w }) => panel(smallRange(hoursSoFar(stretches)), w);

/** A number in the color of the text. Only the largest one shows the dark cells around it. */
export function figure(number, size) {
  const { cells, columns } = digitCells(number);
  const pitch = { display: 6, smallDisplay: 5 }[size] ?? 3;
  const [w, h] = [columns, DIGIT_ROWS].map((length) => round(lengthOf(length) * pitch));
  const shown = pitch > 3 ? cells : cells.filter(({ light }) => light !== LIGHT.off);
  return `<svg class="figure" role="img" aria-label="${number}" viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${drawn(shown, pitch, "var(--fg)")}</svg>`;
}

/** The hours of the day around a clock, midnight at the top. */
export const clock = (hours, size) => panel(dialOf(hours), size);

/** So many of a hundred cells. */
export const share = (part, w) => panel(shareOf(part), w, "share");

/** Seven days with their hours, or many days or months side by side. */
export const days = (stretches, options) => (options.range === "week" ? week : side)(stretches, options);

const howToRead = (when, most, count) => ["stat.how.pixels", { when, words: count(most) }];

function week(stretches, { w, isNarrow, count }) {
  const rows = hoursSoFar(stretches);
  const most = greatestOf(rows);
  const drawing = rangesOf(rows, { isNarrow });
  const wide = w - LABELS.left - LABELS.right;
  const { inner, pitch, h } = placed(drawing, wide);
  const best = Math.max(...stretches.map((s) => s.total.words));
  const names = stretches.map((s, day) => {
    const y = drawing.feet[day] * pitch - 1;
    return text(0, y, s.title) + text(w, y, sumOf(s, count), { anchor: "end", cls: s.total.words === best ? "best" : "" });
  });
  const ruler = [0, 6, 12, 18].map((hour) => text(LABELS.left + ((hour + 0.5) / 24) * wide, h + 20, hour, { anchor: "middle" }));
  const day = rows.findIndex((row) => row.includes(most));
  const html = svg(w, h + 24, `<g transform="translate(${LABELS.left} 0)">${inner}</g>${names.join("")}${ruler.join("")}`, "px scape");
  return { how: howToRead(`${stretches[day].title} ${rows[day].indexOf(most)}:00`, most, count), html };
}

function side(stretches, { w, range, isNarrow, count }) {
  const sums = stretches.map((s) => s.total.words);
  const most = greatestOf([sums]);
  const { inner, h } = placed(sideBySide(sums, { isNarrow }), w);
  // Where there is no room for every name, today has one, and every seventh day before it.
  const hasSums = range === "year" && !isNarrow;
  const nth = hasSums ? 1 : range === "year" ? 2 : 7;
  const names = stretches.map((s, i) => {
    if ((sums.length - 1 - i) % nth) return "";
    const x = ((i + 0.5) / sums.length) * w;
    if (hasSums) return text(x, h + 18, s.title, { anchor: "middle" }) + text(x, h + 33, count(sums[i]), { anchor: "middle", cls: sums[i] === most ? "best" : "" });
    // The last name would not fit below the middle.
    return i === sums.length - 1 ? text(w, h + 18, s.title, { anchor: "end" }) : text(x, h + 18, s.title, { anchor: "middle" });
  });
  const html = svg(w, h + (hasSums ? 37 : 22), inner + names.join(""), "px scape");
  return { how: howToRead(stretches[sums.indexOf(most)].title, most, count), html };
}
