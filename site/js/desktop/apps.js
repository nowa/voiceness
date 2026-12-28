// The apps people talk into: chat, mail and a password vault. They stay neutral so Voiceness is the only guest on screen.
import { ic } from "../icons.js";
import { t } from "../i18n.js";
import { fx } from "../fixtures.js";
import { S } from "../store.js";
import { esc } from "../ui.js";
import { frame } from "./chrome.js";
import { typedHtml } from "./typing.js";

const caret = '<i class="caret"></i>';
const avatar = (n, i) => `<span class="av v${i}">${esc([...n][0])}</span>`;

export function draftHtml(m, ph) {
  if (m.kb) return typedHtml(m);
  if (m.heard) return `<span class="live-words">${esc(m.heard)}</span>${caret}`;
  if (!m.draft) return `${m.noFocus ? "" : caret}<span class="ph">${esc(ph)}</span>`;
  let h = esc(m.draft);
  if (m.bad) h = h.replace(esc(m.bad), `<mark class="sel">${esc(m.bad)}</mark>`);
  if (m.good && m.ph !== "done") return h.replace(esc(m.good), `${esc(m.good)}${caret}`);
  return h + (m.bad ? "" : caret);
}

export function chatBody(m) {
  const f = fx(S.locale);
  const c = f.chat;
  const msgs = m.ch2 ? c.m2 : c.m;
  const names = m.ch2 ? ["Hannah", "Theo"] : f.people;
  const list = msgs
    .map((x, i) => `<div class="msg">${avatar(names[i], i)}<div><b>${esc(names[i])}</b><time>15:${36 + i * 3}</time><p>${esc(x)}</p></div></div>`)
    .join("");
  return `<div class="msgs">${list}</div><div class="composer ${m.noFocus ? "" : "focus"}"><p class="draft">${draftHtml(m, m.ch2 ? c.ph2 : c.ph)}</p><div class="tools">${ic("plus")}${ic("smile")}${ic("mic")}<span class="sp"></span><span class="sendb ${m.draft ? "on" : ""}">${ic("play")}</span></div></div>`;
}

export function hostWindow(m) {
  const f = fx(S.locale);
  if (m.app === "vault") {
    const s = f.shield;
    const side = `<div class="hs">${[ic("key"), ic("lock"), ic("doc")].map((x, i) => `<span class="${i === 0 ? "on" : ""}">${x}<em style="width:${90 - i * 18}px"></em></span>`).join("")}</div>`;
    const rows = s.rows.map((r, i) => `<div class="vr"><small>${r}</small><span>${i === 1 ? "••••••••••••" : i === 0 ? "readonly_app" : "db-replica-02"}</span></div>`).join("");
    return frame("host vault", { title: "1Password", app: "1Password", side, body: `<div class="vault-b"><h3>${ic("key")}${esc(s.title)}</h3><div class="vcard">${rows}</div><small class="vl">${s.label}</small><div class="composer ${m.ph === "idle" ? "focus" : "focus"}"><p class="draft">${draftHtml(m, "")}</p></div></div>` });
  }
  if (m.app === "mail") {
    const e = f.edit;
    const T = f.tone;
    const subj = esc(m.tone ? T.subj : e.mail);
    const mid = m.tone ? draftHtml(m, "") : m.draft ? `<mark class="sel">${esc(m.draft)}</mark>` : `<mark class="sel">${esc(e.sel)}</mark>`;
    return frame("host mailw", {
      title: subj,
      body: `<div class="mail-b"><div class="mh"><small>${e.to}</small><span class="chip">${esc(e.from)}</span></div><div class="mh"><small>${e.subj}</small><span>${subj}</span></div><div class="mt"><p>${esc(e.a)}</p><p>${mid}</p>${m.tone ? "" : `<p>${esc(e.b)}</p>`}</div></div>`,
    });
  }
  if (m.app === "code") {
    const lines = ["pub struct CacheStore {", null, "    entries: HashMap<Key, Entry>,", "}", "", "impl CacheStore {", "    pub fn insert(&mut self, key: Key, entry: Entry) {", "        self.entries.insert(key, entry);", "    }", "}"];
    const side = `<div class="hs code-s"><b>src</b>${["cache.rs", "engine.rs", "lib.rs"].map((x, i) => `<span class="${i ? "" : "on"}">${ic("doc")}${x}</span>`).join("")}</div>`;
    return frame("host codew", { title: "cache.rs", app: "VS Code", side, body: `<ol class="code">${lines.map((x) => `<li>${x === null ? `    <em>${draftHtml(m, "")}</em>` : esc(x)}</li>`).join("")}</ol>` });
  }
  const c = f.chat;
  const chans = [c.ch, c.ch2, "#design", "#random"];
  const cur = m.ch2 ? 1 : 0;
  const side = `<div class="hs"><b class="wsn">Northwind</b>${chans.map((x, i) => `<span class="${i === cur ? "on" : ""}">${esc(x)}</span>`).join("")}</div>`;
  return frame("host chatw", { title: esc(chans[cur]), side, body: chatBody(m) });
}
