// Dictionary and scenes, and what the pages of records on computers and phones have in common. Structure is shared; toolbars, lists and controls take their look from the platform stylesheet.
import { withNums } from "../capsule.js";
import { fx } from "../fixtures.js";
import { ic } from "../icons.js";
import { t } from "../i18n.js";
import { historyItems } from "../journeys.js";
import { S, combo } from "../store.js";
import { btn, empty, esc, field, group, ib, keys, marked, pill, plain, route, row, search, seg, select, sw, voiceprint } from "../ui.js";


export function filteredHistory() {
  const q = S.hist.q.trim().toLowerCase();
  return historyItems().filter(
    (h) => (S.hist.f === "all" || h.mode === S.hist.f) && (!q || `${h.out || ""} ${plain(h.raw || "")} ${t(`app.${h.app}`)}`.toLowerCase().includes(q)),
  );
}

export function terms() {
  const f = fx(S.locale);
  if (!S.dict.items || S.dict.loc !== S.locale) Object.assign(S.dict, { items: f.terms.map((x) => [...x]), inbox: f.inbox.map((x) => [...x]), recent: [[f.learn.term, f.learn.bad]], loc: S.locale });
  const q = S.dict.q.trim().toLowerCase();
  return S.dict.items.filter((x) => (S.dict.f === "all" || (S.dict.f === "auto") === !!x[4]) && (!q || x.join(" ").toLowerCase().includes(q)));
}

/** What was just learned comes first: this is where the capsule leads to. */
export const recentGroup = (canEdit) => {
  const rows = S.dict.recent.map(([term, heard], i) =>
    // iOS does not tell a keyboard which app it is in.
    row({ icon: "book", title: esc(term), desc: [esc(t("dict.was", { heard })), S.platform === "ios" ? "" : "Slack", t("dict.now")].filter(Boolean).join(" · "), right: `${canEdit ? btn(t("dict.change"), { sm: true, v: "ghost", a: `recent:edit-${i}` }) : ""}${btn(t("cap.undo"), { sm: true, a: `recent:undo-${i}` })}` }),
  );
  return rows.length && !S.dict.q.trim() ? group(t("dict.recent"), rows, t("dict.recentD")) : "";
};

const inboxRows = () =>
  S.dict.inbox.map(([a, b], i) =>
    row({ icon: "book", title: esc(a), desc: esc(t("dict.from", { alias: b })), right: `${btn(t("dict.skip"), { sm: true, v: "ghost", a: `inbox:skip-${i}` })}${btn(t("dict.keep"), { sm: true, a: `inbox:keep-${i}` })}` }),
  );

export const inboxGroup = () => (S.dict.inbox.length && !S.dict.q.trim() ? group(t("dict.inbox"), inboxRows(), t("dict.inboxD")) : "");

export function dict() {
  const list = terms();
  const rows = list.map(
    ([w, alias, tr, n, auto]) =>
      `<div class="tr" role="row"><span role="cell"><b>${esc(w)}</b></span><span role="cell">${esc(alias) || "–"}</span><span role="cell">${esc(tr) || "–"}</span><span role="cell">${auto ? pill("auto", t("dict.auto"), "sparkles") : pill("man", t("dict.manual"))}</span><span role="cell" class="n">${n}</span></div>`,
  );
  const table = list.length
    ? `<div class="table" role="table"><div class="tr th" role="row"><span role="columnheader">${t("dict.term")}</span><span role="columnheader">${t("dict.alias")}</span><span role="columnheader">${t("dict.fixed")}</span><span></span><span role="columnheader" class="n">${t("dict.count")}</span></div>${rows.join("")}</div>`
    : empty("book", t("dict.empty"), t("dict.emptyD"));
  const f = seg([["all", t("hist.all")], ["auto", t("dict.auto")], ["manual", t("dict.manual")]], S.dict.f, "dictf");
  const title = t(S.dict.old ? "dict.edit" : "dict.new");
  const sheet = S.dict.sheet
    ? `<div class="scrim"><form class="sheet" data-form="dict" aria-label="${title}"><h2>${title}</h2>${field("d-term", { label: t("dict.term"), ph: "Longbridge NSH", v: S.dict.term, a: "dterm" })}${field("d-alias", { label: t("dict.alias"), v: S.dict.alias, a: "dalias" })}${field("d-fixed", { label: t("dict.fixed"), v: S.dict.fixed, a: "dfixed" })}<div class="sheet-a">${btn(t("dict.cancel"), { a: "sheet:0" })}${btn(t("dict.save"), { v: `primary ${S.dict.term.trim() ? "" : "off"}`, a: "dictsave" })}</div></form></div>`
    : "";
  return {
    title: t("nav.dict"),
    find: search("q-dict", t("dict.search"), S.dict.q, "dict"),
    tools: btn(t("dict.add"), { icon: "plus", a: "sheet:1", cls: "tool", v: "primary" }),
    body: `<div class="dictp">${recentGroup(true)}${inboxGroup()}<div class="hf">${f}</div>${table}</div>${sheet}`,
  };
}

const TONES = { chat: ["brief", "struct", "verbatim"], mail: ["formal", "brief", "struct"], code: ["code", "verbatim"], docs: ["struct", "formal", "verbatim"], social: ["casual", "brief", "verbatim"] };
const TONE_KEY = { brief: "sc.tBrief", formal: "sc.tFormal", code: "sc.tCode", struct: "sc.tStruct", casual: "sc.tCasual", verbatim: "sc.tVerbatim" };
const TONE_APPS = { chat: "Slack, Teams, Linear", mail: "Mail, Gmail, Outlook", code: "VS Code, Cursor, Terminal", docs: "Notion, Obsidian, Docs", social: "Telegram, WhatsApp, Discord" };

export const toneRows = () =>
  Object.keys(TONES).map((k) =>
    row({ icon: { chat: "chat", mail: "mail", code: "code", docs: "doc", social: "smile" }[k], title: t(`sc.${k}`), desc: TONE_APPS[k], right: select(`tone-${k}`, TONES[k].map((v) => [v, t(TONE_KEY[v])]), S.tones[k], `tone:${k}`, t(`sc.${k}`)) }),
  );
export const ruleRows = () =>
  [["vault", "key", "sc.rVault"], ["ssh", "code", "sc.rSsh"], ["conf", "doc", "sc.rConf"]].map(([k, i, l]) => row({ icon: i, tone: "good", title: t(l), desc: t(`${l}D`), right: sw(S.on[k], t(l), `on:${k}`) }));
export const ctxRows = () => ["cApp", "cText", "cRecent"].map((k) => row({ title: t(`sc.${k}`), right: sw(S.on[k], t(`sc.${k}`), `on:${k}`) }));

export function scenes() {
  const add = btn(t("sc.addRule"), { icon: "plus", a: "none", sm: true });
  return {
    title: t("nav.scenes"),
    body: `<div class="scenes">${group(t("sc.local"), ruleRows(), t("sc.localD")).replace("</section>", `${add}</section>`)}${group(t("sc.tone"), toneRows(), t("sc.toneD"))}${group(t("sc.ctx"), ctxRows(), t("sc.ctxD"))}</div>`,
  };
}
