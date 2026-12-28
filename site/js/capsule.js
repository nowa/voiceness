// The voice capsule: one dark surface, one sentence, at most two actions. Used by every desktop and by the kit page.
import { ic } from "./icons.js";
import { t } from "./i18n.js";
import { S } from "./store.js";
import { esc, marked, plain, voiceprint } from "./ui.js";

const cta = (label, a, cls = "") => `<button type="button" class="cap-cta ${cls}" data-act="${a}">${esc(label)}</button>`;
const round = (icon, label, a, cls = "") =>
  `<button type="button" class="cap-b ${cls}" aria-label="${esc(label)}" title="${esc(label)}" data-act="${a}">${ic(icon)}</button>`;

export function capsule(m, { still = false } = {}) {
  const app = t(`app.${m.app || "chat"}`);
  const lead = m.local ? `<span class="cap-shield">${ic("shield")}</span>` : '<span class="cap-dot"></span>';
  const close = round("close", t("cap.cancel"), "cap:cancel");
  const wrap = (kind, inner) => `<div class="cap ${kind} ${m.local || m.ph === "offline" ? "m-local" : ""} ${still ? "still" : ""}" role="status">${inner}</div>`;

  switch (m.ph) {
    case "rec": {
      const what =
        m.mode === "translate"
          ? `<button type="button" class="cap-t link" data-act="pop:lang" aria-expanded="${S.pop === "lang"}">${esc(t("cap.translate", { lang: S.target }))}${ic("chevron")}</button>`
          : `<span class="cap-t">${esc(m.mode === "edit" ? t("cap.edit", { n: m.n || 20 }) : t("cap.to", { app }))}</span>`;
      const where = `<span class="cap-s">${esc(m.local ? t("cap.local") : t("route.cloud"))}</span>`;
      return wrap("rec", `${lead}${voiceprint()}${what}${where}<span class="cap-time" data-sec="${m.sec || 4}">0:0${m.sec || 4}</span>${round("check", t("cap.finish"), "cap:finish", "ok")}${close}`);
    }
    case "proc":
      return wrap("proc", `<span class="cap-fill"></span>${m.local ? lead : ""}${voiceprint("scan")}<span class="cap-t">${t("cap.proc")}</span>${m.local ? `<span class="cap-s">${t("cap.local")}</span>` : ""}${close}`);
    // The text says by itself that it is there. The check drops into it, see `desktop/landing.js`.
    case "done":
      return `<div class="cap done ${still ? "still" : ""}" role="status" aria-label="${esc(t("cap.doneHere"))}"><span class="cap-ok">${ic("check")}</span></div>`;
    case "learn":
      return wrap("learn", `<span class="cap-ok">${ic("book")}</span><span class="cap-t">${esc(t("cap.learn", { term: m.good || "" }))}</span>${cta(t("cap.dict"), "opendict:1")}`);
    case "offline":
      return wrap("offline", `<span class="cap-warn">${ic("cloudoff")}</span><span class="cap-t">${t("cap.offline")}</span>${voiceprint("scan")}${close}`);
    case "clip":
      return wrap("clip", `<span class="cap-ok">${ic("copy")}</span><span class="cap-t">${t("cap.clip")}</span>${cta(t("cap.openHistory"), "go:history")}${close}`);
    case "key":
      return wrap("warn", `<span class="cap-warn">${ic("key")}</span><span class="cap-t">${t("cap.needKey")}</span>${cta(t("cap.goSet"), "prefs:models", "strong")}${close}`);
    case "quiet":
      return wrap("warn", `<span class="cap-warn">${ic("ear")}</span><span class="cap-t">${t("cap.quiet")}</span>${cta(t("cap.whisper"), "none", "strong")}${close}`);
    case "update":
      return wrap("update", `<span class="cap-ok">${ic("refresh")}</span><span class="cap-t">${t("cap.update", { v: "0.7.2" })}</span>${cta(t("cap.restart"), "none", "strong")}${close}`);
    default:
      return "";
  }
}

// The card that opens above a phone's keyboard: original words on top, final text below.
export function rawCard(m) {
  if (!m.raw) return "";
  const raw = m.mode === "edit" ? esc(m.raw) : marked(m.raw);
  return `<div class="cap-card"><h4>${t("hist.raw")}</h4><p class="raw">${raw}</p><h4>${t("hist.final")}</h4><p>${withNums(m.draft || plain(m.raw), m.nums)}</p></div>`;
}

export function withNums(text, nums = []) {
  let out = esc(text).replace(/\n/g, "<br>");
  for (const n of nums) out = out.replace(esc(n), `<span class="num">${esc(n)}</span>`);
  return out;
}

export function langMenu(langs) {
  return `<div class="cap-card menu" role="listbox">${langs
    .map((l) => `<button type="button" role="option" aria-selected="${l === S.target}" data-act="lang:${l}">${esc(l)}${l === S.target ? ic("check") : ""}</button>`)
    .join("")}</div>`;
}
