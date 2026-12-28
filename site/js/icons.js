// One line-icon family (24 grid, round caps). Each platform only changes the stroke weight in CSS.
// The mapping to SF Symbols, Fluent, Adwaita and Material names lives in docs/latest/product/prototype-review.md.

const P = {
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  waveform: '<path d="M3 10v4M7 6v12M11 3v18M15 7v10M19 9v6"/>',
  sparkles: '<path d="M9.9 15.5A2 2 0 0 0 8.500 14.100l-6.100-1.600a.5.5 0 0 1 0-1L8.500 9.900A2 2 0 0 0 9.900 8.500l1.600-6.100a.5.5 0 0 1 1 0L14.100 8.500a2 2 0 0 0 1.400 1.400l6.100 1.600a.5.5 0 0 1 0 1l-6.100 1.600a2 2 0 0 0-1.400 1.400l-1.600 6.100a.5.5 0 0 1-1 0z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.500 14.500 0 0 0 0 20 14.500 14.500 0 0 0 0-20M2 12h20"/>',
  shield: '<path d="M20 13c0 5-3.500 7.500-7.700 9a1 1 0 0 1-.6 0C7.500 20.500 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.500-1.200 6.200-2.700a1.200 1.200 0 0 1 1.600 0C14.500 3.800 17 5 19 5a1 1 0 0 1 1 1z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  book: '<path d="M4 19.500v-15A2.500 2.500 0 0 1 6.500 2H20v20H6.500a2.500 2.500 0 0 1 0-5H20"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.700l-.4.300a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.700.7l-.2.4a2 2 0 0 0 .7 2.700l.2.1a2 2 0 0 1 1 1.700v.5a2 2 0 0 1-1 1.700l-.2.1a2 2 0 0 0-.7 2.700l.2.4a2 2 0 0 0 2.700.7l.2-.1a2 2 0 0 1 2 0l.4.300a2 2 0 0 1 1 1.700V20a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.700l.4-.300a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.700-.7l.2-.4a2 2 0 0 0-.7-2.700l-.2-.1a2 2 0 0 1-1-1.700v-.5a2 2 0 0 1 1-1.700l.2-.1a2 2 0 0 0 .7-2.700l-.2-.4a2 2 0 0 0-2.700-.7l-.2.1a2 2 0 0 1-2 0l-.4-.300a2 2 0 0 1-1-1.700V4a2 2 0 0 0-2-2z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  filter: '<path d="M3 6h18M7 12h10M10 18h4"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.300-4.300"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  edit: '<path d="M21.200 6.800a1 1 0 0 0-4-4L3.800 16.200a2 2 0 0 0-.5.8L2 21.400a.5.5 0 0 0 .6.6L7 20.700a2 2 0 0 0 .8-.5z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4c0-1.100.9-2 2-2h10a2 2 0 0 1 2 2"/>',
  trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.800 9.800 0 0 1 6.700 2.700L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.800 9.800 0 0 1-6.700-2.700L3 16M8 16H3v5"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
  moon: '<path d="M20.500 14.300A8.500 8.500 0 1 1 9.700 3.500a6.800 6.800 0 0 0 10.800 10.800Z"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  keyboard: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  shift: '<path d="M9 18v-6H5l7-7 7 7h-4v6H9z"/>',
  hidekb: '<rect width="20" height="12" x="2" y="3" rx="2"/><path d="M6 7h.01M10 7h.01M14 7h.01M18 7h.01M8 11h8M9 18l3 3 3-3"/>',
  clip: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
  updown: '<path d="m8 9 4-4 4 4M16 15l-4 4-4-4"/>',
  cloud: '<path d="M17.500 19H9a7 7 0 1 1 6.700-9h1.800a4.500 4.500 0 1 1 0 9Z"/>',
  cloudoff: '<path d="m2 2 20 20M5.800 5.800A7 7 0 0 0 9 19h8.500a4.500 4.500 0 0 0 1.300-.2M21.500 16.500A4.500 4.500 0 0 0 17.500 10h-1.800A7 7 0 0 0 10 5.100"/>',
  device: '<rect width="18" height="12" x="3" y="4" rx="2"/><path d="M2 20h20"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="3"/><path d="M11 18h2"/>',
  cursor: '<path d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1M7 22h1a4 4 0 0 0 4-4M7 2h1a4 4 0 0 1 4 4"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/>',
  delete: '<path d="M10 5a2 2 0 0 0-1.300.5l-6.400 5.700a1 1 0 0 0 0 1.500l6.400 5.800a2 2 0 0 0 1.300.5h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2ZM12 9l6 6M18 9l-6 6"/>',
  return: '<path d="M20 4v7a4 4 0 0 1-4 4H4M9 10l-5 5 5 5"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
  key: '<path d="m15.500 7.500 3 3L22 7l-3-3M21 2l-9.600 9.600"/><circle cx="7.500" cy="15.500" r="5.500"/>',
  chat: '<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22Z"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9 5.700a2 2 0 0 1-2 0L2 7"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v5h6M16 13H8M16 17H8"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  sidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  wifi: '<path d="M12 20h.01M2 8.800a15 15 0 0 1 20 0M5 12.900a10 10 0 0 1 14 0M8.500 16.400a5 5 0 0 1 7 0"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4zM15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.500 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  play: '<path d="m6 3 14 9-14 9z"/>',
  pause: '<path d="M7 4v16M17 4v16"/>',
  power: '<path d="M12 2v10M18.400 6.600a9 9 0 1 1-12.800 0"/>',
  ear: '<path d="M6 8.500a6.500 6.500 0 1 1 13 0c0 6-6 6-6 10a3.500 3.500 0 1 1-7 0M15 8.500a2.500 2.500 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.500V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.9-6-2.300L2.300 16a2 2 0 0 1 3-2.800L7 15"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.300 21a1.900 1.900 0 0 0 3.400 0"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1.500"/><rect width="7" height="7" x="14" y="3" rx="1.500"/><rect width="7" height="7" x="3" y="14" rx="1.500"/><rect width="7" height="7" x="14" y="14" rx="1.500"/>',
};

// Filled forms, used only for the selected tab on iOS and Android.
const F = {
  home: '<path fill="currentColor" d="M3 10a2 2 0 0 1 .7-1.500l7-6a2 2 0 0 1 2.600 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-4v-7a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v7H5a2 2 0 0 1-2-2z"/>',
  clock: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm1 5a1 1 0 1 0-2 0v6a1 1 0 0 0 .6.9l4 2a1 1 0 0 0 .9-1.800L13 11.400Z"/>',
  book: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M6.500 1A3.500 3.500 0 0 0 3 4.500v15A3.500 3.500 0 0 0 6.500 23H20a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1ZM5 19.500A1.500 1.500 0 0 1 6.500 18H19v3H6.500A1.500 1.500 0 0 1 5 19.500Z"/>',
  shield: '<path fill="currentColor" d="M20 13c0 5-3.500 7.500-7.700 9a1 1 0 0 1-.6 0C7.500 20.500 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.500-1.200 6.200-2.700a1.200 1.200 0 0 1 1.600 0C14.500 3.800 17 5 19 5a1 1 0 0 1 1 1z"/>',
  mic: '<path fill="currentColor" d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
};

export const iconNames = Object.keys(P);

export function ic(name, cls = "") {
  return `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ""}</svg>`;
}

export function icf(name, cls = "") {
  return `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${F[name] || P[name]}</svg>`;
}

// Product mark: three voice bars that end in a text cursor.
const MARK =
  '<path d="M13 27v10M23 19v26M33 25v14" stroke-width="5.500"/><path d="M48 19v26M42.500 15c3 0 5.500 1.300 5.500 4 0-2.700 2.500-4 5.500-4M42.500 49c3 0 5.500-1.300 5.500-4 0 2.700 2.500 4 5.500 4" stroke-width="4.500"/>';

export function mark(cls = "") {
  return `<svg class="mark ${cls}" viewBox="0 0 64 64" aria-hidden="true">${MARK}</svg>`;
}

export function appIcon(size = 48, shape = "") {
  return `<span class="appicon ${shape}" style="--s:${size}px">${mark()}</span>`;
}
