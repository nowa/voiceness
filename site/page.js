// The page: its words in the chosen language, the bar with language and appearance, and the parts that
// the app's own code draws. The language and the appearance were already set before the first paint.
import { capsule } from "./js/capsule.js";
import { SENTENCE } from "./js/samples.js";
import { voice } from "./js/pictures/lines.js";
import { appIcon, ic } from "./js/icons.js";
import { S } from "./js/store.js";
import { esc } from "./js/ui.js";
import { mountRecord, redrawRecord } from "./record.js";
import { drawDownloads, drawReleases, ownSystem, packageOf, readReleases } from "./releases.js";
import { mountStage, redrawStage } from "./stage.js";
import { mountTyping, redrawTyping } from "./typing.js";
import { app, current, say, tag, useLanguage } from "./words.js";

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const THEMES = ["system", "light", "dark"];
const THEME_ICON = { system: "contrast", light: "sun", dark: "moon" };
const calm = root.classList.contains("calm");
const yours = ownSystem();
// The studio of the prototype asks for releases to show; the real page reads what the workflow wrote.
const RELEASES = new URLSearchParams(location.search).get("releases") === "sample" ? "sample-releases.json" : "releases.json";
let releases;

const remember = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // A private window may refuse; the choice then lasts as long as the page.
  }
};

/** Every word of the page in the current language: the site's own, and the app's where the app speaks. */
function words() {
  root.lang = tag();
  root.dataset.lang = current();
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = say(el.dataset.t)));
  document.querySelectorAll("[data-app]").forEach((el) => (el.textContent = app(el.dataset.app)));
  document.querySelectorAll("[data-t-aria]").forEach((el) => el.setAttribute("aria-label", say(el.dataset.tAria)));
  document.querySelector('meta[name="description"]').content = say("meta.description");
  $("v-record-lead").textContent = say("record.lead", { unfold: app("hist.unfold") });
  $("v-footer").innerHTML = esc(say("footer", { repo: "\u0001" })).replace("\u0001", '<a href="https://github.com/nowa/voiceness/releases">github.com/nowa/voiceness</a>');
  document.querySelectorAll("#v-lang-menu [data-lang]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.lang === current())));
  themeButton();
  hero();
  ways();
  if (releases !== undefined) downloads();
}

function hero() {
  const href = packageOf(releases, yours);
  const get = $("v-get");
  get.textContent = say(yours ? `hero.get.${yours}` : "hero.get.other");
  get.href = href || "#download";
  $("v-needs").textContent = releases && href ? say("hero.needs") : `${say("hero.soon")} · ${say("hero.needs")}`;
}

/** The two ways a voice can go, each with its capsule as the app shows it while it listens. */
function ways() {
  const cloud = capsule({ ph: "rec", app: "chat", mode: "dictate", sec: 4 });
  const local = capsule({ ph: "rec", app: "vault", mode: "dictate", sec: 3, local: true });
  $("v-sky-cloud").innerHTML = cloud;
  $("v-sky-local").innerHTML = local;
}

function downloads() {
  drawDownloads($("v-platforms"), releases, yours);
  drawReleases($("v-releases"), releases);
  hero();
}

function themeButton() {
  const choice = root.dataset.choice;
  const b = $("v-theme");
  b.innerHTML = ic(THEME_ICON[choice]);
  b.setAttribute("aria-label", say(`ui.theme.${choice}`));
  b.title = say(`ui.theme.${choice}`);
}

const dark = matchMedia("(prefers-color-scheme: dark)");
function setTheme(choice) {
  root.dataset.choice = choice;
  root.dataset.theme = choice === "system" ? (dark.matches ? "dark" : "light") : choice;
  S.theme = root.dataset.theme;
  remember("voiceness.theme", choice);
  themeButton();
}

function setLanguage(id) {
  useLanguage(id);
  remember("voiceness.lang", id);
  words();
  redrawStage();
  redrawRecord();
  redrawTyping();
}

function menus() {
  const button = $("v-lang");
  const menu = $("v-lang-menu");
  const items = () => [...menu.querySelectorAll("[role=menuitemradio]")];
  const open = (isOpen, focus = isOpen) => {
    menu.hidden = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
    if (focus) (isOpen ? items().find((b) => b.dataset.lang === current()) : button).focus();
  };
  button.addEventListener("click", () => open(menu.hidden));
  menu.querySelectorAll("[data-lang]").forEach((b) => b.insertAdjacentHTML("beforeend", ic("check")));
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    setLanguage(b.dataset.lang);
    open(false);
  });
  menu.addEventListener("keydown", (e) => {
    const all = items();
    const at = all.indexOf(document.activeElement);
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (move) {
      e.preventDefault();
      all[(at + move + all.length) % all.length].focus();
    } else if (e.key === "Escape") open(false);
    else if (e.key === "Tab") open(false, false);
  });
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !e.target.closest(".v-menu-wrap")) open(false, false);
  });
  $("v-theme").addEventListener("click", () => setTheme(THEMES[(THEMES.indexOf(root.dataset.choice) + 1) % THEMES.length]));
  dark.addEventListener("change", () => root.dataset.choice === "system" && setTheme("system"));
}

/** The bar gets its line once the page moves under it; the section in view is marked in it. */
function bar() {
  const header = document.querySelector(".v-bar");
  const onScroll = () => header.classList.toggle("v-scrolled", scrollY > 4);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const links = new Map([...document.querySelectorAll(".v-sections a")].map((a) => [a.hash.slice(1), a]));
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const link = links.get(entry.target.id);
      if (!link) continue;
      if (entry.isIntersecting) {
        links.forEach((a) => a.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      } else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => $(id) && seen.observe($(id)));
}

function icons() {
  document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = appIcon(+el.dataset.icon)));
  document.querySelectorAll("[data-glyph]").forEach((el) => el.insertAdjacentHTML("afterbegin", ic(el.dataset.glyph)));
  $("v-ridge").innerHTML = voice(SENTENCE, "hero", "voice");
}

useLanguage(root.dataset.lang);
S.platform = "macos";
S.theme = root.dataset.theme;
icons();
words();
root.classList.remove("pending");
menus();
bar();
mountStage(document, { calm });
mountRecord(document);
mountTyping(document, { calm });
readReleases(RELEASES).then((list) => {
  releases = list;
  downloads();
});
