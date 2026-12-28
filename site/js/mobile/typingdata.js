// Sample words for the typing keyboard, and a small stand-in for the engine of the shared core.
// The real engine reads the whole sentence with a model on the phone. Here a few words are enough to type the journey by hand.
import { S, isMobile } from "../store.js";

/*
 * mode    pieces: letters become a sentence of known readings, as pinyin does. words: one word at a time, as English.
 * lex     "reading words…" separated by "|". "*" marks a word of the personal dictionary.
 * more    "reading words…": the long list of one reading, for the page of all candidates.
 * steps   the moments of the journey. after: guesses of the next word. heard: what is said while the microphone is held.
 */
const TYPING = {
  "zh-CN": {
    mode: "pieces",
    punct: ["，", "。"],
    symbols: ["1234567890", "-/：；（）¥@“”", "。，、？！."],
    steps: [
      { c: "idle" },
      { c: "compose", buf: "jintianwans" },
      { c: "mixed", draft: "今天晚上", buf: "xianreviewyibian" },
      { c: "own", draft: "今天晚上先review一遍，然后发给", buf: "liyan" },
      { c: "next", draft: "今天晚上先review一遍，然后发给李妍", last: "李妍" },
      { c: "hold", draft: "今天晚上先review一遍，然后发给李妍确认。", held: true },
    ],
    heard: "测试那边我晚点同步。",
    lex: "jin 今 进 近 金 尽|tian 天 田 填 添|wan 晚 完 万 玩|shang 上 商 尚 伤|jintian 今天 金天|wanshang 晚上|xian 先 现 线 显 鲜|review review|yi 一 以 已 意|bian 遍 边 变 便|yibian 一遍 一边|ranhou 然后|fagei 发给|li 李 里 理 力|yan 言 眼 严 研|liyan *李妍 李岩 李彦 李燕|queren 确认|kankan 看看|yiqi 一起|ceshi 测试|nabian 那边|wo 我 握|wandian 晚点|tongbu 同步|hao 好 号|haode 好的|de 的 得 地|zai 在 再|ni 你 呢 泥|nihao 你好",
    more: "jin 今 进 近 金 尽 仅 紧 劲 斤 津 禁 锦 筋 浸 晋 襟 谨 烬 矜 靳 缙 荩",
    after: { 李妍: ["确认", "看看", "一起"], 确认: ["。", "一下", "好吗"], 今天晚上: ["先", "一起", "有空"], 你好: ["，", "我是", "请问"] },
  },
  en: {
    mode: "words",
    punct: [".", ","],
    symbols: ["1234567890", "-/:;()$&@\"", ".,?!'"],
    steps: [
      { c: "idle" },
      { c: "compose", draft: "Sure, I'll ", buf: "rev" },
      { c: "mixed", draft: "Sure, I'll review the docs ", buf: "tonihgt" },
      { c: "own", draft: "Sure, I'll review the docs tonight and send them to ", buf: "siob" },
      { c: "next", draft: "Sure, I'll review the docs tonight and send them to Siobhan ", last: "Siobhan" },
      { c: "hold", draft: "Sure, I'll review the docs tonight and send them to Siobhan by Friday. ", held: true },
    ],
    heard: "I'll ping the testers too. ",
    lex: "review review reviews|revise revise revised|tonight tonight tonight's|tonihgt tonight tonight's|siobhan *Siobhan Siobhan's|send send sent|the the they then|docs docs doc's|and and any|to to too|hello hello help|thanks thanks thank",
    after: { Siobhan: ["by", "for", "tomorrow"], by: ["Friday", "the", "tonight"], thanks: ["for", "so", "again"] },
  },
};

// A computer types Chinese with Voiceness whatever language its windows speak: English and Japanese stay with the system there.
// Japanese typing is not made yet (decided 2026-12-28): a phone in Japanese types English, and Japanese stays with the system keyboard.
const locale = () => (!isMobile() ? "zh-CN" : S.locale === "ja" ? "en" : S.locale);
const data = () => TYPING[locale()];
export const typingData = data;

/** reading → [word, is from the personal dictionary][]. */
function lexicon() {
  const words = new Map();
  for (const entry of data().lex.split("|")) {
    const [reading, ...list] = entry.split(" ");
    words.set(reading, list.map((w) => [w.replace("*", ""), w.startsWith("*")]));
  }
  return { words };
}

// Pinyin syllables, greedy and longest final first. Good enough to show where one ends; the engine knows all 419.
const SYLLABLE = /(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ang|eng|ing|ong|uan|ian|iao|uai|ai|ei|ao|ou|an|en|in|un|ua|uo|ue|ui|ie|iu|ia|er|a|o|e|i|u|v)|(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])$/gy;
function syllables(letters) {
  const found = /^[a-z]+$/.test(letters) ? letters.match(SYLLABLE) || [] : [];
  const rest = letters.slice(found.join("").length);
  return rest ? [...found, rest] : found;
}

/** The fewest known readings that spell the letters; the last one may be half typed. */
function pieces(buf) {
  const { words } = lexicon();
  const readings = [...words.keys()];
  const best = [[]];
  for (let at = 0; at < buf.length; at++) {
    if (!best[at]) continue;
    for (const r of readings) {
      const rest = buf.slice(at);
      const whole = rest.startsWith(r);
      const half = !whole && rest.length < r.length && r.startsWith(rest);
      if (!whole && !half) continue;
      const end = at + (whole ? r.length : rest.length);
      const path = [...best[at], { reading: r, letters: buf.slice(at, end) }];
      if (!best[end] || path.length < best[end].length) best[end] = path;
    }
  }
  return best[buf.length] || null;
}

/** What the bar offers for the letters: the whole sentence, then words for its beginning, then the letters as typed. */
export function candidates(buf, all = false) {
  if (!buf) return [];
  const { words } = lexicon();
  const out = [];
  const add = (w, n, own = false, raw = false) => out.some((c) => c.w === w) || out.push({ w, n, own, raw });
  if (data().mode === "words") {
    const lower = buf.toLowerCase();
    for (const [reading, list] of words) if (reading.startsWith(lower)) list.forEach(([w, own]) => add(w, buf.length, own));
  } else {
    const path = pieces(buf);
    if (path) {
      add(path.map((p) => words.get(p.reading)[0][0]).join(""), buf.length, path.length === 1 && words.get(path[0].reading)[0][1]);
      const [head] = path;
      words.get(head.reading).forEach(([w, own]) => add(w, head.letters.length, own));
      const first = syllables(head.letters)[0];
      if (first !== head.letters) (words.get(first) || []).forEach(([w]) => add(w, first.length));
      // The long list of one syllable, for the page of all candidates. It belongs to that syllable alone.
      const [whose, ...rest] = (data().more || "").split(" ");
      if (all && whose === first) rest.forEach((w) => add(w, first.length));
    }
  }
  add(buf, buf.length, false, true);
  return out;
}

/** The letters as they are read: syllables of pinyin, English words whole. English typing shows none. */
export function reading(buf) {
  if (data().mode === "words" || !buf) return [];
  const { words } = lexicon();
  const path = pieces(buf);
  if (!path) return syllables(buf);
  // A word that stays in letters, as "review" in Chinese, is shown whole.
  const isLatin = (p) => !/\p{Script=Han}/u.test(words.get(p.reading)[0][0]);
  return path.flatMap((p) => (isLatin(p) ? [p.letters] : syllables(p.letters)));
}

export const guesses = (last) => (last && data().after[last]) || [];

export function typeSteps() {
  return data().steps.map(({ c, ...kb }) => ({ c: `c.type.${c}`, ph: "type", kb: { buf: "", draft: "", last: "", more: false, layer: "", shift: false, held: false, ...kb } }));
}
