// What dictating was good for, on every platform: one number, the days, the hours on a clock, the apps.
import { t } from "./i18n.js";
import { ic } from "./icons.js";
import { clock, days as daysPicture, figure, previews, share, smallDays } from "./pictures.js";
import { usage } from "./samples.js";
import { S } from "./store.js";
import { cards, esc, seg } from "./ui.js";

/** Narrower pictures of the days show less of them. */
const WIDE = 520;

const count = (n) => new Intl.NumberFormat(S.locale, { maximumFractionDigits: 0 }).format(n);
export function duration(ms) {
  const minutes = ms / 60_000;
  return minutes < 120 ? t("stat.minutes", { n: count(minutes) }) : t("stat.hours", { n: (minutes / 60).toFixed(minutes < 6000 ? 1 : 0) });
}
const timeOf = (hour) => new Intl.DateTimeFormat(S.locale, { hour: "numeric", minute: "2-digit" }).format(new Date(2026, 0, 1, hour));

export const rangeSeg = () => seg([["week", t("stat.week")], ["month", t("stat.month")], ["year", t("stat.year")]], S.range, "range", t("stat.range"));

const isPhone = () => S.platform === "ios" || S.platform === "android";
const section = (cls, title, how, html) => `<section class="fig ${cls}"><header><h3>${t(title)}</h3><p>${t(...how)}</p></header>${html}</section>`;

export function headline() {
  const { total, favorite } = usage(S.range);
  return `<div class="st-head"><p>${figure(count(total.words), isPhone() ? "smallDisplay" : "display")}<span>${t("stat.words")}</span></p><p>${esc(t("stat.saved", { spoken: duration(total.spokenMs), saved: duration(total.savedMs) }))}${esc(t("stat.favorite", { time: timeOf(favorite) }))}</p></div>`;
}

export function days(w) {
  const { stretches } = usage(S.range);
  const summitLabel = (hour, words) => t("stat.summit", { time: `${hour}:00`, words: count(words) });
  const { how, html } = daysPicture(stretches, { w, range: S.range, isNarrow: w < WIDE, count, summitLabel });
  return section("f-days", `stat.days.${S.pictures}.${S.range}`, how, html);
}

export function facts() {
  const { total } = usage(S.range);
  const one = (n, meaning) => `<div>${figure(n)}<span>${t(meaning)}</span></div>`;
  return `<section class="facts">${one(count(total.texts), "stat.texts")}${one(count(total.words / (total.spokenMs / 60_000)), "stat.pace")}${one("31%", "stat.onDevice")}</section>`;
}

export function hours() {
  const { hours: list, favorite } = usage(S.range);
  const html = `<div class="clock"><i>0</i><i>6</i><i>12</i><i>18</i>${clock(list, 208)}<p>${figure(`${favorite}:00`)}<span>${t("stat.mostOften")}</span></p></div>`;
  return section("f-hours", "stat.dayTitle", ["stat.dayHow"], html);
}

const ICON = { chat: "chat", mail: "mail", docs: "doc", social: "smile" };
const NAME = { chat: "Slack", mail: "app.mail", docs: "Notion", social: "Telegram" };

/** iOS does not tell a keyboard which app it types into, so there is nothing to show there. */
export function places() {
  if (S.platform === "ios") return "";
  const { places: list, total } = usage(S.range);
  const html = list.map((p) => `<div class="place"><span class="aico a-${p.app}">${ic(ICON[p.app])}</span><div><p><b>${NAME[p.app].includes(".") ? t(NAME[p.app]) : NAME[p.app]}</b><small>${t("stat.wordCount", { words: count(p.words) })}</small><em>${count((p.words / total.words) * 100)}%</em></p>${share(p.words / total.words, 300)}</div></div>`).join("");
  return section("f-places", "stat.places", [`stat.placesHow.${S.pictures}`], html);
}

/** The styles for voices and statistics, each as it looks. */
export function picturesPicker(w) {
  const { stretches, total } = usage("week");
  const all = previews(count(total.words), stretches, w).map(({ name, html }) => ({ name, title: t(`set.${name}`), html }));
  return cards({ action: "pictures", chosen: S.pictures, label: t("set.pictures"), all });
}

/** The last seven days in small. It is always in sight and leads to the page. */
export function statsCard({ w, isLarge = false, isCurrent = false, hasMore = false }) {
  const { stretches, total } = usage("week");
  const line = hasMore ? t("stat.saved", { spoken: duration(total.spokenMs), saved: duration(total.savedMs) }) : t("stat.lastDays", { spoken: duration(total.spokenMs) });
  return `<button type="button" class="stcard" data-act="go:stats"${isCurrent ? ' aria-current="page"' : ""} aria-label="${esc(`${t("s.stats")}: ${line}`)}">${smallDays(stretches, { w, isLarge })}<span>${esc(line)}${hasMore ? ic("right") : ""}</span></button>`;
}
