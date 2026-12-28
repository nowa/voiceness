// One record as a line of a list and as a page, the same on computers and phones.
import { withNums } from "./capsule.js";
import { ic } from "./icons.js";
import { t } from "./i18n.js";
import { figure, voice } from "./pictures.js";
import { sampleVoice } from "./samples.js";
import { S } from "./store.js";
import { btn, esc, ib, marked, plain, spoken } from "./ui.js";

/** The line icon that stands in for each app people talk into. */
export const APP = { chat: "chat", mail: "mail", vault: "key", code: "code" };
const MODE = { dictate: "mic", translate: "globe", edit: "edit" };
const TODAY = 25;

// iOS gives a keyboard no way to know the app it types into, so nothing there may name one.
export const where = (h) => (S.platform === "ios" ? "" : t(`app.${h.app}`));
const name = (h) => where(h) || t(`mode.${h.mode}`);
const voiceOf = (h) => sampleVoice(+h.id.slice(1));

// A stand-in for the icon that the app itself has.
const picture = (h) => (where(h) ? `<span class="aico a-${h.app}" aria-hidden="true">${ic(APP[h.app])}</span>` : `<span class="aico tile t-brand" aria-hidden="true">${ic(MODE[h.mode])}</span>`);

export function dayHead(back) {
  const weekday = new Intl.DateTimeFormat(S.locale, { weekday: "long" }).format(new Date(2026, 11, TODAY - back));
  return `<h3 class="dayh">${figure(String(TODAY - back), "date")}<span>${t(back ? "hist.yesterday" : "hist.today")} · ${weekday}</span></h3>`;
}

const isPhone = () => S.platform === "ios" || S.platform === "android";

export function line(h, { isOn = false } = {}) {
  const text = h.fail ? `<span class="ri-x failt">${t("hist.failKept")}</span>` : `<span class="ri-x">${esc(h.out.replace(/\n/g, " "))}</span>`;
  return `<button type="button" class="ri ${isOn ? "on" : ""}" data-act="hist:${h.id}"${isOn ? ' aria-current="true"' : ""}>${picture(h)}<span class="ri-t"><span class="ri-h"><b>${name(h)}</b><time>${h.time}</time></span>${text}</span>${voice(voiceOf(h), isPhone() ? "smallRow" : "row", "ri-v")}</button>`;
}

/** The days with their records. */
export const lines = (list, on = "") =>
  [0, 1].map((back) => {
    const some = list.filter((h) => h.day === back);
    return some.length ? `<div class="day">${dayHead(back)}${some.map((h) => line(h, { isOn: h.id === on })).join("")}</div>` : "";
  }).join("");

export const tools = (h) =>
  h.fail
    ? ib("trash", t("hist.delete"), { a: `histdel:${h.id}` })
    : `${ib("refresh", t("hist.retry"), { a: "none" })}${ib("edit", t("hist.learn"), { a: "none" })}${ib("trash", t("hist.delete"), { a: `histdel:${h.id}` })}`;

export function article(h) {
  const how = h.lang ? t("hist.into", { lang: h.lang }) : h.mode === "dictate" || !where(h) ? "" : t(`mode.${h.mode}`);
  const about = [name(h), `${t(h.day ? "hist.yesterday" : "hist.today")} ${h.time}`, t("hist.sec", { sec: h.sec }), how, !h.fail && t(h.local ? "hist.byDevice" : "hist.byCloud")].filter(Boolean).join(" · ");
  return `<article><p class="about">${picture(h)}<span>${esc(about)}</span></p>${voice(voiceOf(h), "page", "voice")}${h.fail ? failed() : finished(h)}</article>`;
}

const failed = () =>
  `<div class="failbox">${ic("cloudoff")}<div><b>${t("hist.fail")}</b><p>${t("hist.failD")}</p></div>${btn(t("hist.retryNow"), { v: "primary", icon: "refresh", a: "none" })}</div>`;

// The font for reading follows what the text is written in, not the language of the app.
const script = (text) => (/[\u3040-\u30ff]/.test(text) ? "ja" : /[\u4e00-\u9fff]/.test(text) ? "zh" : "en");

// The words that were left out unfold in their places. Those of another text stand below it.
function finished(h) {
  const trace = h.trace || h.raw;
  const isSameText = plain(trace) === h.out;
  const hasMore = !isSameText || /\[-/.test(trace);
  const unfolded = S.hist.open && hasMore;
  const text = unfolded && isSameText ? marked(trace).replace(/<\/?ins>/g, "") : withNums(h.out, h.nums);
  const nums = h.nums.length ? `<span>${t("hist.check")} ${h.nums.map(esc).join(" ")}</span>` : "";
  const more = hasMore ? `<button type="button" class="linkb" data-act="histopen">${t(unfolded ? "hist.fold" : "hist.unfold")}</button>` : "";
  const things = [t("hist.sentRec"), where(h) && t("hist.sentWhere"), h.ctx && t("hist.sentChars", { n: h.ctx }), t("hist.sentTerms", { n: 6 })].filter(Boolean).join(t("hist.comma"));
  const sent = h.local ? `<p class="nosent">${ic("shield")}${t("hist.sentNone")}</p>` : `<p>${esc(t("hist.sentThings", { things }))}</p>`;
  return `<p class="rtext ${h.out.length > 160 ? "long" : ""}" lang="${script(h.out)}">${text}</p>${unfolded && !isSameText ? `<p class="apart">${esc(spoken(h.raw))}</p>` : ""}<p class="rmore">${more}${nums}</p><footer>${sent}</footer>`;
}

export const undoBar = () =>
  S.hist.undo ? `<div class="gone" role="status"><span>${t("hist.gone")}</span><button type="button" data-act="histundo">${t("cap.undo")}</button></div>` : "";
