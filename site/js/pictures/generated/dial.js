// Written by scripts/generate-prototype-pictures.mjs from apps/desktop/ui/kit/pictures/pixels/dial.ts.
import { greatestOf, LIGHT } from "./cells.js";

const DIAL = 37;
/** Of the way from the middle of the clock to its edge. */
const HUB = 0.52;

/** The hours of the day around a clock, midnight at the top. Every hour grows from the hub towards the edge. */
export function dialOf(hours) {
  const most = greatestOf([hours]);
  const middle = (DIAL - 1) / 2;
  const outer = DIAL / 2;
  const inner = outer * HUB;
  const cells = [];
  for (let row = 0; row < DIAL; row++) {
    for (let column = 0; column < DIAL; column++) {
      const distance = Math.hypot(column - middle, row - middle);
      if (distance > outer || distance < inner) continue;
      const turn = Math.atan2(column - middle, middle - row) / (2 * Math.PI);
      const words = hours[Math.floor((turn < 0 ? turn + 1 : turn) * hours.length) % hours.length];
      // The first ring is lit wherever there was anything at all.
      const isLit = words > 0 && distance - inner <= 1 + (words / most) * (outer - inner - 1);
      cells.push({ column, row, light: !isLit ? LIGHT.off : words === most ? LIGHT.on : LIGHT.mid });
    }
  }
  return { columns: DIAL, rows: DIAL, cells };
}
