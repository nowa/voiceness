// Typing with Voiceness Pinyin, as the prototype types it: the letters at the cursor, the candidate window
// over them, the words of the personal dictionary marked with a book. The page types a sentence by itself
// once it is seen; a key or a click takes over. Pinyin is Chinese, so the chat around it is too.
import { chatBody } from "./js/desktop/apps.js";
import { deskTypeAct, deskTypeKey } from "./js/desktop/typing.js";
import { S } from "./js/store.js";
import { narrow, onWidthChange } from "./fit.js";
import { inLocale, say } from "./words.js";

const EMPTY = { buf: "", draft: "", page: 0 };
// What reduced motion shows at once: a name of the dictionary, being chosen.
const CHOOSING = { buf: "liyan", draft: "今天晚上先review一遍，然后发给", page: 0 };
// A page of the candidate window: as on a Mac, or fewer where a phone's page would cut it off.
const PER_PAGE = { wide: 7, narrow: 4 };
// The sentence the page types, with the keys a person would press. "|" waits a little longer.
const SCRIPT = ["jintianwanshang", " ", "xianreviewyibian", ",", "ranhoufagei", " ", "liyan", "|", " ", "queren", "."];
const LETTER_MS = 105;
const CHOOSE_MS = 520;
const LOOK_MS = 1400;

let els = null;
let state = EMPTY;
let player = { timer: 0, mine: false };

function draw() {
  S.cands = PER_PAGE[narrow() ? "narrow" : "wide"];
  const m = { app: "chat", ph: "idle", kb: state, draft: state.draft || state.buf };
  els.window.innerHTML = inLocale("zh-CN", () => chatBody(m));
  const field = els.window.querySelector(".composer");
  Object.assign(field, { tabIndex: 0 });
  field.setAttribute("role", "textbox");
  field.setAttribute("aria-label", say("typing.field"));
  field.setAttribute("aria-description", say("typing.try"));
}

const press = (action) => {
  state = deskTypeAct({ kb: state }, action).typing;
  draw();
};

function key(c) {
  if (c === " ") return "space";
  if (/[,.?!]/.test(c)) return `sym:${c}`;
  return `key:${c}`;
}

/** The sentence, a key at a time. Each pause after a choice lets the window be read. */
function play() {
  stop();
  state = EMPTY;
  player = { timer: 0, mine: false };
  draw();
  const keys = SCRIPT.flatMap((part) => (part === "|" || part.length === 1 ? [part] : [...part]));
  let i = 0;
  const step = () => {
    if (i >= keys.length) return;
    const c = keys[i++];
    if (c !== "|") press(key(c));
    const wait = c === "|" ? LOOK_MS : c === " " || /[,.]/.test(c) ? CHOOSE_MS : LETTER_MS + ((i * 37) % 60);
    player.timer = setTimeout(step, wait);
  };
  player.timer = setTimeout(step, 400);
}

function stop() {
  clearTimeout(player.timer);
}

/** A visitor's key or click: the page stops typing, and what it typed so far stays theirs. */
function takeOver() {
  if (player.mine) return;
  stop();
  player.mine = true;
}

export function mountTyping(root, { calm }) {
  els = { window: root.querySelector("#v-typew"), again: root.querySelector("#v-type-again") };
  state = calm ? CHOOSING : EMPTY;
  draw();
  onWidthChange(draw);
  els.window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || !e.target.closest(".composer")) return;
    const action = deskTypeKey(e);
    if (!action) return;
    e.preventDefault();
    takeOver();
    press(action);
    els.window.querySelector(".composer").focus();
  });
  els.window.addEventListener("click", (e) => {
    const button = e.target.closest("[data-act^='type:']");
    takeOver();
    if (button) press(button.dataset.act.slice(5));
    els.window.querySelector(".composer").focus({ preventScroll: true });
  });
  els.again.addEventListener("click", play);
  if (calm) return;
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    play();
  }, { threshold: 0.6 });
  seen.observe(els.window);
}

export const redrawTyping = () => els && draw();
