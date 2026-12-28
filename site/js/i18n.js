// Trilingual lookup: t("key", vars). Missing keys return the key itself so gaps are visible.
import en from "./i18n/en.js";
import ja from "./i18n/ja.js";
import zh from "./i18n/zh.js";

export const LOCALES = { "zh-CN": zh, en, ja };
let current = zh;
/** What was asked for and is in no catalog. scripts/check-prototype.mjs wants it empty. */
export const missing = new Set();

export function setLocale(id) {
  current = LOCALES[id] || zh;
}

export function t(key, vars) {
  const raw = current[key];
  if (raw === undefined) {
    missing.add(key);
    return key;
  }
  if (!vars || typeof raw !== "string") return raw;
  // Chinese and Japanese take no space between their own characters, even around an inserted name.
  return raw.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`).replace(/([\u3040-\u9fff]) (?=[\u3040-\u9fff])/g, "$1");
}
