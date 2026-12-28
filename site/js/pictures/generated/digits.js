// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/pixels/digits.ts.
import { LIGHT } from "./cells.js";

export const DIGIT_ROWS = 7;
const DIGIT_COLUMNS = 5;

/** The lights of every digit, line by line. */
const DIGITS = {
  "0": "01110 10001 10001 10001 10001 10001 01110",
  "1": "00100 01100 00100 00100 00100 00100 01110",
  "2": "01110 10001 00001 00010 00100 01000 11111",
  "3": "11111 00010 00100 00010 00001 10001 01110",
  "4": "00010 00110 01010 10010 11111 00010 00010",
  "5": "11111 10000 11110 00001 00001 10001 01110",
  "6": "00110 01000 10000 11110 10001 10001 01110",
  "7": "11111 00001 00010 00100 01000 01000 01000",
  "8": "01110 10001 10001 01110 10001 10001 01110",
  "9": "01110 10001 10001 01111 00001 00010 01100",
  "%": "11001 11010 00010 00100 01000 01011 10011",
};

/** What stands between digits is narrower: its width, and where it has a light. */
const SIGNS = {
  ",": { width: 2, lights: [[1, 5], [0, 6]] },
  ".": { width: 1, lights: [[0, 6]] },
  ":": { width: 1, lights: [[0, 2], [0, 4]] },
  "–": { width: 3, lights: [[0, 3], [1, 3], [2, 3]] },
};
/** Any other sign, such as the thin space of a French number, is a gap. */
const GAP = { width: 1, lights: [] };

/** A number on a panel, seven cells high. */
export function digitCells(number) {
  const cells = [];
  let left = 0;
  for (const sign of number) {
    const digit = DIGITS[sign];
    if (digit) {
      [...digit.replaceAll(" ", "")].forEach((lit, index) =>
        cells.push({
          column: left + (index % DIGIT_COLUMNS),
          row: Math.floor(index / DIGIT_COLUMNS),
          light: lit === "1" ? LIGHT.on : LIGHT.off,
        }),
      );
      left += DIGIT_COLUMNS + 1;
    } else {
      const { width, lights } = SIGNS[sign] ?? GAP;
      lights.forEach(([column, row]) => cells.push({ column: left + column, row, light: LIGHT.on }));
      left += width + 1;
    }
  }
  return { cells, columns: Math.max(0, left - 1) };
}
