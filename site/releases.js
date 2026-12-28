// The downloads and the release history. The Pages workflow writes releases.json from GitHub's releases
// each time it deploys, so the page reads only its own origin. Download links follow the file names the
// release workflow gives the packages, which the installed app looks for too.
import { ic } from "./js/icons.js";
import { esc } from "./js/ui.js";
import { current, say, tag } from "./words.js";

const REPO = "https://github.com/nowa/voiceness/releases";
// A release is tagged v<version>; semver forbids leading zeros.
const VERSION = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
export const PACKAGES = { macos: [["macos-arm64.zip", ""]], linux: [["linux-x86_64.tar.gz", "x86_64"], ["linux-aarch64.tar.gz", "aarch64"]] };
const SUMS = "SHA256SUMS.txt";
// The newest few; the link under the list leads to the rest on GitHub.
const SHOWN = 5;
// Notes in three languages start each part with one of these lines, exactly. Notes with none are Chinese.
const HEADINGS = new Map([["### 中文", "zh"], ["### English", "en"], ["### 日本語", "ja"]]);

/** Splits release notes by language: {zh, en, ja}, or {zh} when they have no headings. */
export function sections(body) {
  const parts = {};
  const rest = [];
  let lang = null;
  for (const line of body.replace(/\r\n/g, "\n").split("\n")) {
    if (HEADINGS.has(line)) parts[(lang = HEADINGS.get(line))] = [];
    else (lang ? parts[lang] : rest).push(line);
  }
  if (!lang) return { zh: rest.join("\n") };
  return Object.fromEntries(Object.entries(parts).map(([id, lines]) => [id, lines.join("\n")]));
}

// The notes use paragraphs, "- " lists and `code`; nothing else becomes markup, and the text goes in as text.
const inline = (text) => text.split("`").map((part, i) => (i % 2 ? `<code>${esc(part)}</code>` : esc(part))).join("");
function notes(text) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      const lines = chunk.split("\n");
      if (!lines[0].startsWith("- ")) return `<p>${inline(lines.join(" "))}</p>`;
      const items = [];
      for (const line of lines) {
        if (line.startsWith("- ")) items.push(line.slice(2));
        else if (items.length) items[items.length - 1] += ` ${line.trim()}`;
      }
      return `<ul>${items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
    })
    .join("");
}

/** The releases with a version tag, newest first, so 0.10.0 comes before 0.9.0. */
export function published(releases) {
  const tagged = (releases?.releases ?? []).filter((r) => VERSION.test(r.version));
  return tagged.sort((a, b) => {
    const x = VERSION.exec(a.version);
    const y = VERSION.exec(b.version);
    for (let i = 1; i <= 3; i++) if (x[i] !== y[i]) return Number(y[i]) - Number(x[i]);
    return 0;
  });
}

/** Where the package of `system` in the newest release is, or "" while nothing is released. */
export function packageOf(releases, system, which = 0) {
  const newest = published(releases)[0];
  const pack = PACKAGES[system]?.[which];
  return newest && pack ? `${REPO}/download/${newest.version}/Voiceness-${newest.version}-${pack[0]}` : "";
}

/** The visitor's own computer, as far as a browser tells: an iPad says it is a Mac, but has a touch screen. */
export function ownSystem() {
  const said = navigator.userAgentData?.platform || navigator.platform || "";
  if (/mac/i.test(said) && navigator.maxTouchPoints < 2) return "macos";
  if (/linux/i.test(said) && !/android/i.test(navigator.userAgent)) return "linux";
  return "";
}

function card(system, releases, yours) {
  const newest = published(releases)[0];
  const buttons = (PACKAGES[system] || []).map(([, arch], i) => {
    const href = packageOf(releases, system, i);
    const label = arch || say("download.get");
    return href
      ? `<a class="v-button${i ? " v-quiet" : ""}" href="${href}">${ic("download")}${esc(label)}</a>`
      : `<span class="v-button" aria-disabled="true">${esc(label)}</span>`;
  });
  const version = newest
    ? `<p class="v-version">${esc(say("download.version", { version: newest.version.slice(1) }))} · <a href="${REPO}/download/${newest.version}/${SUMS}">${esc(say("download.sums"))}</a></p>`
    : `<p class="v-version">${esc(say("download.none"))}</p>`;
  return `<div class="v-platform${yours ? " v-yours" : ""}"><h3>${esc(say(`download.${system}`))}</h3><p>${esc(say(`download.${system}D`))}</p><span></span><div><div class="v-get">${buttons.join("")}</div>${version}</div></div>`;
}

export function drawDownloads(el, releases, yours) {
  const later = `<div class="v-platform v-later"><h3>${esc(say("download.later"))}</h3><p>${esc(say("download.laterD"))}</p></div>`;
  el.innerHTML = card("macos", releases, yours === "macos") + card("linux", releases, yours === "linux") + later;
}

/** The newest releases with their notes; `releases` is null when the list could not be read. */
export function drawReleases(el, releases) {
  const more = `<a class="v-link v-more" href="${REPO}">${esc(say("releases.all"))}</a>`;
  if (releases === null) return void (el.innerHTML = `<p class="v-soon">${esc(say("releases.unreadable"))}</p>${more}`);
  const all = published(releases);
  if (!all.length) return void (el.innerHTML = `<p class="v-soon">${esc(say("releases.none"))}</p>`);
  const day = new Intl.DateTimeFormat(tag(), { dateStyle: "long" });
  el.innerHTML =
    all
      .slice(0, SHOWN)
      .map((r, i) => {
        const text = sections(r.body ?? "");
        const badge = i === 0 ? `<span class="v-badge">${esc(say("releases.latest"))}</span>` : "";
        return `<div class="v-release"><div class="v-release-head"><span class="v-release-version">${esc(r.version.slice(1))}</span><time class="v-release-date" datetime="${esc(r.date.slice(0, 10))}">${esc(day.format(new Date(r.date)))}</time>${badge}</div><div class="v-release-notes">${notes(text[current()] ?? text.zh ?? "")}</div></div>`;
      })
      .join("") + more;
}

/** releases.json as the Pages workflow wrote it, or null. */
export async function readReleases(file) {
  try {
    const answer = await fetch(file, { cache: "no-cache" });
    return answer.ok ? await answer.json() : null;
  } catch {
    return null;
  }
}
