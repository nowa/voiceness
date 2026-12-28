// Typing on a computer, with Voiceness chosen as the input method. The letters stand at the cursor as the system's own
// pinyin keeps them (marked text), the candidates in a small window by the cursor. Dictation stays on its key and writes
// into the same cursor. The window is drawn as each system draws its own; on Linux IBus or Fcitx5 draws it.
import { ic } from "../icons.js";
import { t } from "../i18n.js";
import { S } from "../store.js";
import { esc } from "../ui.js";
import { candidates, reading, typeSteps } from "../mobile/typingdata.js";

const os = () => S.platform;
const blank = { buf: "", draft: "", page: 0 };
export const typed = (m) => S.typing || m.kb || blank;

/** The moments of the journey, from the same sample words as the phone: no next-word row, and the voice through fn. */
export function deskTypeSteps() {
  const phone = Object.fromEntries(typeSteps().map((s) => [s.c.slice(7), s.kb]));
  const kb = (c) => ({ ...blank, buf: phone[c].buf, draft: phone[c].draft });
  return [
    { c: "c.dtype.idle", ph: "idle", kb: kb("idle") },
    { c: "c.dtype.compose", ph: "idle", kb: kb("compose") },
    { c: "c.dtype.mixed", ph: "idle", kb: kb("mixed") },
    { c: "c.dtype.own", ph: "idle", kb: kb("own") },
    { c: "c.dtype.voice", ph: "rec", sec: 3, kb: { ...blank, draft: phone.hold.draft } },
  ];
}

// A computer keeps no raw-letters candidate: Return writes the letters as they are.
const listed = (buf) => candidates(buf, true).filter((c) => !c.raw);
const pages = (buf) => Math.max(1, Math.ceil(listed(buf).length / S.cands));
const onPage = (k) => listed(k.buf).slice(k.page * S.cands, (k.page + 1) * S.cands);

/** The letters at the cursor: macOS and Linux part the syllables with spaces, Windows with apostrophes. */
function marked(buf) {
  const said = reading(buf);
  return esc(said.length ? said.join(os() === "windows" ? "'" : " ") : buf);
}

// The book of the personal dictionary. IBus shows text only; Fcitx5 has a note after a candidate, so the word says it there.
function own(c) {
  if (!c.own) return "";
  if (os() !== "linux") return `<small class="cw-own" role="img" aria-label="${t("fix.own")}">${ic("book")}</small>`;
  return S.de === "hypr" ? `<small class="cw-note">${t("fix.own")}</small>` : "";
}

function candidateWindow(k) {
  const list = onPage(k);
  const item = (c, i) =>
    `<button type="button" class="cw-c${i ? "" : " on"}" data-act="type:pick:${i}"><i>${i + 1}</i>${esc(c.w)}${own(c)}</button>`;
  const at = pages(k.buf);
  const turn = (dir, icon, can) => `<button type="button" class="cw-turn" aria-label="${t(dir < 0 ? "dtype.prev" : "dtype.next")}" data-act="type:page:${dir}"${can ? "" : " disabled"}>${ic(icon)}</button>`;
  const paging = `<span class="cw-pg">${turn(-1, "left", k.page > 0)}${turn(1, "right", k.page < at - 1)}</span>`;
  // IBus and Fcitx5 show the letters again on their first line; macOS and Windows only at the cursor.
  const head = os() === "linux" ? `<span class="cw-pre">${marked(k.buf)}</span>` : "";
  // Spans only: the window stands inside the paragraph of the text field, where a block would end that paragraph.
  return `<span class="cw ${os()} ${S.de}" role="listbox" aria-label="${t("dtype.cands")}">${head}<span class="cw-row">${list.map(item).join("")}${paging}</span></span>`;
}

/** What the text field holds: the written text, then the letters still waiting, with the candidate window over them. */
export function typedHtml(m) {
  const k = typed(m);
  const caret = '<i class="caret"></i>';
  if (!k.buf) return k.draft ? esc(k.draft) + caret : `${caret}<span class="ph">${t("dtype.ph")}</span>`;
  // Far along the line the window would run out of the field: as a real one moves to stay on screen, it then starts at the field.
  const far = [...k.draft].reduce((w, c) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(c) ? 1 : 0.55), 0) > 14;
  return `${esc(k.draft)}<span class="mk${far ? " far" : ""}">${marked(k.buf)}${caret}${candidateWindow(k)}</span>`;
}

const CN = { ",": "，", ".": "。", "?": "？", "!": "！" };

/** A key or a click returns the next state of the field. */
export function deskTypeAct(m, v) {
  const [what, ...rest] = v.split(":");
  const arg = rest.join(":");
  const k = { ...blank, ...typed(m) };
  const put = (c) => {
    if (!c) return;
    k.draft += c.w;
    k.buf = k.buf.slice(c.n);
    k.page = 0;
  };
  const first = () => onPage(k)[0];
  if (what === "key") Object.assign(k, { buf: k.buf + arg.toLowerCase(), page: 0 });
  else if (what === "pick") put(onPage(k)[+arg]);
  else if (what === "num") k.buf ? put(onPage(k)[+arg - 1]) : (k.draft += arg);
  else if (what === "space") k.buf ? put(first()) : (k.draft += " ");
  else if (what === "enter" && k.buf) Object.assign(k, { draft: k.draft + k.buf, buf: "", page: 0 });
  else if (what === "del") Object.assign(k, k.buf ? { buf: k.buf.slice(0, -1), page: 0 } : { draft: [...k.draft].slice(0, -1).join("") });
  else if (what === "esc") Object.assign(k, { buf: "", page: 0 });
  else if (what === "page" && k.buf) k.page = Math.max(0, Math.min(pages(k.buf) - 1, k.page + +arg));
  else if (what === "sym") {
    if (k.buf) put(first());
    k.draft += S.on.cnPunct ? CN[arg] || arg : arg;
  }
  return { typing: k };
}

/** The keys a computer sends to the field while the journey is open. */
export function deskTypeKey(e) {
  if (/^[a-z]$/i.test(e.key)) return `key:${e.key}`;
  if (/^[0-9]$/.test(e.key)) return `num:${e.key}`;
  if (/^[,.?!]$/.test(e.key)) return `sym:${e.key}`;
  return { Backspace: "del", " ": "space", Enter: "enter", Escape: "esc", "-": "page:-1", "=": "page:1", PageUp: "page:-1", PageDown: "page:1" }[e.key] || "";
}
