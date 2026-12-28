// Puts one desktop screen together: shell, host app, capsule, or a Voiceness window.
import { capsule, langMenu } from "../capsule.js";
import { LANGS, fx } from "../fixtures.js";
import { appIcon, ic } from "../icons.js";
import { t } from "../i18n.js";
import { moment } from "../journeys.js";
import { PAGES, S, combo, isJourney } from "../store.js";
import { codeSheet } from "../tophone.js";
import { btn, esc, keys, pill, sw } from "../ui.js";
import { hostWindow } from "./apps.js";
import { backdrop, frame, shell } from "./chrome.js";
import { dict, scenes } from "./pages.js";
import { records, statistics, welcome } from "./records.js";
import { statsCard } from "../statistics.js";
import { PANES, allPanes, pane, paneTitle } from "./settings.js";
import { setupBody } from "./setup.js";

const gnome = () => S.platform === "linux" && S.de === "gnome";
const NAV_ICON = { history: "clock", dict: "book", scenes: "shield" };

function sidebar(cur) {
  const item = (id, icon, cls = "") => `<button type="button" class="nav ${cls}" data-act="go:${id}"${(cur === "home" ? "history" : cur) === id ? ' aria-current="page"' : ""}>${ic(icon)}<span>${t(id === "history" ? "nav.records" : `nav.${id}`)}</span>${id === "dict" && fx(S.locale).inbox.length && (S.dict.inbox || [1, 2]).length ? `<em>${(S.dict.inbox || [1, 2]).length}</em>` : ""}</button>`;
  const list = PAGES.map((id) => item(id, NAV_ICON[id])).join("");
  const card = statsCard({ w: 172, isCurrent: cur === "stats" });
  return `<nav aria-label="Voiceness">${list}</nav><div class="nav-foot">${card}${S.platform === "windows" ? item("prefs", "gear") : ""}</div>`;
}

function mainWindow(cur) {
  const p = { home: welcome, history: records, stats: statistics, dict, scenes }[cur]();
  return frame(`ours ${p.flush ? "flush" : ""} p-${cur}`, { title: p.title, side: sidebar(cur), tools: p.tools || "", find: p.find || "", body: p.body, ours: true, ownBars: p.ownBars });
}

function prefs() {
  if (S.platform === "macos") {
    const tabs = `<nav class="ptabs">${PANES.map(([id, i]) => `<button type="button" data-act="pane:${id}"${S.pane === id ? ' aria-current="page"' : ""}>${ic(i)}<span>${paneTitle(id)}</span></button>`).join("")}</nav>`;
    return frame("prefs", { title: paneTitle(S.pane), body: `${tabs}<div class="pane">${pane(S.pane).join("")}</div>${codeSheet()}`, only: true });
  }
  if (S.platform === "windows") {
    const about = `<section class="setsec"><h3 class="sech">${t("set.about")}</h3><div class="group"><div class="rows"><div class="row">${appIcon(32, "win")}<span class="row-t"><b>Voiceness</b><small>${t("set.version")}</small></span><span class="row-r">${btn(t("set.check"), { a: "none" })}</span></div></div></div></section>`;
    return frame("ours p-prefs", { title: t("nav.prefs"), side: sidebar("prefs"), body: `<div class="wset">${allPanes()}${about}</div>${codeSheet()}`, ours: true });
  }
  const tabs = `<nav class="gtabs">${PANES.map(([id, i]) => `<button type="button" data-act="pane:${id}"${S.pane === id ? ' aria-current="page"' : ""}>${ic(i)}<span>${paneTitle(id)}</span></button>`).join("")}</nav>`;
  return `${mainWindow("history")}<div class="gdlg-w"><div class="gdlg" role="dialog" aria-label="${t("nav.prefs")}"><header class="bar">${tabs}<button type="button" class="gx" aria-label="${t("dict.cancel")}" data-act="go:history">${ic("close")}</button></header><div class="pane">${pane(S.pane).join("")}</div>${codeSheet()}</div></div>`;
}

export function menu(m) {
  const mac = S.platform === "macos";
  const st = m.local ? pill("shield", t("mn.shield"), "shield") : pill("ok", t("mn.ready"), "check");
  if (S.platform === "windows") {
    return `<div class="flyout"><div class="fl-h"><b>Voiceness</b>${st}</div><button type="button" class="btn primary wide" data-act="none">${ic("mic")}<span>${t("mn.start")}</span></button><div class="fl-r"><span>${t("mn.translate")}</span><span class="fl-v">${S.target}${ic("right")}</span></div><div class="fl-r"><span>${t("mn.mic")}</span><span class="fl-v">${t("set.micAuto")}${ic("right")}</span></div><div class="fl-r"><span>${t("mn.localAll")}</span>${sw(S.on.localAll, t("mn.localAll"), "on:localAll")}</div><div class="fl-f"><button type="button" class="linkb" data-act="none">${ic("copy")}${t("mn.last")}</button><button type="button" class="ib" aria-label="${t("mn.open")}" title="${t("mn.open")}" data-act="go:history">${ic("external")}</button><button type="button" class="ib" aria-label="${t("nav.prefs")}" title="${t("nav.prefs")}" data-act="go:prefs">${ic("gear")}</button></div></div>`;
  }
  const mi = (l, { k = [], sub = "", chk = null, a = "none" } = {}) => `<button type="button" role="menuitem" class="mi" data-act="${a}"><i>${chk ? ic("check") : ""}</i><span>${esc(l)}</span>${sub ? `<small>${esc(sub)}${ic("right")}</small>` : ""}${k.length ? `<kbd>${k.join("")}</kbd>` : ""}</button>`;
  if (gnome()) return `<div class="menu linm quick" role="menu">${mi(t("mn.start"))}${mi(t("mn.translate"), { sub: S.target })}${mi(t("mn.last"))}<hr>${mi(t("mn.localAll"), { chk: S.on.localAll, a: "on:localAll" })}${mi(t("mn.prefs"), { a: "go:prefs" })}<hr>${mi(t("mn.quit"))}</div>`;
  return `<div class="menu ${mac ? "macm" : "linm"}" role="menu"><div class="mst">${st}</div><hr>${mi(t("mn.start"), { k: mac ? [`${ic("globe")}fn`] : [] })}${mi(t("mn.translate"), { sub: S.target })}${mi(t("mn.last"))}<hr>${mi(t("mn.localAll"), { chk: S.on.localAll, a: "on:localAll" })}${mi(t("mn.mic"), { sub: t("set.micAuto") })}<hr>${mi(t("mn.open"), { a: "go:history" })}${mi(t("mn.prefs"), { k: mac ? ["⌘", ","] : [], a: "go:prefs" })}${mi(t("mn.update"))}<hr>${mi(t("mn.quit"), { k: mac ? ["⌘", "Q"] : [] })}</div>`;
}

function overlay(m) {
  const card = S.pop === "lang" ? langMenu(LANGS) : "";
  // GNOME takes its notification away. Nothing can fly there.
  const c = m.ph === "done" && gnome() ? "" : capsule(m);
  return c ? `<div class="capzone ${S.platform} ${S.de}">${card}${c}</div>` : "";
}

export function desktop() {
  if (isJourney()) {
    const m = { ...moment() };
    if (m.app === "mail") m.n = [...fx(S.locale).edit.sel].length;
    return { w: 1280, h: 800, html: shell(m, `<div class="hostw">${hostWindow(m)}</div>${overlay(m)}`, { menu: S.pop === "menu" ? menu(m) : "", appName: t(`app.${m.app}`) }) };
  }
  if (S.screen === "menu") {
    const m = { app: "chat", ph: "idle", draft: "" };
    return { w: 1280, h: 800, html: shell(m, `<div class="hostw">${hostWindow(m)}</div>`, { menu: menu(m), appName: "Slack", cls: gnome() ? "overview" : "" }) };
  }
  if (S.screen === "setup") return { w: 1120, h: 740, html: backdrop(frame("setupw", { title: "", body: setupBody(), only: true, ours: S.platform === "windows" })) };
  if (S.screen === "prefs") return { w: 1120, h: 740, html: backdrop(prefs()) };
  return { w: 1120, h: 740, html: backdrop(mainWindow(S.screen)) };
}

export { keys };
