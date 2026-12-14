// Small line symbols keep emphasis on the city.
const paths = {
  inspect: '<circle cx="14" cy="14" r="8.9"/><path d="m20.6 20.6 6.7 6.7M14 10.3v7.4M10.3 14h7.4"/>',
  people:
    '<circle cx="12" cy="9.5" r="4.8"/><path d="M3 26.3v-1.7a7.6 7.6 0 0 1 7.6-7.6h2.8c2 0 3.6.5 5 2M24 16.6v10.6M18.7 22h10.6"/>',
  twister: '<path d="M4 6.5h24M7 10.5h18M12 14.5h13M9 18.5h12M12 22.5h6M10 26.5h3"/>',
  volcano:
    '<path d="m3 26 6-7 3-6h7.5l1.5 4 8 9ZM12.2 13l2 5 3-2 3.6 5.3M6 9q4-1 6.1 1M18 9q3-6 8-4M15 8l-1-4"/>',
  meteor:
    '<path d="M28 4 15 9.5l-7 3a8.6 8.6 0 1 0 11 12l3-6 6-14.5Z"/><circle cx="12" cy="20.5" r="4.9"/><path d="m27 5-10 10M4 9l6-3m14 21 3-5"/>',
  restore: '<path d="M7.4 24C.3 7 19 9 26.6 4 28 18 22 27 10.8 24M4 28l15-13M13.5 20v-5.4m-3.6 9 7-.5"/>',
  more: '<g stroke-width="1.7"><rect x="5" y="5" width="8" height="8" rx="1.2"/><rect x="19" y="5" width="8" height="8" rx="1.2"/><rect x="5" y="19" width="8" height="8" rx="1.2"/><path d="M23 19v8m-4-4h8"/></g>',
  tsunami: '<path d="M3 23Q7 22 11 12C16 1 29 4 29 14c-9-8-14 6-1 9M3 27q3-3 6 0t6 0 6 0 7 0M9 22q4-2 6-7"/>',
  quake: '<path d="M12 4 6 14h8l-3 5h6l-2 9L27 15h-8l5-6h-9l3-5M2 20h5m18 3h5"/>',
  atom: '<g transform="translate(16,16)"><ellipse rx="13" ry="5"/><ellipse rx="13" ry="5" transform="rotate(60)"/><ellipse rx="13" ry="5" transform="rotate(120)"/><circle r="1.2"/></g>',
  nuke: '<path d="M11 15C1 16 1 7 8 7 10 2 21 2 23 7c8 0 9 9-2 8m-9-3q4 8-1 14m9-14q-4 8 1 14M5 27h22M7 18q9 4 18 0"/>',
  aliens:
    '<ellipse cx="16" cy="15" rx="13.5" ry="4.4"/><path d="M8.3 11.4a7.9 7.9 0 0 1 15.4 0M11 22l-3 5m8-4v4m5-5 3 5M8 15h1m7 1h1m6-1h1"/>',
  storm: '<path d="M19 3 5 18h10l-2 11 14-16H17Z"/>',
  invasion: '<path d="M6 26 26 6M19 6h7v7M6 12V6h7M19 26h7v-7M6 6l6 6m8 8 6 6"/>',
};
export function illustration(key) {
  return (
    '<svg class="mini" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    paths[key] +
    '</svg>'
  );
}
