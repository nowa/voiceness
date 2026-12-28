// The sounds that tell how a dictation goes. js/sounds/ has what crates/voiceness-sounds computes.
import { t } from "./i18n.js";
import { STYLE_NAMES, voiceIn } from "./pictures.js";
import { SHAPES } from "./sounds/shapes.js";
import { S } from "./store.js";
import { cards } from "./ui.js";

/** The set of each drawing style. */
const MATCHING = { lines: "valley", pixels: "arcade" };
const SETS = ["valley", "arcade", "orbit", "droplet"];
const setOf = (choice) => (choice === "matching" ? MATCHING[S.pictures] : choice);

let playing = null;

/** Lets the visitor hear a set. A page may do so only after a click. */
export function play(choice) {
  playing?.pause();
  playing = new Audio(new URL(`./sounds/${setOf(choice)}.wav`, import.meta.url));
  playing.play().catch(() => {});
}

const END = 0.7; // in a sample, the sound of the end begins this many seconds after the one of the start

/** Lets one of the two sounds of the chosen set be heard, as it is while someone dictates. */
export function playCue(cue) {
  play(S.sounds);
  const isStart = cue === "start";
  if (!isStart) playing.currentTime = END;
  const mine = playing;
  if (isStart) setTimeout(() => mine.pause(), END * 1000 - 30);
}

/** The sets to choose from, each drawn in the style it belongs to, or else in the chosen one. */
export function soundsPicker() {
  const shape = (set) => voiceIn(STYLE_NAMES.find((name) => MATCHING[name] === set) ?? S.pictures, SHAPES[set], "row");
  const all = ["matching", ...SETS].map((choice) => ({ name: choice, title: t(`set.sounds.${choice}`), html: shape(setOf(choice)) }));
  return cards({ action: "sounds", chosen: S.sounds, label: t("set.sounds"), cls: "small", all });
}
