// Everything that was dictated, the first page of the app. Until there is something it tells how to talk.
import { ic } from "../icons.js";
import { t } from "../i18n.js";
import { article, lines, tools, undoBar } from "../record.js";
import { voice } from "../pictures.js";
import { SENTENCE } from "../samples.js";
import { days, facts, headline, hours, places, rangeSeg } from "../statistics.js";
import { S, combo } from "../store.js";
import { btn, empty, esc, ib, keys, search } from "../ui.js";
import { filteredHistory } from "./pages.js";

const FILTERS = [["all", "hist.all"], ["dictate", "mode.dictate"], ["translate", "mode.translate"], ["edit", "mode.edit"]];

// On macOS each column has a bar of its own, and the window can be moved by it.
const hasColumnBars = () => S.platform === "macos";

export function welcome() {
  const how = esc(t("home.how", { key: "\u0001" })).replace("\u0001", keys(combo("dictate")));
  const way = (kind, title, detail) => `<dt>${keys(combo(kind))}</dt><dd><b>${esc(t(title))}</b><small>${esc(t(detail))}</small></dd>`;
  return {
    title: t("nav.records"),
    ownBars: hasColumnBars(),
    flush: true,
    body: `<div class="welcome">${voice(SENTENCE, "hero", "voice")}<h1 class="rtext" lang="${S.locale.slice(0, 2)}">${t("home.hero")}</h1><p>${how}</p>${btn(t("home.try"), { v: "primary big", icon: "mic", a: "go:setup-try" })}<dl>${way("dictate", "home.mDictate", "home.mDictateD")}${way("translate", "home.mTranslate", "home.mTranslateD")}${way("edit", "home.mEdit", "home.mEditD")}</dl></div>${undoBar()}`,
  };
}

function filter() {
  const options = FILTERS.map(([value, name]) => `<option value="${value}"${value === S.hist.f ? " selected" : ""}>${t(name)}</option>`).join("");
  return `<label class="ib pick ${S.hist.f === "all" ? "" : "on"}" title="${t("hist.filter")}">${ic("filter")}<select id="hist-f" aria-label="${t("hist.filter")}" data-change="histf">${options}</select></label>`;
}

// The list has the whole width. A click opens a record beside it.
export function records() {
  const list = filteredHistory().filter((h) => !S.hist.gone.includes(h.id));
  const isNarrowed = S.hist.q.trim() || S.hist.f !== "all";
  if (!list.length && !isNarrowed) return welcome();
  const read = S.hist.read ? list.find((h) => h.id === S.hist.sel) : null;
  const find = search("q-hist", t("hist.search"), S.hist.q, "hist");
  const rows = list.length ? `${lines(list, S.hist.sel)}<p class="foot">${t("hist.keep")}</p>` : empty("search", t("hist.empty"), t("hist.emptyD"));
  const only = S.hist.f === "all" ? "" : `<p class="only">${esc(t("hist.only", { mode: t(`mode.${S.hist.f}`) }))}</p>`;
  const bar = hasColumnBars() ? `<header class="cbar">${read ? "" : `<h2>${t("nav.records")}</h2><span class="sp"></span>`}${find}${filter()}</header>` : "";
  const beside = read
    ? `<div class="rdet"><header class="cbar">${ib("close", t("hist.close"), { a: "histclose" })}<span class="sp"></span><span class="tools">${tools(read)}</span>${read.fail ? "" : btn(t("hist.copy"), { v: "primary", icon: "copy", a: "none" })}</header><div class="paper">${article(read)}</div></div>`
    : "";
  return {
    title: t("nav.records"),
    ownBars: hasColumnBars(),
    flush: true,
    find: hasColumnBars() ? "" : find,
    tools: hasColumnBars() ? "" : filter(),
    body: `<div class="recs ${read ? "reading" : ""}"><div class="rlist">${bar}<div class="hscroll">${only}${rows}</div></div>${beside}</div>${undoBar()}`,
  };
}

export function statistics() {
  return {
    title: t("s.stats"),
    tools: rangeSeg(),
    body: `<div class="stat">${headline()}${days(S.platform === "linux" ? 600 : 680)}${facts()}<div class="figs">${hours()}${places()}</div></div>`,
  };
}
