// Once a text is written, the capsule is a small round check that drops into it.
import { reduceMotion } from "../store.js";

const COLLECT_MS = 130;
const SHORTEST_MS = 260;
const LONGEST_MS = 460;
const MS_PER_POINT = 0.2;
const FRAMES = 12;

const middle = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** The same way as in the app, `ui/capsule/flight.ts`: it glides aside at once and falls ever faster. */
export function land(dev) {
  const check = dev.querySelector(".capzone .cap.done");
  if (!check) return;
  const caret = dev.querySelector(".caret");
  if (!caret || reduceMotion()) {
    check.remove();
    return;
  }
  // The stage may be drawn smaller than it is.
  const scale = dev.getBoundingClientRect().width / dev.offsetWidth || 1;
  const from = middle(check);
  const to = middle(caret);
  const x = (to.x - from.x) / scale;
  const y = (to.y - from.y) / scale;
  const way = Array.from({ length: FRAMES + 1 }, (_, i) => {
    const t = i / FRAMES;
    const aside = (1 - Math.cos(Math.PI * t)) / 2;
    return {
      transform: `translate(${x * aside}px, ${y * t ** 2}px) scale(${1 - 0.7 * t ** 2})`,
      opacity: t < 0.6 ? 1 : (1 - t) / 0.4,
    };
  });
  const duration = Math.min(SHORTEST_MS + Math.hypot(x, y) * MS_PER_POINT, LONGEST_MS);
  check.animate(way, { delay: COLLECT_MS, duration, fill: "both" }).finished.then(() => check.remove(), () => {});
}
