// How the API keys come from a computer to a phone: over iCloud from a Mac to an iPhone, and as a code on the screen from any computer to any phone.
import { t } from "./i18n.js";
import { ic } from "./icons.js";
import { S } from "./store.js";
import { btn, group, row, sw } from "./ui.js";

/** Looks like a code, and says nothing. */
const SIDE = 45;
const isDark = (x, y) => {
  const corner = [[x, y], [SIDE - 1 - x, y], [x, SIDE - 1 - y]].find(([a, b]) => a < 8 && b < 8);
  if (!corner) return (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0;
  const ring = Math.max(Math.abs(corner[0] - 3), Math.abs(corner[1] - 3));
  return ring !== 2 && ring <= 3;
};
const squares = () => {
  let path = "";
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) if (isDark(x, y)) path += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg class="qr" viewBox="0 0 ${SIDE + 8} ${SIDE + 8}" role="img" aria-label="${t("ph.code")}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
};

/** On a computer, below the services. */
export const phoneGroup = () =>
  group(t("ph.title"), [
    ...(S.platform === "macos" ? [row({ title: t("ph.auto"), desc: t("ph.autoD"), right: sw(S.on.shareKeys, t("ph.auto"), "on:shareKeys") })] : []),
    row({ title: t("ph.scan"), desc: t("ph.scanD"), right: btn(t("ph.show"), { sm: true, a: "code:1" }) }),
  ]);

/** Over the settings of a computer. It goes away after a minute. */
export const codeSheet = () =>
  S.code
    ? `<div class="scrim"><div class="sheet" role="dialog" aria-label="${t("ph.scan")}"><h2>${t("ph.scan")}</h2><p class="foot">${t("ph.how")}</p>${squares()}<p class="foot">${t("ph.secret")}</p><div class="sheet-a">${btn(t("ph.done"), { v: "primary", a: "code:0" })}</div></div></div>`
    : "";

/** On an iPhone: a Mac of the same person has keys. */
export const offerCard = () =>
  S.platform === "ios" && S.offer
    ? group("", [row({ icon: "key", title: t("ph.found"), desc: "OpenAI · Fish Audio", below: `<span class="offer">${btn(t("ph.take"), { v: "primary", a: "offer" })}${btn(t("ph.refuse"), { v: "ghost", a: "offer" })}</span>` })])
    : "";

/** On a phone, beside the services. */
export const scanRow = () => row({ icon: "scan", title: t("ph.read"), desc: t("ph.where"), right: ic("right"), a: "none" });
