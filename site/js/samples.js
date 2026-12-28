// Numbers and voices of someone who has used Voiceness for a long time. They are always the same.
import { S } from "./store.js";

const BARS = 64;
const HOURS = 24;
const PER_MINUTE = 163;
const TODAY = [2026, 11, 25];
export const NOW_HOUR = 15;

/** What a recording looks like in which someone says some sentences: syllables, pauses, less breath at the end. */
export function sampleVoice(seed) {
  const sentences = 2 + (seed % 3);
  return Array.from({ length: BARS }, (_, bar) => {
    const inside = ((bar / BARS) * sentences) % 1;
    if (inside > 0.86) return 0;
    const breath = Math.sin(Math.PI * Math.min(inside / 0.86 + 0.12, 1)) ** 0.6;
    const syllable = 0.55 + 0.45 * Math.sin(bar * (1.1 + 0.17 * seed) + seed);
    return Math.round(255 * breath * syllable * (0.75 + 0.25 * Math.sin(bar * 0.53 + seed * 2)));
  });
}

/** How "说出来，就成文。" sounds. */
export const SENTENCE = [0, 0, 20, 90, 190, 250, 180, 110, 170, 235, 160, 70, 120, 200, 140, 50, 10, 0, 0, 0, 30, 130, 215, 150, 90, 160, 240, 170, 80, 30, 0, 0];

const chance = (seed) => {
  const wave = Math.sin(seed * 12.9898) * 43758.5453;
  return wave - Math.floor(wave);
};

const day = (ago) => new Date(TODAY[0], TODAY[1], TODAY[2] - ago);

function wordsIn(ago, hour) {
  if (ago === 0 && hour > NOW_HOUR) return 0;
  const seed = 4000 - ago;
  const near = (center, width) => Math.exp(-(((hour - center) / width) ** 2));
  const work = near(9.5 + 3 * chance(seed), 1.4) * (0.4 + 0.6 * chance(seed + 0.3)) + near(14.5 + 3.5 * chance(seed + 0.5), 1.7) * (0.5 + 0.5 * chance(seed + 0.7));
  const evening = near(20 + 2 * chance(seed + 0.1), 1.2) * 0.45 * chance(seed + 0.9);
  return Math.round((work * (day(ago).getDay() % 6 ? 1 : 0.15) + evening) * 320);
}

const total = (words, texts) => ({ words, texts, spokenMs: (words / PER_MINUTE) * 60_000, savedMs: (words / 50 - words / PER_MINUTE) * 60_000 });

function stretch(title, days) {
  const words = Array.from({ length: HOURS }, (_, hour) => days.reduce((sum, ago) => sum + wordsIn(ago, hour), 0));
  const texts = words.map((n) => Math.ceil(n / 45));
  const sum = (list) => list.reduce((a, b) => a + b, 0);
  return { title, words, texts, total: total(sum(words), sum(texts)) };
}

function stretches(range) {
  const name = (options) => (date) => new Intl.DateTimeFormat(S.locale, options).format(date);
  if (range === "year") {
    const months = Array.from({ length: 12 }, (_, i) => 11 - i);
    return months.map((back) => {
      const first = new Date(TODAY[0], TODAY[1] - back, 1);
      const days = Array.from({ length: 366 }, (_, ago) => ago).filter((ago) => day(ago).getMonth() === first.getMonth() && day(ago).getFullYear() === first.getFullYear());
      return stretch(name({ month: "short" })(first), days);
    });
  }
  const count = range === "month" ? 30 : 7;
  const title = name(range === "month" ? { month: "numeric", day: "numeric" } : { weekday: "short" });
  return Array.from({ length: count }, (_, i) => stretch(title(day(count - 1 - i)), [count - 1 - i]));
}

const PLACES = [["chat", 0.485], ["mail", 0.285], ["docs", 0.155], ["social", 0.075]];

export function usage(range) {
  const list = stretches(range);
  const sum = list.reduce((a, { total: b }) => total(a.words + b.words, a.texts + b.texts), total(0, 0));
  const hours = Array.from({ length: HOURS }, (_, hour) => list.reduce((a, s) => a + s.words[hour], 0));
  return {
    stretches: list,
    total: sum,
    hours,
    favorite: hours.indexOf(Math.max(...hours)),
    places: PLACES.map(([app, part]) => ({ app, words: Math.round(sum.words * part), texts: Math.round(sum.texts * part) })),
  };
}
