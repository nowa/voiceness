// Window frames and desktop shells for macOS, Windows, GNOME and Hyprland.
import { appIcon, ic, mark } from "../icons.js";
import { t } from "../i18n.js";
import { S } from "../store.js";
import { esc, ib } from "../ui.js";

const lights = '<span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>';
const lightsClose = '<span class="lights only" aria-hidden="true"><i></i><i></i><i></i></span>';
const winCtl = '<span class="winctl" aria-hidden="true"><i><svg viewBox="0 0 10 10"><path d="M0 5h10"/></svg></i><i><svg viewBox="0 0 10 10"><rect x=".5" y=".5" width="9" height="9" rx="1"/></svg></i><i><svg viewBox="0 0 10 10"><path d="m0 0 10 10M10 0 0 10"/></svg></i></span>';
const gnomeX = `<span class="gx" aria-hidden="true">${ic("close")}</span>`;

export function frame(cls, { title = "", side = "", tools = "", find = "", body = "", lead = "", ours = false, only = false, ownBars = false, app = "Slack" }) {
  const p = S.platform;
  if (p === "macos") {
    const l = only ? lightsClose : lights;
    return `<div class="win mac ${cls} ${side ? "split" : ""}">${side ? `<aside class="side"><div class="side-top">${l}</div>${side}</aside>` : ""}<div class="main">${ownBars ? "" : `<header class="bar">${side ? "" : l}${lead}<h2>${title}</h2><span class="sp"></span>${tools}${find}</header>`}<div class="body">${body}</div></div></div>`;
  }
  if (p === "windows") {
    return `<div class="win fluent ${cls} ${side ? "split" : ""}"><header class="bar">${ours ? appIcon(16, "win") : ""}<span class="bar-t">${ours ? "Voiceness" : title}</span><span class="bar-c">${find}</span>${winCtl}</header><div class="cols">${side ? `<aside class="side">${side}</aside>` : ""}<div class="main"><div class="body">${ours && title ? `<div class="page-h"><h2>${title}</h2>${tools}</div>` : ""}${body}</div></div></div></div>`;
  }
  const x = S.de === "hypr" ? "" : gnomeX;
  return `<div class="win gnome ${S.de} ${cls} ${side ? "split" : ""}">${side ? `<aside class="side"><header class="bar"><h2>${ours ? "Voiceness" : app}</h2></header>${side}</aside>` : ""}<div class="main"><header class="bar">${lead}<span class="gl">${tools}</span><h2>${title}</h2><span class="gr">${ours && side ? ib("menu", t("nav.prefs"), { a: "go:prefs" }) : ""}${x}</span></header>${find ? `<div class="searchbar">${find}</div>` : ""}<div class="body">${body}</div></div></div>`;
}

const wallpaper = '<svg class="wall" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1280" height="800" class="w0"/><path class="w1" d="M0 470C220 380 380 420 620 360S1080 200 1280 260V800H0Z"/><path class="w2" d="M0 600c200-90 460-20 700-70s380-150 580-90v360H0Z"/><path class="w3" d="M0 720c260-70 520 10 760-30s360-90 520-60v170H0Z"/></svg>';

function status(m) {
  if (m.local || S.on.localAll) return "local";
  return m.ph === "rec" || m.ph === "proc" ? "rec" : "idle";
}

export function glyph(kind) {
  return `<span class="glyph ${kind}">${mark()}${kind === "local" ? ic("shield") : kind === "warn" ? "<b></b>" : ""}</span>`;
}

const clock = '<span class="clk">15:42</span>';

export function shell(m, inner, { menu = "", appName = "Slack", cls = "" } = {}) {
  const st = status(m);
  const label = { local: t("kit.gLocal"), rec: t("kit.gRec"), idle: "Voiceness" }[st];
  const extra = `<button type="button" class="extra ${S.pop === "menu" ? "open" : ""}" aria-label="${esc(label)}" title="${esc(label)}" data-act="pop:menu">${glyph(st)}</button>`;
  if (S.platform === "macos") {
    const items = { "zh-CN": ["文件", "编辑", "显示", "窗口", "帮助"], en: ["File", "Edit", "View", "Window", "Help"], ja: ["ファイル", "編集", "表示", "ウインドウ", "ヘルプ"] }[S.locale];
    return `<div class="desk">${wallpaper}<div class="menubar"><b>${esc(appName)}</b>${items.map((x) => `<span>${x}</span>`).join("")}<span class="sp"></span>${extra}${ic("wifi")}${ic("search")}${ic("sliders")}<span class="clk">${S.locale === "en" ? "Fri Dec 25" : S.locale === "ja" ? "12月25日(金)" : "12月25日 周五"} 15:42</span></div>${inner}<div class="dock" aria-hidden="true">${dock()}</div>${menu}</div>`;
  }
  if (S.platform === "windows") {
    return `<div class="desk">${wallpaper}${inner}<div class="taskbar"><span class="tb-c" aria-hidden="true"><i class="start"><b></b><b></b><b></b><b></b></i><i class="tile">${ic("search")}</i>${dock()}</span><span class="tb-r"><i class="tile sm">${ic("chevron", "up")}</i>${extra}<i class="tile sm">${st === "rec" ? ic("mic") : ic("wifi")}</i><i class="tile sm">${ic("volume")}</i><span class="clk">15:42<br>2026/12/25</span></span></div>${menu}</div>`;
  }
  if (S.de === "hypr") {
    return `<div class="desk hy">${wallpaper}<div class="waybar"><span class="ws"><b>1</b><i>2</i><i>3</i></span>${clock}<span class="wb-r">${extra}${ic("wifi")}${ic("volume")}</span></div>${inner}${menu}</div>`;
  }
  return `<div class="desk ${cls}">${wallpaper}<div class="topbar"><span class="act" aria-hidden="true"><i></i><b></b></span><span class="clk">${S.locale === "en" ? "Dec 25  15:42" : "12月25日 15:42"}</span><span class="tb-r">${st === "rec" ? `<span class="micuse">${ic("mic")}</span>` : ""}${ic("wifi")}${ic("volume")}${ic("power")}</span></div>${inner}${menu ? `<div class="gdash" aria-hidden="true">${dock()}</div>${menu}` : ""}</div>`;
}

function dock() {
  const tile = (cls, icon) => `<i class="app ${cls}">${ic(icon)}</i>`;
  return `${tile("a1", "globe")}${tile("a2 on", "chat")}${tile("a3", "mail")}${tile("a4", "code")}${tile("a5", "key")}<i class="app own">${appIcon(S.platform === "windows" ? 26 : 44, S.platform === "windows" ? "win" : "mac")}</i>`;
}

// Plain backdrop for pages where the desktop itself is not the subject.
export const backdrop = (inner) => `<div class="desk plain">${wallpaper}${inner}</div>`;
