// First run. Short steps; the ones that need a system setting wait for it instead of asking to press again.
import { t } from "../i18n.js";
import { appIcon, ic } from "../icons.js";
import { fx } from "../fixtures.js";
import { S, combo } from "../store.js";
import { btn, esc, globes, keys, pill, voiceprint } from "../ui.js";
import { radio } from "./settings.js";

export function setupSteps() {
  if (S.platform === "macos") return ["welcome", "mic", "ax", "fn", "engine", "try"];
  if (S.platform === "windows") return ["welcome", "mic", "engine", "try"];
  if (S.platform === "linux") return ["welcome", "mic", "keys", "engine", "try"];
  if (S.platform === "ios") return ["welcome", "mic", "ikbd", "iact", "try"];
  return ["welcome", "mic", "amode", "engine", "try"];
}

export const engineCards = () =>
  ["local", "cloud"]
    .map((k) => `<button type="button" class="opt t-${k === "local" ? "good" : "brand"} ${S.engine === k ? "on" : ""}" aria-pressed="${S.engine === k}" data-act="engine:${k}">${radio(S.engine === k)}<span>${ic(k === "local" ? "device" : "cloud")}<b>${t(k === "local" ? "set.engineLocal" : "set.engineCloud")}</b><small>${t(k === "local" ? "su.engLocalD" : "su.engCloudD")}</small></span></button>`)
    .join("");

const sysSwitch = (name) =>
  `<div class="sysset" aria-hidden="true"><div class="ss-s"><i></i><i></i><i class="on"></i><i></i></div><div class="ss-m"><div class="ss-r"><em></em><b></b></div><div class="ss-r hot">${appIcon(26, "mac")}<span>${name}</span><u class="${S.ax ? "on" : ""}"></u></div><div class="ss-r"><em></em><b></b></div></div></div>`;

export function setupStep(id) {
  const next = (l = t("su.next")) => btn(l, { v: "primary big", a: "setup:next" });
  const later = (a) => btn(t("su.later"), { v: "ghost big", a });
  const back = btn(t("su.back"), { v: "ghost big", a: "setup:back" });
  switch (id) {
    case "welcome":
      return { pic: `<div class="su-hero">${appIcon(96, S.platform === "windows" ? "win" : S.platform === "macos" ? "mac" : "")}</div>`, h: t("su.w"), p: t("su.wD"), x: `<ul class="su-l">${[["undo", "su.w1", "brand"], ["globe", "su.w2", "brand"], ["shield", "su.w3", "good"]].map(([i, k, tone]) => `<li class="t-${tone}">${ic(i)}${t(k)}</li>`).join("")}</ul>`, a: next() };
    case "mic":
      return { pic: `<div class="su-mic">${voiceprint("huge")}</div>`, h: t("su.mic"), p: t("su.micD"), x: pill("ok", t("su.micOk"), "check"), a: back + next() };
    case "ax":
      return { pic: sysSwitch("Voiceness"), h: t("su.ax"), p: t("su.axD"), x: S.ax ? pill("ok", t("su.axGranted"), "check") : `<p class="wait">${t("su.axWait")}</p>`, a: S.ax ? back + next() : back + later("setup:next") + btn(t("su.axOpen"), { v: "primary big", a: "ax" }) };
    case "fn":
      return { pic: `<div class="fnpic" aria-hidden="true"><div class="fn-k"><kbd class="fn hot">${ic("globe")}fn</kbd><kbd>⌃</kbd><kbd>⌥</kbd><kbd>⌘</kbd><kbd class="wide"></kbd></div><div class="fn-s"><span>${globes(t("su.fnSys"))}</span><b>${t(S.fnFree ? "su.fnB" : "su.fnA")}${ic("updown")}</b></div></div>`, h: t("su.fn"), p: t("su.fnD"), x: S.fnFree ? pill("ok", t("su.fnOk"), "check") : `<p class="wait">${globes(t("su.fnWait"))}</p>`, a: S.fnFree ? back + next() : back + later("setup:next") + btn(t("su.fnOpen"), { v: "primary big", a: "fnfree" }) };
    case "keys":
      return { pic: `<div class="su-keys">${keys(combo("dictate"))}</div>`, h: t("su.keys"), p: t("su.keysD"), x: "", a: back + next() };
    case "engine":
      return { pic: "", h: t("su.eng"), p: t("su.engD"), x: `<div class="opts">${engineCards()}</div>`, a: back + next() };
    default: {
      const f = fx(S.locale);
      const how = esc(t("su.tryD", { key: "\u0001" })).replace("\u0001", keys(combo("dictate")));
      return {
        pic: "", h: t("su.try"), p: how,
        x: `<blockquote>${esc(t("su.tryLine"))}</blockquote><div class="composer focus tryb"><p class="draft">${S.tried ? esc(t("su.tryOut")) : `<span class="ph">${esc(f.chat.ph)}</span>`}<i class="caret"></i></p></div>`,
        a: back + (S.tried ? btn(t("su.done"), { v: "primary big", a: "go:home" }) : later("go:home") + btn(t("mn.start"), { v: "primary big", icon: "mic", a: "try" })),
      };
    }
  }
}

export function setupBody() {
  const list = setupSteps();
  const i = Math.min(S.setup, list.length - 1);
  const s = setupStep(list[i]);
  return `<div class="setup s-${list[i]}">${s.pic ? `<div class="su-pic">${s.pic}</div>` : ""}<div class="su-t"><h1>${s.h}</h1><p>${s.p}</p>${s.x}</div><div class="su-f"><span class="dots" role="img" aria-label="${t("st.step", { n: i + 1, m: list.length })}">${list.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("")}</span><span class="sp"></span>${s.a}</div></div>`;
}
