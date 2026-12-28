// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/lines/ridge.ts.
/**
 * How loud a voice was, or how much was said, as the ridge of a mountain that rises from still water. It is always made
 * of real numbers.
 */

/** The bytes of a voice as heights. */
export const heightsOf = (voice) => voice.map((loudness) => loudness / 255);

/** Every number as a part of the greatest one of all the rows, so that they can be compared. */
export function heightsOfRows(rows) {
  const greatest = Math.max(1, ...rows.flat());
  return rows.map((row) => row.map((one) => one / greatest));
}

/** What the eye sees as one mountain: every height with a little of its neighbors. */
const softened = (heights, before, after) =>
  heights.map(
    (height, index) => ((heights[index - 1] ?? before) + 2 * height + (heights[index + 1] ?? after)) / 4,
  );

const round = (value) => Math.round(value * 100) / 100;
const within = (value, least, most) => Math.min(Math.max(value, least), most);

/** A curve through all the points, as `place` writes them. */
function curveThrough(points, isClosed, place) {
  const count = points.length;
  const at = (index) =>
    isClosed ? points[(index + count) % count] : points[within(index, 0, count - 1)];
  let path = `M${place(points[0].x, points[0].y)}`;
  for (let index = 1; index < count + (isClosed ? 1 : 0); index++) {
    const [before, from, to, after] = [at(index - 2), at(index - 1), at(index), at(index + 1)];
    const leaves = place(from.x + (to.x - before.x) / 6, from.y + (to.y - before.y) / 6);
    const arrives = place(to.x - (after.x - from.x) / 6, to.y - (after.y - from.y) / 6);
    path += `C${leaves} ${arrives} ${place(to.x, to.y)}`;
  }
  return path;
}

/**
 * The path of a ridge that is `width` long. It begins and ends on the water, which is at 0, and is `height` high at a
 * height of 1. A negative `height` gives its reflection. Every number stands in the middle of its part of the width.
 * The curve never dips below the water.
 */
export function ridgeLine(heights, width, height) {
  const inside = softened(heights, 0, 0).map((y, index) => ({ x: ((index + 0.5) / heights.length) * width, y }));
  const points = [{ x: 0, y: 0 }, ...inside, { x: width, y: 0 }];
  return curveThrough(points, false, (x, y) => `${round(x)} ${round(-within(y, 0, 1) * height)}`);
}

/** The same ridge around a lake, as a clock: the first number is at the top, just after midnight. */
export function ridgeRing(heights, shore, height) {
  const last = heights.length - 1;
  const points = softened(heights, heights[last], heights[0]).map((level, index) => {
    const angle = ((index + 0.5) / heights.length) * 2 * Math.PI;
    const radius = shore + level * height;
    return { x: Math.sin(angle) * radius, y: -Math.cos(angle) * radius };
  });
  return `${curveThrough(points, true, (x, y) => `${round(x)} ${round(y)}`)}Z`;
}

/** Where the highest one of many mountains is, and how high it is drawn. `null` if all is water. */
export function summitOf(rows) {
  let summit = { row: 0, index: 0, height: 0 };
  rows.forEach((heights, row) =>
    softened(heights, 0, 0).forEach((height, index) => {
      if (height > summit.height) summit = { row, index, height };
    }),
  );
  return summit.height > 0 ? summit : null;
}

/** How much of a picture above its mountains is empty, which stand `step` apart and are up to `peak` high. */
export function skyAbove(rows, step, peak) {
  const tops = rows.map((heights, row) => row * step + peak * (1 - Math.max(0, ...softened(heights, 0, 0))));
  return Math.min(...tops);
}
