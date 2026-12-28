// Settings: a toolbar window on macOS, one scrolling page on Windows, a preferences dialog on GNOME.
import { t } from "../i18n.js";
import { soundsPicker } from "../sounds.js";
import { picturesPicker } from "../statistics.js";
import { LANGS } from "../fixtures.js";
import { S, combo } from "../store.js";
import { phoneGroup } from "../tophone.js";
import { btn, esc, globes, group, keys, pill, row, seg, select, sw, voiceprint } from "../ui.js";

export const PANES = [["general", "gear"], ["dictation", "mic"], ["typing", "cursor"], ["keys", "keyboard"], ["models", "waveform"], ["privacy", "shield"]];

const tog = (k, title, desc = "") => row({ title: t(title), desc: desc ? t(desc) : "", right: sw(S.on[k], t(title), `on:${k}`) });
const pick = (id, title, items, cur, a) => row({ title: t(title), right: select(id, items, cur, a, t(title)) });

export function pane(id) {
  const mac = S.platform === "macos";
  const gnome = S.platform === "linux" && S.de === "gnome"; // no tray and no floating layer there
  switch (id) {
    case "general":
      return [
        group("", [
          pick("set-lang", "set.lang", [["zh-CN", "简体中文"], ["en", "English"], ["ja", "日本語"]], S.locale, "locale"),
          row({ title: t("set.look"), right: seg([["light", t("st.light")], ["dark", t("st.dark")]], S.theme, "theme", t("set.look")) }),
        ]),
        group("", [row({ title: t("set.pictures"), desc: t("set.picturesD"), below: picturesPicker(220) })]),
        group("", [tog("login", "set.login"), ...(gnome ? [] : [tog("menubar", mac ? "set.menubar" : "set.tray"), row({ title: t("set.capsulePos"), right: seg([["bottom", t("set.posBottom")], ["cursor", t("set.posCursor")]], S.pos, "pos", t("set.capsulePos")) })])]),
      ];
    case "dictation":
      return [
        group("", [
          pick("set-mic", "set.mic", [["auto", t("set.micAuto")], ["b", "Built-in"], ["u", "USB"]], "auto", "none"),
          row({ title: t("set.level"), right: voiceprint("meter") }),
          tog("whisper", "set.whisper", "set.whisperD"),
        ]),
        ...(mac ? [group("", [tog("atCursor", "set.atCursor", "set.atCursorD"), ...(S.on.atCursor ? [tog("showWords", "set.showWords", "set.showWordsD")] : [])])] : []),
        group("", [
          row({ title: t("set.clean"), right: seg([["light", t("set.cleanLight")], ["full", t("set.cleanFull")]], S.clean, "clean", t("set.clean")) }),
          pick("set-target", "set.target", LANGS.map((l) => [l, l]), S.target, "target"),
        ]),
        group("", [row({ title: t("set.sound"), desc: t("set.soundD"), right: sw(S.on.sound, t("set.sound"), "on:sound"), below: S.on.sound ? soundsPicker() : "" }), tog("duck", "set.duck")]),
      ];
    case "typing":
      // Voiceness types Chinese when it is chosen as the input method; dictation works with any of them.
      return [
        group("", [row({ title: t("set.tSource"), desc: t(`set.tSourceD.${S.platform}`), right: btn(t(S.platform === "macos" ? "set.tSourceAdd" : "set.tSourceOpen"), { sm: true, a: "none" }) })]),
        group("", [
          row({ title: t("set.tSwitch"), right: seg([["shift", "Shift"], ["caps", "Caps Lock"], ["none", t("set.tSwitchNone")]], S.cnSwitch, "cnSwitch", t("set.tSwitch")) }),
          row({ title: t("set.tCands"), right: seg([["5", "5"], ["7", "7"], ["9", "9"]], String(S.cands), "cands", t("set.tCands")) }),
          tog("cnPunct", "set.tPunct"),
          pick("set-fuzzy", "set.fuzzy", [["off", t("set.fuzzyOff")], ["zcs", "z/zh c/ch s/sh"], ["nl", "n/l"], ["nasal", t("set.fuzzyNasal")]], "off", "none"),
        ]),
        group("", [tog("useContext", "set.tContext", "set.tContextD"), tog("learnTyped", "set.learnTyped", "set.tLearnD")], t("set.tOwn")),
      ];
    case "keys":
      return [
        group("", [row({ title: t("set.trigger"), right: seg([["tap", t("set.tap")], ["hold", t("set.hold")]], S.trigger, "trigger", t("set.trigger")) })]),
        group(
          "",
          [["set.kDictate", "dictate"], ["set.kTranslate", "translate"], ["set.kEdit", "edit"]]
            .map(([l, k]) => row({ title: t(l), right: `${keys(combo(k))}${btn(t("set.record"), { sm: true, a: "none" })}` }))
            .concat(row({ title: t("set.kCancel"), right: keys(["Esc"]) })),
          globes(t(S.platform === "macos" ? "set.conflictFn" : "set.conflict")),
        ),
      ];
    case "models":
      return [
        group(t("set.engine"), [
          row({ lead: radio(S.eng === "cloud"), title: t("set.engineCloud"), desc: t("set.engineCloudD"), right: pill("ok", t("set.keyOk"), "check"), a: "eng:cloud" }),
          row({ lead: radio(S.eng === "local"), title: t("set.engineLocal"), desc: t("set.engineLocalD"), right: pill("ok", t("set.installed"), "check"), a: "eng:local" }),
        ]),
        group("", [tog("fallback", "set.fallback"), pick("set-polish", "set.polish", [["d", "Doubao Seed"], ["o", "OpenAI"], ["l", "Ollama"]], "d", "none")]),
        `<div class="row-b">${btn(t("set.test"), { a: "none" })}${btn(t("set.manageKeys"), { a: "none" })}</div>`,
        phoneGroup(),
      ];
    default:
      return [
        group("", [tog("localAll", "set.localAll", "set.localAllD")]),
        group("", [pick("set-keep", "set.keepHist", [["0", t("set.keep0")], ["7", t("set.keep7")], ["30", t("set.keep30")], ["all", t("set.keepAll")]], S.keep, "keep")], t("hist.keep").replace(/.*/, "")),
        `<div class="row-b">${btn(t("set.clear"), { v: "danger", a: "none" })}</div>`,
      ];
  }
}

export const radio = (on) => `<span class="radio ${on ? "on" : ""}" aria-hidden="true"></span>`;

export const paneTitle = (id) => t(`set.${id}`);

export function allPanes() {
  return PANES.map(([id]) => `<section class="setsec" id="sec-${id}"><h3 class="sech">${esc(paneTitle(id))}</h3>${pane(id).join("")}</section>`).join("");
}
