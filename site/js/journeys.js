// Each step fixes one moment of a journey: which app is in front, what the text field holds, what the capsule says.
import { fx } from "./fixtures.js";
import { isDuo } from "./mobile/devices.js";
import { fixSteps } from "./mobile/fix.js";
import { deskTypeSteps } from "./desktop/typing.js";
import { typeSteps } from "./mobile/typingdata.js";
import { S, showsWords } from "./store.js";
import { plain, spoken } from "./ui.js";

export function steps(screen = S.screen) {
  const f = fx(S.locale);
  const out = plain(f.dictate.raw);
  const ios = S.platform === "ios";
  const android = S.platform === "android";
  const phone = ios || android;
  const start = ios ? [{ c: isDuo() ? "c.duo.start" : "c.ios.start", ph: "ready" }, { c: "c.ios.opening", ph: "opening" }] : android ? [{ c: S.input === "bubble" ? "c.android.idle" : "c.android.kbd", ph: "idle" }] : null;
  const mobileDone = android && S.input === "bubble" ? "c.android.done" : "c.m.done";
  const linux = S.platform === "linux" && S.de;
  const recCap = phone ? "c.m.rec" : linux ? `c.${linux}.rec` : "c.dictate.rec";
  const say = (desktop, mobile) => (phone ? mobile : desktop);

  const J = {
    dictate: [
      ...(start || [{ c: "c.dictate.idle", ph: "idle" }]),
      { c: recCap, ph: "rec", sec: 4 },
      { c: "c.dictate.proc", ph: "proc" },
      { c: phone ? mobileDone : linux === "gnome" ? "c.gnome.done" : "c.dictate.done", ph: "done", draft: out, fresh: true, raw: f.dictate.raw, nums: f.dictate.nums },
      ...(ios ? [{ c: "c.ios.waiting", ph: "wait", text: out }] : []),
    ],
    translate: [
      { c: "c.translate.idle", ph: phone ? "ready" : "idle", ch2: true },
      { c: "c.translate.rec", ph: "rec", sec: 6, ch2: true },
      { c: "c.translate.proc", ph: "proc", ch2: true },
      { c: "c.translate.done", ph: "done", ch2: true, draft: f.translate.out, fresh: true, raw: f.translate.raw, nums: f.translate.nums },
    ],
    tone: ["chat", "mail", "code"].map((app) => ({ c: `c.tone.${app}`, ph: "done", app, draft: f.tone[app], fresh: true, tone: true, raw: f.tone.raw })),
    learn: [
      { c: "c.learn.idle", ph: phone ? "ready" : "idle", draft: f.learn.wrong, bad: f.learn.bad },
      { c: "c.learn.edit", ph: phone ? "ready" : "idle", draft: f.learn.right, good: f.learn.term },
      { c: say("c.learn.done", "c.m.learn"), ph: "learn", draft: f.learn.right, good: f.learn.term },
      { c: "c.learn.again", ph: "done", draft: f.learn.again, fresh: true, good: f.learn.term, raw: f.learn.again },
    ],
    // Japanese is not typed on the Voiceness keyboard yet: a Japanese word is typed on the system keyboard.
    fix: phone ? fixSteps(S.input === "bubble" && android ? "Bub" : ios && S.locale !== "ja" ? "" : "Own") : [],
    type: phone ? typeSteps() : deskTypeSteps(),
    shield: [
      { c: ios ? "c.m.shieldIos" : android ? "c.m.shieldAnd" : linux === "gnome" ? "c.gnome.shield" : "c.shield.idle", ph: ios ? "off" : phone ? "ready" : "idle", app: "vault", local: true },
      { c: ios ? "c.ios.island" : say("c.shield.rec", "c.m.shieldRec"), ph: "rec", sec: 3, app: "vault", local: true },
      { c: "c.shield.proc", ph: "proc", app: "vault", local: true },
      { c: "c.shield.done", ph: "done", app: "vault", local: true, draft: f.shield.out, fresh: true, raw: f.shield.out },
    ],
    edit: [
      { c: "c.edit.idle", ph: phone ? "ready" : "idle", app: "mail", sel: true },
      { c: "c.edit.rec", ph: "rec", sec: 3, app: "mail", sel: true },
      { c: "c.edit.proc", ph: "proc", app: "mail", sel: true },
      { c: "c.edit.done", ph: "done", app: "mail", draft: f.edit.out, fresh: true, raw: f.edit.sel, nums: f.edit.nums },
    ],
    rescue: [
      { c: "c.rescue.rec", ph: "rec", sec: 5, net: false },
      { c: say("c.rescue.switch", "c.m.switch"), ph: "offline", net: false, local: true },
      { c: "c.rescue.done", ph: "done", net: false, local: true, draft: f.rescue.out, fresh: true, raw: f.rescue.out },
      { c: "c.rescue.clip", ph: "clip", net: false, local: true, noFocus: true },
    ],
  };
  if (phone) {
    J.rescue.pop(); // a phone keyboard always has a text field behind it
    J.tone.pop(); // no code editor on a phone
  }
  const mode = { translate: "translate", edit: "edit" }[screen] || "dictate";
  if (screen === "dictate" && showsWords()) {
    const said = spoken(f.dictate.raw);
    const soFar = said.slice(0, Math.ceil(said.length * 0.55));
    for (const step of J.dictate) step.heard = { rec: soFar, proc: said }[step.ph];
  }
  return (J[screen] || []).map((x) => ({ app: "chat", mode, net: true, local: false, draft: "", ...x }));
}

export const moment = () => {
  const list = steps();
  const m = list[Math.min(S.step, list.length - 1)] || { app: "chat", mode: "dictate", ph: "idle", net: true, draft: "" };
  return { ...m, local: m.local || S.on.localAll };
};

export function historyItems(loc = S.locale) {
  const f = fx(loc);
  return [
    { id: "h1", day: 0, time: "15:42", app: "chat", mode: "dictate", raw: f.dictate.raw, out: plain(f.dictate.raw), nums: f.dictate.nums, sec: 11, ctx: 86 },
    { id: "h2", day: 0, time: "15:18", app: "chat", mode: "translate", raw: f.translate.raw, out: f.translate.out, nums: f.translate.nums, sec: 8, ctx: 64, lang: "English" },
    { id: "h3", day: 0, time: "14:55", app: "mail", mode: "edit", raw: f.edit.cmd, out: f.edit.out, nums: f.edit.nums, sec: 4, ctx: 41 },
    { id: "h4", day: 0, time: "14:07", app: "chat", mode: "dictate", fail: true, sec: 19 },
    { id: "h5", day: 1, time: "18:21", app: "chat", mode: "dictate", raw: f.list.raw, out: f.list.out, nums: f.list.nums, sec: 16, ctx: 0 },
    { id: "h8", day: 1, time: "18:02", app: "chat", mode: "dictate", raw: f.learn.wrong, trace: f.learn.right.replace(f.learn.term, `[-${f.learn.bad}-]${f.learn.term}`), ai: f.learn.wrong, out: f.learn.right, fixed: f.learn.term, nums: [], sec: 6, ctx: 31 },
    { id: "h6", day: 1, time: "17:30", app: "chat", mode: "dictate", raw: f.socialRaw, out: f.social, nums: [], sec: 5, local: true },
    { id: "h7", day: 1, time: "11:02", app: "chat", mode: "dictate", raw: f.rescue.out, out: f.rescue.out, nums: [], sec: 9, local: true },
  ];
}
