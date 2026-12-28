// The drawings of Voiceness as SVG. There are two ways to draw, and the user chooses one: js/pictures/lines.js and
// js/pictures/pixels.js. The pages say what they show, and do not know how many ways there are.
import * as lines from "./pictures/lines.js";
import * as pixels from "./pictures/pixels.js";
import { S } from "./store.js";

const STYLES = { lines, pixels };
const style = () => STYLES[S.pictures];

/** A few drawings of each style, whichever the user chose: to show what it looks like. */
export const previews = (number, stretches, w) =>
  Object.entries(STYLES).map(([name, { figure, smallDays }]) => ({ name, html: figure(number) + smallDays(stretches, { w }) }));

export const STYLE_NAMES = Object.keys(STYLES);
/** A voice in one style, whichever the user chose. */
export const voiceIn = (name, bytes, size) => STYLES[name].voice(bytes, size, "");

/** What one recording looked like: in a row ("row", "smallRow"), on a "page", or alone ("hero", "large"). */
export const voice = (bytes, size, cls = "") => (bytes ? style().voice(bytes, size, cls) : "");
/** The voice while someone speaks. */
export const liveVoice = (voices, size, cls = "") => style().live(voices, size, cls);
/** The last days in small. */
export const smallDays = (stretches, options) => style().smallDays(stretches, options);
/** A number to look at: "display", "smallDisplay", "date", or any other in the size of a fact. */
export const figure = (number, size = "") => style().figure(number, size);
/** The hours of the day around a clock. */
export const clock = (hours, size) => style().clock(hours, size);
/** A part of a whole, as so many of a hundred marks. */
export const share = (part, w) => style().share(part, w);
/** How much was said when: the picture, and the text that says how to read it. */
export const days = (stretches, options) => style().days(stretches, options);
