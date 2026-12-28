// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/pixels/cells.ts.
/**
 * Small square lights. One of them is never half on: there are four levels. Nothing here knows of an interface.
 */

export const LIGHT = { off: 0, dim: 1, mid: 2, on: 3 };

export const greatestOf = (rows) => Math.max(1, ...rows.flat().map((one) => one ?? 0));

/** As many numbers as there are columns, each the mean of its part of the list. An empty list is all zeros. */
export function resampled(list, columns) {
  if (list.length === 0) return new Array(columns).fill(0);
  return Array.from({ length: columns }, (_, column) => {
    const from = (column * list.length) / columns;
    const to = ((column + 1) * list.length) / columns;
    let sum = 0;
    for (let index = Math.floor(from); index < Math.min(Math.ceil(to), list.length); index++) {
      sum += list[index] * (Math.min(index + 1, to) - Math.max(index, from));
    }
    return sum / (to - from);
  });
}

/** A low voice is shown larger, but not so much that a quiet room looks like one. */
const QUIET = 96;
export const loudestOf = (voice) => Math.max(QUIET, ...voice);

/** So many of a hundred cells, from the left to the right. Whatever there is has at least one. */
export function shareOf(part) {
  const rows = 2;
  const lit = part > 0 ? Math.max(1, Math.round(part * 100)) : 0;
  const cells = Array.from({ length: 100 }, (_, index) => ({
    column: Math.floor(index / rows),
    row: index % rows,
    light: index < lit ? LIGHT.on : LIGHT.off,
  }));
  return { columns: 100 / rows, rows, cells };
}
