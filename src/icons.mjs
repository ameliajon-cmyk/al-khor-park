const paths = {
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  ticket: '<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M15 7v2m0 2v2m0 2v2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  leaf: '<path d="M20 3C7 3 2 8 4 15s16 8 16-12ZM3 21l12-12"/>',
  paw: '<ellipse cx="5.5" cy="9" rx="2.1" ry="2.8" transform="rotate(-25 5.5 9)"/><ellipse cx="10" cy="5" rx="2" ry="2.8"/><ellipse cx="15.5" cy="5.4" rx="2" ry="2.8" transform="rotate(12 15.5 5.4)"/><ellipse cx="19.8" cy="10" rx="2" ry="2.6" transform="rotate(25 19.8 10)"/><path d="M6 16c1.4-1.8 1.6-5.2 5.5-5.2 3.4 0 4.3 3.4 6 5.2 2.4 3.8-.7 5.5-3.6 4.3-1.4-.6-2.4-.6-4.3 0C6 21.5 4.4 19 6 16Z"/>',
  trees: '<path d="m8 3-5 7h3l-4 6h12l-4-6h3L8 3Zm0 13v5m9-15 4 6h-2l3 5h-6m1 0v4"/>',
  map: '<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zm6-2v15m8-12v15"/>',
  bird: '<path d="M3 18c4-1 7-5 8-10a4 4 0 0 1 8-.8L22 9l-3 1c-1 7-7 10-16 8Zm5-1 7-6m-3 8v2m3-3v3"/><path d="M16.6 6.9h.1"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  slide: '<path d="M2 20h5L17 8h4M5 20v-6m7-4V5l4-3 4 3v3M16 9v11m4-11v11m-4-6h4m-4 4h4"/>',
  mosque: '<path d="M3 21h18M5 20v-8h12v8M4 12c0-4 5-4 7-8 2 4 7 4 7 8m1 8V7h3v13m-12 0v-3a1.5 1.5 0 0 1 3 0v3"/>',
  theatre: '<path d="M2 4h20v15H2zm0 0c3 1 6 6 1 9m19-9c-3 1-6 6-1 9M2 21h20"/>',
  lake: '<path d="M2 17q3-3 6 0t6 0 7 0M2 21q3-3 6 0t6 0 7 0M12 14V5m0 6c0-4-6-7-7-2m7 1c1-5 7-8 8-4"/>',
  golf: '<path d="M9 19V2l8 3-8 3"/><ellipse cx="10" cy="19" rx="7" ry="2"/><circle cx="19" cy="14" r="1.5"/>',
  food: '<path d="M4 2v6c0 4 6 4 6 0V2M7 2v19m11 0V2c-4 3-5 11 0 11"/>',
  museum: '<path d="m2 8 10-6 10 6H2zm2 12h16M2 22h20M6 10v8m6-8v8m6-8v8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  card: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 10h20M5 16h3"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  car: '<path d="m3 13 2-6h14l2 6v6H3zm0 0h18M6 19v2m12-2v2m-12-5h2m8 0h2"/>'
};
export function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}
