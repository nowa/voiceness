// The stage: a Mac at work, drawn by the prototype's own code, one journey after the other.
// Each moment is the prototype's; the sentence under it is the page's. It plays by itself, holds while
// it is out of sight, and a visitor can pause it or pick a scene. With reduced motion it waits for them.
import { capsule } from "./js/capsule.js";
import { draftHtml } from "./js/desktop/apps.js";
import { desktop } from "./js/desktop/index.js";
import { land } from "./js/desktop/landing.js";
import { fx } from "./js/fixtures.js";
import { t } from "./js/i18n.js";
import { ic } from "./js/icons.js";
import { steps } from "./js/journeys.js";
import { APP } from "./js/record.js";
import { S } from "./js/store.js";
import { esc } from "./js/ui.js";
import { fitted, narrow, onWidthChange } from "./fit.js";
import { say } from "./words.js";

export const SCENES = ["dictate", "translate", "tone", "learn", "shield"];
// How long each kind of moment stays: long enough to read what it says, as in the prototype's player.
const HOLD = { idle: 2200, rec: 2800, proc: 1600, done: 3600, learn: 3200 };
// The whole Mac. On a phone it would be too small to read: there the text field and the capsule stand
// up close, at the app's own size, as the records do.
const WHOLE = { w: 1280, h: 800 };
const EASE = "cubic-bezier(.2, .9, .3, 1)";

const at = { scene: 0, step: 0 };
const run = { playing: false, held: true, due: 0, left: 0, timer: 0 };
let els = null;

const list = () => steps(SCENES[at.scene]);

/** The capsule before a moment changes, so the new one can grow out of it instead of coming in again. */
function before() {
  const cap = els.fit.querySelector(".capzone .cap:not(.done)");
  return { cap: cap ? cap.offsetWidth : 0, app: els.fit.dataset.app || "" };
}

/** The text field of the app in front, with its name, and the capsule under it. */
function closeUp(m) {
  const chat = fx(S.locale).chat;
  const where = m.app === "chat" ? `${t("app.chat")} · ${m.ch2 ? chat.ch2 : chat.ch}` : t(`app.${m.app}`);
  const ph = m.app === "chat" ? (m.ch2 ? chat.ph2 : chat.ph) : "";
  return `<div class="v-close"><p class="v-close-app"><span class="aico a-${m.app}" aria-hidden="true">${ic(APP[m.app])}</span>${esc(where)}</p><div class="composer focus"><p class="draft">${draftHtml(m, ph)}</p></div><div class="capzone macos">${capsule(m)}</div></div>`;
}

function draw() {
  const was = before();
  Object.assign(S, { screen: SCENES[at.scene], step: at.step, pop: "", typing: null });
  const moment = list()[at.step];
  const near = narrow();
  els.box.classList.toggle("v-near", near);
  els.fit.innerHTML = near ? closeUp(moment) : desktop().html;
  els.fit.dataset.app = moment.app;
  const cap = els.fit.querySelector(".capzone .cap:not(.done)");
  if (cap && was.cap) {
    cap.style.animation = "none";
    if (!document.documentElement.classList.contains("calm")) {
      cap.animate([{ width: `${was.cap}px` }, { width: `${cap.offsetWidth}px` }], { duration: 240, easing: EASE });
    }
  }
  if (was.app && was.app !== moment.app && !document.documentElement.classList.contains("calm")) {
    els.fit.querySelector(".hostw, .v-close")?.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: EASE });
  }
  land(els.fit);
  tell(moment);
}

function tell(moment) {
  const id = SCENES[at.scene];
  els.caption.textContent = say(`scene.${id}.${at.step}`);
  els.tabs.querySelectorAll("[role=tab]").forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === at.scene));
    tab.tabIndex = i === at.scene ? 0 : -1;
  });
  const total = list().length;
  els.steps.innerHTML = Array.from({ length: total }, (_, i) => {
    const kind = i < at.step ? "v-past" : i === at.step ? "v-now" : "";
    return `<button type="button" class="${kind}" data-step="${i}" aria-label="${i + 1} / ${total}"${i === at.step ? ' aria-current="step"' : ""}><i></i></button>`;
  }).join("");
  els.steps.style.setProperty("--for", `${HOLD[moment.ph] || 3000}ms`);
  els.steps.classList.toggle("v-running", run.playing);
  els.steps.classList.toggle("v-held", run.held);
}

function go(scene, step = 0) {
  at.scene = (scene + SCENES.length) % SCENES.length;
  at.step = step;
  draw();
  if (run.playing) schedule(HOLD[list()[at.step].ph] || 3000);
}

function next() {
  if (at.step < list().length - 1) go(at.scene, at.step + 1);
  else go(at.scene + 1, 0);
}

function schedule(ms) {
  clearTimeout(run.timer);
  run.left = ms;
  if (run.held) return;
  run.due = performance.now() + ms;
  run.timer = setTimeout(next, ms);
}

/** Out of sight or in a hidden tab, time stands still; it goes on from where it stood. */
function hold(isHeld) {
  if (run.held === isHeld) return;
  run.held = isHeld;
  els.steps.classList.toggle("v-held", isHeld);
  if (!run.playing) return;
  if (isHeld) {
    clearTimeout(run.timer);
    run.left = Math.max(0, run.due - performance.now());
  } else schedule(run.left);
}

function setPlaying(on) {
  run.playing = on;
  els.play.innerHTML = ic(on ? "pause" : "play");
  els.play.setAttribute("aria-label", say(on ? "ui.pause" : "ui.play"));
  // The bar of the moment starts again, with all of its time.
  els.steps.classList.remove("v-running");
  void els.steps.offsetWidth;
  els.steps.classList.toggle("v-running", on);
  if (on) schedule(HOLD[list()[at.step].ph] || 3000);
  else clearTimeout(run.timer);
}

function tabs() {
  els.tabs.innerHTML = SCENES.map((id, i) => `<button type="button" role="tab" id="v-tab-${id}" aria-controls="v-told" data-scene="${i}">${say(`scene.${id}`)}</button>`).join("");
}

export function mountStage(root, { calm }) {
  els = {
    box: root.querySelector("#v-stage"),
    fit: root.querySelector("#v-stage .v-fit"),
    tabs: root.querySelector("#v-scenes"),
    steps: root.querySelector("#v-steps"),
    caption: root.querySelector("#v-caption"),
    play: root.querySelector("#v-play"),
  };
  fitted(els.box, els.fit, WHOLE);
  onWidthChange(draw);
  tabs();
  els.tabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-scene]");
    if (tab) go(+tab.dataset.scene);
  });
  // Arrow keys move between the scenes, as in any row of tabs.
  els.tabs.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, Home: -at.scene, End: SCENES.length - 1 - at.scene }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    go(at.scene + step);
    els.tabs.querySelector(`[data-scene="${at.scene}"]`).focus();
  });
  els.steps.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-step]");
    if (dot) go(at.scene, +dot.dataset.step);
  });
  els.play.addEventListener("click", () => setPlaying(!run.playing));
  new IntersectionObserver(([entry]) => hold(!entry.isIntersecting || document.hidden), { threshold: 0.35 }).observe(els.box);
  document.addEventListener("visibilitychange", () => hold(document.hidden || !inView()));
  draw();
  setPlaying(!calm);
}

const inView = () => {
  const r = els.box.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
};

/** After the language changes: the same moment in the other words. */
export function redrawStage() {
  if (!els) return;
  tabs();
  draw();
  setPlaying(run.playing);
}
