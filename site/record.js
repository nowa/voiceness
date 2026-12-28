// The records window of the app, drawn by the prototype's own code: pick a record, unfold what was said.
// On a phone the window would be too small to read, so the record stands alone, as on the app's phones.
import { desktop } from "./js/desktop/index.js";
import { historyItems } from "./js/journeys.js";
import { article } from "./js/record.js";
import { t } from "./js/i18n.js";
import { S } from "./js/store.js";
import { esc } from "./js/ui.js";
import { fitted } from "./fit.js";

const VIEW = { w: 1120, h: 740 };
// The records worth showing on their own: one dictated, one translated, one with a word learned.
const PICKS = ["h1", "h2", "h8"];
let els = null;

const shown = () => historyItems().filter((h) => PICKS.includes(h.id));

function draw() {
  Object.assign(S, { screen: "history", pop: "" });
  els.fit.innerHTML = desktop().html;
  const read = historyItems().find((h) => h.id === S.hist.sel);
  els.paper.innerHTML = read && !read.fail ? article(read) : "";
  els.picks.innerHTML = shown()
    .map((h) => `<button type="button" data-pick="${h.id}" aria-pressed="${h.id === S.hist.sel}">${esc(t(`mode.${h.mode}`))} · ${esc(t(h.day ? "hist.yesterday" : "hist.today"))} ${esc(h.time)}</button>`)
    .join("");
}

// The window answers what a record is about; the rest of it stays as it is.
const ACTS = {
  hist: (id) => Object.assign(S.hist, { sel: id, read: true, open: false }),
  histopen: () => (S.hist.open = !S.hist.open),
  histclose: () => (S.hist.read = false),
};

function act(e) {
  const el = e.target.closest("[data-act], [data-pick]");
  if (!el) return;
  if (el.dataset.pick) ACTS.hist(el.dataset.pick);
  else {
    const [name, arg] = el.dataset.act.split(":");
    if (!ACTS[name]) return;
    ACTS[name](arg);
  }
  draw();
}

export function mountRecord(root) {
  els = { box: root.querySelector("#v-recw"), fit: root.querySelector("#v-recw .v-fit"), paper: root.querySelector("#v-paper"), picks: root.querySelector("#v-picks") };
  Object.assign(S.hist, { read: true, sel: "h1", open: false, q: "", f: "all", gone: [] });
  fitted(els.box, els.fit, VIEW);
  root.querySelector("#record").addEventListener("click", act);
  draw();
}

export const redrawRecord = () => els && draw();
