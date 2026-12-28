// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/pixels/mountains.ts.
import {
  greatestOf,
  LIGHT,
  loudestOf,
  resampled,
} from "./cells.js";

const WIDE = {
  hour: { width: 8, height: 26 },
  step: 13,
  day: { width: 8, height: 36 },
  month: { width: 20, height: 42 },
};
const NARROW = {
  hour: { width: 4, height: 15 },
  step: 10,
  day: { width: 4, height: 28 },
  month: { width: 10, height: 28 },
};
const SMALL = { width: 10, height: 20 };
const MONTHS = 12;

/** A mountain reaches a little below its neighbors, so that together they are a range. */
const REACH = 1.3;

/** Of a voice: how much higher than half its width the highest mountain is. */
const STEEPNESS = 5;

/** In which order the cells of a square go out where a mountain fades. This is how screens with few colors shade. */
const FADING = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((order) => (order + 0.5) / 16);
const SQUARE = 4;
/** How much of a mountain is gone at its foot. */
const FADED = 0.8;

/** A mountain for each height. Over every column stands the one that is higher there. */
function rangeOf(heights, width) {
  return Array.from({ length: heights.length * width - 1 }, (_, column) => {
    let slope = { height: 0, mountain: Math.floor(column / width) };
    heights.forEach((peak, mountain) => {
      const fromPeak = Math.abs(column - mountain * width - (width - 2) / 2);
      const height = peak * (1 - fromPeak / (REACH * width));
      if (height > slope.height) slope = { height, mountain };
    });
    return slope;
  });
}

/** A panel while it is painted. What comes later stands in front. */
class Panel {
  #lights;
  columns;
  rows;

  constructor(columns, rows) {
    this.columns = columns;
    this.rows = rows;
    this.#lights = new Array(columns * rows).fill(null);
  }

  #set(column, row, light) {
    if (row >= 0) this.#lights[row * this.columns + column] = light;
  }

  /**
   * Raises a range above the row `foot`. Its ridge is bright, and fades towards its foot.
   * `isLit` tells of a mountain whether it is brighter than others, and `isThere` of a column whether it has a foot.
   */
  raise(
    range,
    foot,
    isLit,
    isThere = () => true,
  ) {
    range.forEach(({ height, mountain }, column) => {
      const lit = isLit(mountain);
      const body = lit ? LIGHT.mid : LIGHT.dim;
      const top = Math.round(height);
      if (top === 0) {
        if (isThere(column)) this.#set(column, foot - 1, height > 0 ? body : LIGHT.off);
        return;
      }
      // A dark line keeps the range apart from the ones behind it.
      this.#set(column, foot - top - 1, null);
      this.#set(column, foot - top - 2, null);
      this.#set(column, foot - top, lit ? LIGHT.on : LIGHT.mid);
      for (let down = 1; down < top; down++) {
        const row = foot - top + down;
        const isOut = 1 - (FADED * down) / top <= FADING[(row % SQUARE) * SQUARE + (column % SQUARE)];
        this.#set(column, row, isOut ? null : body);
      }
    });
  }

  drawing() {
    const cells = this.#lights.flatMap((light, index) =>
      light === null ? [] : [{ column: index % this.columns, row: Math.floor(index / this.columns), light }],
    );
    return { columns: this.columns, rows: this.rows, cells };
  }
}

/** Where a voice is loud is a mountain, and where it pauses a valley. */
export function voiceRange(loudness, columns, rows) {
  const panel = new Panel(columns, rows);
  const width = 2 * Math.max(1, Math.round(rows / STEEPNESS));
  const peaks = resampled(loudness, Math.ceil((columns + 1) / width));
  const most = loudestOf(peaks);
  const range = rangeOf(peaks.map((peak) => (peak / most) * rows), width);
  panel.raise(range.slice(0, columns), rows, () => true);
  return panel.drawing();
}

/** One range. The highest mountain is lit, or the one that is looked at. */
function rangeWith(numbers, { width, height }, focused) {
  const most = greatestOf([numbers]);
  const range = rangeOf(numbers.map((number) => (number / most) * height), width);
  const panel = new Panel(range.length, height);
  panel.raise(range, height, (mountain) => mountain === (focused ?? numbers.indexOf(most)));
  return panel.drawing();
}

/** A mountain for each of many days, or of a few months. */
export function sideBySide(numbers, { focused = null, isNarrow = false } = {}) {
  const sizes = isNarrow ? NARROW : WIDE;
  return rangeWith(numbers, numbers.length > MONTHS ? sizes.day : sizes.month, focused);
}

/** A mountain for each of the last days. */
export function smallRange(days) {
  const sums = days.map((hours) => hours.reduce((sum, words) => sum + (words ?? 0), 0));
  return rangeWith(sums, SMALL, null);
}

/** A range for every day, with its hours from the left to the right. The last day is in front. */
export function rangesOf(days, { focused = null, isNarrow = false } = {}) {
  const { hour, step } = isNarrow ? NARROW : WIDE;
  const most = greatestOf(days);
  const heights = days.map((hours) => hours.map((words) => ((words ?? 0) / most) * hour.height));
  // No more sky than the mountains need, but enough for the name of the first day.
  const top = Math.max(step, ...heights.map((peaks, day) => Math.ceil(Math.max(...peaks)) - day * step));
  const feet = days.map((_, day) => top + day * step);
  const panel = new Panel(days[0].length * hour.width - 1, feet[feet.length - 1]);
  days.forEach((hours, day) => {
    const range = rangeOf(heights[day], hour.width);
    const isLit = focused === null ? hours.includes(most) : focused === day;
    const isThere = (column) => hours[Math.floor(column / hour.width)] !== null;
    panel.raise(range, feet[day], () => isLit, isThere);
  });
  return { ...panel.drawing(), feet };
}
