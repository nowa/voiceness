// Correcting a word after dictation on phones: pick a same-sounding word, say only that word again, or type it.
// Everything here is sample data. A real build gets the doubtful words and their alternatives from the shared core.
import { ic, icf } from "../icons.js";
import { t } from "../i18n.js";
import { S } from "../store.js";
import { esc, voiceprint } from "../ui.js";

// "|" separates words, "*" marks a word the recogniser was not sure about.
// alts: [word, comes from the personal dictionary]. lex: [reading, words] for the letter keys.
const D = {
  "zh-CN": {
    text: "请|*林之下|把| |*cloud| |的|接口|文档|发给|*李言|，|周四|前|确认|。",
    fixed: { 1: "林知夏", 4: "Claude", 10: "李妍" },
    alts: { 1: [["林知夏", 1], ["林芝夏"], ["林之夏"]], 4: [["Claude", 1], ["Cloud"], ["克劳德"]], 7: [["借口"], ["街口"]], 10: [["李岩"], ["李彦"], ["李燕"]], 12: [["周五"], ["周三"], ["周日"]] },
    say: { 1: "知识的知，夏天的夏", 4: "C、l、a、u、d、e", 10: "百花争妍的妍" },
    buf: "liyan",
    lex: [["linzhixia", "林知夏 林芝夏 林之夏"], ["liyan", "李妍 李岩 李彦 李燕"], ["claude", "Claude"], ["cloud", "Cloud"], ["zhousi", "周四"], ["zhouwu", "周五"], ["jiekou", "接口 借口"], ["wendang", "文档"], ["queren", "确认"], ["fagei", "发给"]],
  },
  en: {
    text: "Ask| |*Maia| |to| |send| |the| |*cloud| |API| |docs| |to| |*Shivon| |by| |Thursday|.",
    fixed: { 2: "Maya", 10: "Claude", 18: "Siobhan" },
    alts: { 2: [["Maya", 1], ["Mia"], ["Mya"]], 10: [["Claude", 1], ["Cloud"], ["clawed"]], 18: [["Shavon"], ["Siân"], ["Sharon"]], 22: [["Friday"], ["Wednesday"], ["Tuesday"]] },
    say: { 2: "M, a, y, a", 10: "C, l, a, u, d, e", 18: "S, i, o, b, h, a, n" },
    buf: "siob",
    lex: [["siobhan", "Siobhan"], ["maya", "Maya"], ["mia", "Mia"], ["claude", "Claude"], ["cloud", "cloud"], ["thursday", "Thursday"], ["friday", "Friday"], ["send", "send"], ["docs", "docs"]],
  },
  ja: {
    text: "*美崎|さん、|*cloud| |の| |API| |資料|を|*佐織|さんに|木曜|までに|送って|ください|。",
    fixed: { 0: "美咲", 2: "Claude", 10: "紗織" },
    alts: { 0: [["美咲", 1], ["岬"], ["三崎"]], 2: [["Claude", 1], ["Cloud"], ["クロード"]], 10: [["沙織"], ["早織"], ["佐緒里"]], 12: [["金曜"], ["水曜"], ["火曜"]] },
    say: { 0: "美しく咲くの美咲", 2: "C、l、a、u、d、e", 10: "糸へんの紗に織る" },
    buf: "saori",
    lex: [["misaki", "美咲 岬 三崎"], ["saori", "紗織 沙織 早織"], ["claude", "Claude"], ["cloud", "Cloud"], ["mokuyou", "木曜"], ["kinyou", "金曜"], ["shiryou", "資料"], ["okutte", "送って"]],
  },
};

const data = () => D[S.locale];
export const words = () => data().text.split("|").map((x) => ({ w: x.replace("*", ""), odd: x[0] === "*" }));
export const doubtful = () => words().map((x, i) => (x.odd ? i : -1)).filter((i) => i >= 0);

// The six moments of the journey. `map` holds the words already replaced.
export function fixSteps(typing = "") {
  const f = data().fixed;
  const [a, b, c] = doubtful();
  const one = { [a]: f[a] };
  const two = { ...one, [b]: f[b] };
  const at = (cap, fix) => ({ c: cap, ph: "fix", draft: "-", fix: { map: {}, sel: -1, mode: "", buf: "", ...fix } });
  return [
    at("c.fix.check", {}),
    at("c.fix.pick", { sel: a, mode: "pick" }),
    at("c.fix.latin", { sel: b, mode: "pick", map: one }),
    at("c.fix.say", { sel: c, mode: "say", map: two }),
    at(`c.fix.type${typing}`, { sel: c, mode: "type", map: two, buf: data().buf }),
    at("c.fix.done", { map: { ...f }, mode: "done" }),
  ];
}

const now = (m) => S.fix || m.fix;
// Where a word is typed on the system keyboard: Android, and Japanese on iOS, which the Voiceness keyboard does not type yet.
const ownKeys = () => S.platform === "android" || S.locale === "ja";
const left = (f) => doubtful().filter((i) => !(i in f.map));
// Only names and terms go to the dictionary; a changed weekday does not.
const learned = (f) => doubtful().filter((i) => f.map[i]).length;
const savedText = (f) => esc(f.forget || !learned(f) ? t("fix.changed") : t("fix.saved", { n: learned(f) }));
const word = (f, i) => f.map[i] ?? words()[i].w;
export const fixWords = (m) => ({ raw: words().map((x) => x.w).join(""), draft: words().map((_, i) => word(now(m), i)).join("") });
const tappable = (w) => /[\p{L}\p{N}]/u.test(w);

// The dictated text with every word tappable: in the text field itself and, larger, inside the keyboard.
// A keyboard cannot style text in another app's field, so doubtful words are underlined in the keyboard only.
// Android can select the word in the field; iOS only lets a keyboard move the caret.
export function fixText(m, where) {
  const f = now(m);
  const own = f.mode === "type" && ownKeys();
  const field = where === "field";
  const caret = '<i class="caret"></i>';
  const list = words();
  let out = "";
  for (let i = 0; i < list.length; i++) {
    const w = word(f, i);
    const on = f.sel === i;
    if (!tappable(list[i].w)) {
      out += esc(w);
      continue;
    }
    const cls = [on ? "on" : "", list[i].odd && !(i in f.map) && !field ? "odd" : "", i in f.map ? "new" : ""].join(" ");
    let one = `<button type="button" class="tok ${cls}" data-act="fix:pick:${i}">${esc(w)}</button>`;
    if (field && on && S.platform === "ios") one += caret;
    else if (field && on) one = own && f.buf ? `<u class="compose">${esc(f.buf)}</u>${caret}` : `<mark class="sel">${esc(w)}</mark>`;
    // Punctuation stays on the line of the word before it.
    const next = list[i + 1]?.w;
    if (next && next !== " " && !tappable(next)) {
      one = `<span class="nb">${one}${esc(next)}</span>`;
      i++;
    }
    out += one;
  }
  return out + (field && f.sel < 0 ? caret : "");
}

function choices(f) {
  const list = (data().alts[f.sel] || []).filter(([w]) => w !== word(f, f.sel));
  if (f.sel in f.map) list.push([words()[f.sel].w]);
  if (!list.length) return `<p class="fx-none">${t("fix.none")}</p>`;
  return `<div class="fx-c">${list.map(([w, own]) => `<button type="button" class="fx-w" data-act="fix:use:${esc(w)}"><b>${esc(w)}</b>${own ? `<small>${t("fix.own")}</small>` : ""}</button>`).join("")}</div>`;
}

function typed(f) {
  const hit = data().lex.filter(([r]) => f.buf && r.startsWith(f.buf)).flatMap(([, w]) => w.split(" "));
  return [...new Set([...hit.slice(0, 5), f.buf])].filter(Boolean);
}
export const firstTyped = (f) => typed(f)[0];

const tool = (icon, label, a) => `<button type="button" class="fx-t" data-act="${a}">${ic(icon)}<span>${label}</span></button>`;
const tools = () => `<div class="fx-tools">${tool("mic", t("fix.say"), "fix:say")}${tool("keyboard", t(ownKeys() ? "fix.typeOwn" : "fix.type"), "fix:type")}${tool("trash", t("fix.cut"), "fix:cut")}</div>`;
const close = () => `<button type="button" class="fx-x" aria-label="${t("fix.back")}" data-act="fix:back">${ic("close")}</button>`;

function head(f) {
  if (f.sel >= 0) return `<span class="kwhat">${esc(t(f.mode === "say" ? "fix.only" : "fix.change", { w: word(f, f.sel) }))}</span><span class="sp"></span>${f.mode === "say" ? "" : close()}`;
  const n = left(f).length;
  const what = n ? `<span class="kwhat">${t("fix.left", { n })}</span>` : `<span class="kwhat ok">${ic("check")}${savedText(f)}</span>`;
  return `${what}<span class="sp"></span>${!n && !f.forget && learned(f) ? `<button type="button" class="kroute" data-act="fix:forget">${t("fix.forget")}</button>` : `<span class="kroute">${ic("cloud")}${t("route.cloud")}</span>`}`;
}

// Letter keys inside the iOS voice keyboard. On Android the same panel stands for the person's own keyboard.
export function letters(m, own = false) {
  const f = m.fix ? now(m) : { buf: "", sel: -1 };
  const key = (c) => `<button type="button" class="k qk" data-act="fix:key:${c}">${c}</button>`;
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r) => [...r].map(key).join(""));
  const list = typed(f);
  const bar = list.length
    ? `<div class="fx-bar">${list.map((w, i) => `<button type="button" class="${i ? "" : "on"}" data-act="fix:use:${esc(w)}">${esc(w)}</button>`).join("")}</div>`
    : own ? `<div class="ktools" aria-hidden="true">${ic("grid")}${ic("smile")}${ic("doc")}${ic("gear")}${ic("mic")}</div>` : `<div class="fx-bar"><p>${t("fix.typeHint")}</p></div>`;
  const back = own ? `<button type="button" class="k fn" aria-label="${t("fix.toVoice")}" data-act="fix:back">${ic("globe")}</button>` : '<span class="k fn" aria-hidden="true">123</span>';
  return `${bar}<div class="kr">${rows[0]}</div><div class="kr in">${rows[1]}</div><div class="kr"><span class="k fn" aria-hidden="true">${ic("shift")}</span>${rows[2]}<button type="button" class="k fn" aria-label="${t("fix.del")}" data-act="fix:del">${ic("delete")}</button></div><div class="kr">${back}<button type="button" class="k space" data-act="fix:first">${t("kb.space")}</button><button type="button" class="k ret" aria-label="${t("fix.ok")}" data-act="fix:raw">${own ? ic("return") : t("fix.ok")}</button></div>`;
}

function saying(f) {
  return `<div class="kstage rec"><button type="button" class="kside" aria-label="${t("cap.cancel")}" data-act="fix:back">${ic("close")}</button><div class="kwave">${voiceprint("huge")}<small>${t("kb.listening")} · 0:02</small></div><button type="button" class="kdone" data-act="fix:said">${ic("check")}<span>${t("kb.finish")}</span></button></div><p class="fx-hint">${esc(t("fix.sayHint", { ex: data().say[f.sel] || data().say[doubtful()[2]] }))}</p>`;
}

export function fixKeyboard(m, bottom) {
  const f = now(m);
  if (f.mode === "type" && ownKeys()) return `<div class="vkb letters live">${letters(m, true)}</div>`;
  const wrap = (body, cls = "") => `<div class="vkb fixing ${S.platform} ${cls}"><div class="kstrip">${head(f)}</div>${body}${S.platform === "ios" ? `<div class="kglobe" aria-hidden="true">${ic("globe")}<span></span></div>` : ""}</div>`;
  if (f.mode === "type") return wrap(letters(m), "typing");
  if (f.mode === "say") return wrap(saying(f) + bottom);
  const text = `<div class="fx-text">${fixText(m, "kb")}</div>`;
  if (f.sel >= 0) return wrap(text + choices(f) + tools());
  const row = `<div class="fx-tools">${tool("undo", t("fix.all"), "cap:undo")}<button type="button" class="fx-mic" aria-label="${t("kb.tap")}" data-act="cap:again">${icf("mic")}</button>${tool("doc", t("cap.raw"), "pop:raw")}</div>`;
  return wrap(text + row + bottom);
}

// Beside the bubble, the same choices open as a card above the text field.
export function fixBubble(m) {
  const f = now(m);
  if (f.mode === "type" && f.sel >= 0) return "";
  if (f.mode === "say") return `<div class="bub wide"><span class="cap-dot"></span>${voiceprint()}<button type="button" class="cap-b ok" aria-label="${t("cap.finish")}" data-act="fix:said">${ic("check")}</button><button type="button" class="cap-b" aria-label="${t("cap.cancel")}" data-act="fix:back">${ic("close")}</button></div>`;
  if (f.sel >= 0) return `<div class="bub wide card"><div class="fx-h"><b>${esc(t("fix.change", { w: word(f, f.sel) }))}</b>${close()}</div>${choices(f)}${tools()}</div>`;
  const n = left(f).length;
  return `<div class="bub wide">${n ? `<button type="button" class="cap-cta" data-act="fix:pick:${left(f)[0]}">${t("fix.left", { n })}</button>` : `${ic("check")}<span class="cap-t">${savedText(f)}</span>`}${n || f.forget ? `<button type="button" class="cap-cta" data-act="cap:undo">${t("cap.undo")}</button>` : `<button type="button" class="cap-cta" data-act="fix:forget">${t("fix.forget")}</button>`}</div>`;
}

// Every tap returns the next state; the studio moves the caption to the matching step.
export function fixAct(m, v) {
  const [what, ...rest] = v.split(":");
  const arg = rest.join(":");
  const f = { ...now(m), map: { ...now(m).map } };
  const to = (x) => Object.assign(f, { buf: "" }, x);
  const own = f.mode === "type" && ownKeys();
  const put = (w) => {
    if (f.sel < 0) return to({});
    if (w === words()[f.sel].w) delete f.map[f.sel];
    else f.map[f.sel] = w;
    // The person's own keyboard stays up until they switch back.
    return to({ sel: -1, mode: own ? "type" : "" });
  };
  if (what === "pick") to({ sel: +arg, mode: "pick" });
  else if (what === "use") put(arg);
  else if (what === "cut") put("");
  else if (what === "say" || what === "type") to({ mode: what });
  else if (what === "said") put(data().fixed[f.sel] ?? word(f, f.sel));
  else if (what === "key" && f.sel >= 0) f.buf += arg;
  else if (what === "del") f.buf = f.buf.slice(0, -1);
  else if (what === "first") put(firstTyped(f) ?? word(f, f.sel));
  else if (what === "raw") put(f.buf || word(f, f.sel));
  else if (what === "back") to(f.mode === "say" || (f.mode === "type" && !own) ? { mode: "pick" } : { sel: -1, mode: "" });
  else if (what === "forget") f.forget = true;
  if (f.sel < 0 && f.mode !== "type" && !left(f).length) f.mode = "done";
  const latin = f.sel >= 0 && /^[a-z]/i.test(words()[f.sel].w) && S.locale !== "en";
  const step = f.mode === "say" ? 3 : f.mode === "type" ? 4 : f.mode === "done" ? 5 : f.sel < 0 ? 0 : latin ? 2 : 1;
  return { fix: f, step };
}
