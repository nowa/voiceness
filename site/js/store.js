// Prototype state. Everything on screen is derived from this object.
export const PLATFORMS = ["macos", "windows", "linux", "ios", "android"];
export const NAMES = { macos: "macOS", windows: "Windows", linux: "Linux", ios: "iOS", android: "Android" };
export const JOURNEYS = ["dictate", "translate", "tone", "learn", "fix", "type", "shield", "edit", "rescue"];
export const SCREENS = ["setup", "home", "history", "stats", "dict", "scenes", "prefs", "menu", "kit"];
export const TABS = ["home", "history", "dict", "scenes"];
// A computer has no home page: "home" shows its records as they are before the first one.
export const PAGES = ["history", "dict", "scenes"];

export const S = {
  platform: "macos",
  web: false, // the studio shows the website instead of the app
  webAt: "top", // the part of the website in view
  webW: "wide", // the website at a computer's width, or "phone"
  webRel: "none", // the website with no release yet, or "sample" releases
  screen: "dictate",
  step: 1,
  playing: false,
  theme: "light",
  pictures: "lines", // how voices and numbers are drawn: or "pixels"
  sounds: "matching", // the ones of the drawing style: or "valley", "arcade", "orbit", "droplet"
  locale: "zh-CN",
  accent: "brand",
  de: "gnome",
  input: "kbd",
  pose: "phone", // how the phone is held: see mobile/devices.js
  range: "week",
  motion: "normal", // how phones move: or "slow", "reduced"
  zoom: "fit",
  notes: true,

  target: "English",
  pop: "", // open popover inside the device
  undone: false,
  fix: null, // taps made in the correction journey; null = as the step says
  typing: null, // taps made on the typing keyboard; null = as the step says
  hist: { q: "", f: "all", sel: "", read: false, open: false, gone: [], undo: "" },
  dict: { q: "", f: "all", items: null, inbox: null, recent: null, sheet: false, old: "", term: "", alias: "", fixed: "", toast: "" },
  pane: "general",
  push: "", // pushed page on phones
  setup: 0,
  mic: true,
  ax: false,
  fnFree: false, // macOS: the system no longer uses the Globe key itself
  tried: 0,
  engine: "local",
  tones: { field: "verbatim", chat: "brief", mail: "formal", code: "code", docs: "struct", social: "casual" },
  on: {
    vault: true, ssh: true, conf: true, cApp: true, cText: true, cRecent: true, login: true, menubar: true, whisper: true, sound: true,
    duck: true, fallback: true, shareKeys: true, localAll: false, haptic: true, phoneSound: false, session: false, bubble: false,
    learnTyped: true, // words typed often come first, kept on this device
    cnPunct: true, // computers: Chinese marks while typing Chinese
    useContext: true, // computers: the text before the cursor helps choose, read on this computer only
    atCursor: false, showWords: true, // macOS: the input method writes at the cursor, and shows the words while they are spoken
  },
  trigger: "tap",
  opens: "last", // phones: the side the keyboard opens on, or "voice", "type"
  cands: 7, // computers: candidates on one page of the window
  cnSwitch: "shift", // computers: the key that switches between Chinese and English, or "caps", "none"
  clean: "full",
  keep: "30",
  pos: "bottom",
  eng: "cloud",
  code: false, // a computer shows its keys as a code
  offer: true, // an iPhone has found the keys of a Mac
};

// An iOS keyboard cannot tell which app it types into, so there is no per-app tone to show there.
// Correcting inside the voice keyboard is for phones; a computer already has its keys at hand.
// Typing is the keyboard of Voiceness: Android people who keep their own keyboard beside the bubble do not see it.
const typesHere = () => !(S.platform === "android" && S.input === "bubble");
export const journeys = () => JOURNEYS.filter((id) => (id !== "tone" || S.platform !== "ios") && (id !== "fix" || isMobile()) && (id !== "type" || typesHere()));
export const isMobile = () => S.platform === "ios" || S.platform === "android";
export const showsWords = () => S.platform === "macos" && S.on.atCursor && S.on.showWords;
export const isJourney = () => JOURNEYS.includes(S.screen);

// Default shortcuts. See docs/latest/product/prototype-review.md for the conflicts each one avoids.
export function combo(kind) {
  const k = {
    macos: { dictate: ["fn"], translate: ["fn", "⇧"], edit: ["fn", "Space"] },
    windows: { dictate: ["Ctrl", "Shift", "Space"], translate: ["Ctrl", "Shift", "."], edit: ["Ctrl", "Shift", ","] },
    linux: { dictate: ["Ctrl", "Shift", "Space"], translate: ["Ctrl", "Shift", "."], edit: ["Ctrl", "Shift", ","] },
  }[S.platform];
  return k ? k[kind] : [];
}
export const comboText = (kind) => combo(kind).join(S.platform === "macos" ? " " : " + ");

export const reduceMotion = () => S.motion === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches;
