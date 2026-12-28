// Which language the page is in, and its words: the site's own, and the app's for what the app says.
import { setLocale, t } from "./js/i18n.js";
import { S } from "./js/store.js";
import { APP_LOCALE, LANGS, STRINGS, TAG } from "./strings.js";

let lang = "zh";

export const current = () => lang;
export const tag = () => TAG[lang];

/** Switches the page and the app's catalog together. */
export function useLanguage(id) {
  lang = LANGS.includes(id) ? id : "en";
  S.locale = APP_LOCALE[lang];
  setLocale(S.locale);
}

/** One of the site's own sentences, its holes filled from `vars`. A key it lacks shows as itself. */
export function say(key, vars = {}) {
  const text = STRINGS[lang][key] ?? key;
  return text.replace(/\{(\w+)\}/g, (hole, k) => vars[k] ?? hole);
}

/** Words the app itself shows, as the app shows them. */
export const app = (key, vars) => t(key, vars);

/**
 * Draws a piece of the app with its own code, in a language of its own if need be, and puts the page's
 * language back afterwards: the app's drawing code reads the language from the shared state.
 */
export function inLocale(locale, draw) {
  setLocale(locale);
  const before = S.locale;
  S.locale = locale;
  try {
    return draw();
  } finally {
    S.locale = before;
    setLocale(before);
  }
}
