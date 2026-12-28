// The downloads and the release history. The Pages workflow writes releases.json from GitHub's
// releases each time it deploys, so the page reads only its own origin. Download links follow the
// file names the release workflow gives the packages, which the installed app looks for too.

const REPO = "https://github.com/nowa/voiceness/releases";
// A release is tagged v<version>; semver forbids leading zeros.
const TAG = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const PACKAGES = [
  ["macos-arm64.zip", "download.macos"],
  ["linux-x86_64.tar.gz", "download.linux_x86_64"],
  ["linux-aarch64.tar.gz", "download.linux_aarch64"],
];
const SUMS = "SHA256SUMS.txt";
// The newest few; the link under the list leads to the rest on GitHub.
const SHOWN = 5;

// Notes in three languages start each part with one of these lines, exactly. Notes with none of
// them are taken as Chinese.
const HEADINGS = new Map([
  ["### 中文", "zh"],
  ["### English", "en"],
  ["### 日本語", "ja"],
]);

const ARROW =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Splits release notes by language: {zh, en, ja}, or {zh} when they have no headings. */
export function sections(body) {
  const parts = {};
  const rest = [];
  let current = null;
  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    if (HEADINGS.has(line)) {
      current = HEADINGS.get(line);
      parts[current] = [];
    } else if (current) {
      parts[current].push(line);
    } else {
      rest.push(line);
    }
  }
  if (!current) return { zh: rest.join("\n") };
  return Object.fromEntries(Object.entries(parts).map(([lang, lines]) => [lang, lines.join("\n")]));
}

// The notes use paragraphs, "- " lists and `code`; nothing else becomes markup, and the text
// goes in as text.
function blocks(text) {
  const out = [];
  for (const chunk of text.trim().split(/\n\s*\n/)) {
    if (!chunk.trim()) continue;
    const lines = chunk.split("\n");
    if (lines[0].startsWith("- ")) {
      const items = [];
      for (const line of lines) {
        if (line.startsWith("- ")) items.push(line.slice(2));
        else if (items.length) items[items.length - 1] += " " + line.trim();
      }
      out.push({ items });
    } else {
      out.push({ text: lines.join(" ") });
    }
  }
  return out;
}

function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text != null) el.textContent = text;
  return el;
}

function inline(el, text) {
  text.split("`").forEach((part, i) => {
    if (i % 2) el.append(make("code", null, part));
    else if (part) el.append(part);
  });
  return el;
}

function block(b) {
  if (b.text != null) return inline(make("p"), b.text);
  const ul = make("ul");
  for (const item of b.items) ul.append(inline(make("li"), item));
  return ul;
}

function link(href, text, className) {
  const a = make("a", className, text);
  a.href = href;
  return a;
}

/** The releases with a version tag, newest first, so 0.10.0 comes before 0.9.0. */
export function published(releases) {
  const tagged = (releases?.releases ?? []).filter((r) => TAG.test(r.version));
  return tagged.sort((a, b) => {
    const x = TAG.exec(a.version);
    const y = TAG.exec(b.version);
    for (let i = 1; i <= 3; i++) if (x[i] !== y[i]) return Number(y[i]) - Number(x[i]);
    return 0;
  });
}

/** Puts the packages of the newest release into `el`. Returns whether there is one. */
export function drawDownloads(el, releases, t) {
  const newest = published(releases)[0];
  if (!newest) return false;
  const tag = newest.version;
  const base = `${REPO}/download/${tag}/`;
  el.replaceChildren(make("p", "version", t("download.version").replace("{version}", tag.slice(1))));
  const row = make("div", "packages");
  for (const [ending, key] of PACKAGES) {
    const a = link(base + `Voiceness-${tag}-${ending}`, null, "button package");
    a.innerHTML = ARROW;
    a.append(t(key));
    row.append(a);
  }
  el.append(row, link(base + SUMS, t("download.sums"), "sums"));
  return true;
}

/** Puts the newest releases with their notes into `el`; `releases` is null when unreadable. */
export function drawReleases(el, releases, t, lang, locale) {
  if (releases === null) {
    el.replaceChildren(make("p", "soon", t("releases.unreadable")), link(REPO, t("releases.all") + " →", "more"));
    return;
  }
  const all = published(releases);
  if (!all.length) {
    el.replaceChildren(make("p", "soon", t("releases.none")));
    return;
  }
  const items = all.slice(0, SHOWN).map((r, i) => {
    const notes = sections(r.body ?? "");
    const item = make("article", "release");
    const head = make("header", "release-head");
    head.append(make("span", "release-version", r.version.slice(1)));
    if (i === 0) head.append(make("span", "badge", t("releases.latest")));
    const date = new Date(r.date);
    const time = make("time", "release-date", new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date));
    time.dateTime = r.date.slice(0, 10);
    head.append(time);
    item.append(head, ...blocks(notes[lang] ?? notes.zh ?? "").map(block));
    return item;
  });
  el.replaceChildren(...items, link(REPO, t("releases.all") + " →", "more"));
}
