// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/lines/strokes.ts.
/** The strokes of instruments: around the face of a clock, and along a ruler. */

const HOURS = 24;
const QUARTERS = 4 * HOURS;
/** The strokes at 0, 6, 12 and 18. Those of the other hours are half as long. */
export const LONGEST_STROKE = 10;
const SHORTEST_STROKE = 1.5;

/** The face of a clock around 0: long strokes, short ones, and all the quarters of an hour between them. */
export function faceOf(outer) {
  return Array.from({ length: QUARTERS }, (_, quarter) => {
    const isHour = quarter % 4 === 0;
    const length = quarter % HOURS === 0 ? LONGEST_STROKE : isHour ? LONGEST_STROKE / 2 : SHORTEST_STROKE;
    const angle = (quarter / QUARTERS) * 2 * Math.PI;
    const at = (distance) => ({ x: Math.sin(angle) * distance, y: -Math.cos(angle) * distance });
    return { from: at(outer), to: at(outer - length), isHour };
  });
}

/** A ruler with a hundred strokes, of which so many are lit. Whatever there is has at least one. */
export function shareOf(part) {
  const lit = part > 0 ? Math.max(1, Math.round(part * 100)) : 0;
  return Array.from({ length: 100 }, (_, index) => ({ isLit: index < lit, isTenth: index % 10 === 0 }));
}
