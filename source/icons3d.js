  /* ======================= 3D "clay" icon set + new logo ======================= */
  const I3H = {   // [light, deep] colours of each tile
    kundli: ['#7C6CF2', '#2E1F95'], match: ['#FF7A98', '#B3194B'], palm: ['#FFB65C', '#D45A12'], panchang: ['#36CFC0', '#0B6F69'],
    tyohar: ['#FF9A4A', '#B8380B'], jaap: ['#C084FC', '#6A1FA8'], bhakti: ['#E0566A', '#6B1824'], muhurat: ['#5AB0FF', '#1E4FCF'],
    vastu: ['#58E08E', '#127A3A'], naam: ['#F786C4', '#B01866'], report: ['#F7CF6E', '#A86D12'], aiask: ['#9D7BFF', '#3F1C94'],
    ask: ['#9D7BFF', '#3F1C94'], method: ['#D19A6A', '#6E3E1C'], family: ['#4CC6FF', '#0A5E9C'], voice: ['#FF9F5A', '#BD4A0E'],
    wa: ['#3BDB7C', '#0E7A5F'], year: ['#7E8CFF', '#2C35A8'], premium: ['#FFD978', '#B07A12'], today: ['#FFC14D', '#D9651A'], temple: ['#E0566A', '#6B1824']
  };
  const I3G = {   // glyphs drawn in a 64×64 box, painted with the cream-gold gradient
    kundli: '<rect x="17" y="17" width="30" height="30" rx="3" class="gs"/><path d="M32 17L47 32L32 47L17 32Z" class="gs"/><path d="M17 17L47 47M47 17L17 47" class="gs thin"/>',
    match: '<circle cx="26" cy="33" r="10" class="gs"/><circle cx="38" cy="33" r="10" class="gs"/><path d="M32 22.5c-1.6-2.6-6-2-6 1.4 0 3 6 6 6 6s6-3 6-6c0-3.4-4.4-4-6-1.4z" class="gf"/>',
    palm: '<path class="gf" d="M28 50c-4.3-1.2-7.8-5.6-8.7-9.9l-2.1-6.6c-.5-1.8 1.3-3.3 3-2.3l3 1.8V20a2.3 2.3 0 0 1 4.7 0v9.5h.6V16.9a2.3 2.3 0 0 1 4.7 0v12.6h.7V18.5a2.3 2.3 0 0 1 4.7 0v11.6h.6v-7.9a2.3 2.3 0 0 1 4.7 0v14.8c0 7-5.2 12.5-12.2 12.5z"/><path d="M27 41c3-2 7-2 10 0" class="gd"/>',
    panchang: '<rect x="17" y="20" width="30" height="27" rx="4" class="gf"/><rect x="17" y="20" width="30" height="8" rx="4" class="gd2"/><path d="M24 16v8M40 16v8" class="gs"/><path d="M36 33.5a5.5 5.5 0 1 0 3.2 9.9 6.8 6.8 0 1 1-3.2-9.9z" class="gd2"/><circle cx="24" cy="35" r="1.8" class="gd2"/><circle cx="24" cy="41" r="1.8" class="gd2"/><circle cx="30" cy="35" r="1.8" class="gd2"/>',
    tyohar: '<path d="M16 38h32c-1 6.5-7.6 11-16 11s-15-4.5-16-11z" class="gf"/><path d="M32 16c4.5 5.5 6 9.5 6 13a6 6 0 0 1-12 0c0-3.5 1.5-7.5 6-13z" class="flame"/><path d="M32 25c1.8 2.4 2.4 4 2.4 5.3a2.4 2.4 0 0 1-4.8 0c0-1.3.6-2.9 2.4-5.3z" fill="#FFF7D6"/>',
    jaap: Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2 - Math.PI / 2 + 0.22; return `<circle cx="${(32 + Math.cos(a) * 13).toFixed(1)}" cy="${(28 + Math.sin(a) * 13).toFixed(1)}" r="3.1" class="gf"/>`; }).join('') + '<path d="M32 41v5" class="gs"/><path d="M28.5 46h7l-1.5 6h-4z" class="gf"/>',
    bhakti: '<path d="M32 12v6" class="gs thin"/><path d="M32.3 12l5.5 2-5.5 2z" class="flame"/><path d="M24 30l4-11h8l4 11z" class="gf"/><rect x="19" y="30" width="26" height="4.5" rx="1.2" class="gf"/><rect x="21" y="34.5" width="22" height="14" class="gf"/><path d="M28.5 48.5v-7a3.5 3.5 0 0 1 7 0v7z" class="gd2"/>',
    temple: '',
    muhurat: '<circle cx="32" cy="33" r="15" class="gf"/><circle cx="32" cy="33" r="11.5" class="gd2"/><path d="M32 25v8.5l5.5 3.5" class="gs"/><path d="M44 15l1.4 3.3 3.3 1.4-3.3 1.4L44 24.4l-1.4-3.3-3.3-1.4 3.3-1.4z" class="flame"/>',
    vastu: '<circle cx="32" cy="32" r="16" class="gs"/><path d="M32 15l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" class="gf"/><path d="M32 15l4 13-4 4z" class="flame"/><circle cx="32" cy="32" r="2.6" class="gd2"/>',
    naam: '<path d="M18 40c0-8 6.3-14 14-14s14 6 14 14z" class="gf"/><circle cx="32" cy="21" r="7" class="gf"/><path d="M29.5 20.5h.1M34.5 20.5h.1" class="gd"/><path d="M15 44h34" class="gs"/><path d="M44 12l1.2 2.8 2.8 1.2-2.8 1.2L44 20l-1.2-2.8-2.8-1.2 2.8-1.2z" class="flame"/>',
    report: '<path d="M21 15h17l7 7v27H21z" class="gf"/><path d="M38 15v7h7" class="gd2"/><path d="M26 42l5-6 4 3 6-8" class="gd"/><path d="M26 25h8M26 30h11" class="gd thin"/>',
    aiask: '<path d="M16 22a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H29l-8 7v-7h1a6 6 0 0 1-6-6z" class="gf"/><path d="M32 22l1.6 4 4 1.6-4 1.6L32 33.2l-1.6-4-4-1.6 4-1.6z" class="gd2"/><circle cx="41" cy="24" r="1.6" class="gd2"/><circle cx="24" cy="33" r="1.4" class="gd2"/>',
    method: '<path d="M32 22c-4-3-10-4-15-3v26c5-1 11 0 15 3 4-3 10-4 15-3V19c-5-1-11 0-15 3z" class="gf"/><path d="M32 22v26" class="gd"/><path d="M21 27c3-.3 5.5.2 7.5 1.2M21 33c3-.3 5.5.2 7.5 1.2M43 27c-3-.3-5.5.2-7.5 1.2" class="gd thin"/>',
    family: '<circle cx="23" cy="24" r="5.5" class="gf"/><circle cx="41" cy="24" r="5.5" class="gf"/><circle cx="32" cy="32" r="4.5" class="gf"/><path d="M13 46c0-6.6 4.5-11 10-11 3 0 5.5 1.2 7.3 3.2M51 46c0-6.6-4.5-11-10-11-3 0-5.5 1.2-7.3 3.2" class="gs"/><path d="M24 48c0-5 3.6-8 8-8s8 3 8 8z" class="gf"/>',
    voice: '<path d="M16 27h7l9-8v26l-9-8h-7z" class="gf"/><path d="M38 25c2.5 2 2.5 12 0 14M43 21c5 4 5 18 0 22" class="gs"/>',
    wa: '<path d="M32 15a17 17 0 0 0-14.7 25.5L15 49l8.7-2.3A17 17 0 1 0 32 15z" class="gf"/><path d="M26 25c-.8 3 1 7.8 5.2 11 3.6 2.8 7 3.4 8.6 2.2l.9-2.4-3.6-1.8-1.8 1.6c-2-.8-4.3-3-5.2-5l1.5-1.9-1.8-3.6z" class="gd2"/>',
    year: '<rect x="16" y="19" width="32" height="28" rx="4" class="gf"/><rect x="16" y="19" width="32" height="8" rx="4" class="gd2"/><path d="M23 15v8M41 15v8" class="gs"/><text x="32" y="43" text-anchor="middle" class="gt">12</text>',
    premium: '<path d="M15 25l8 7 9-13 9 13 8-7-3.5 20h-27z" class="gf"/><rect x="18.5" y="45" width="27" height="4" rx="1.5" class="gf"/><circle cx="32" cy="35" r="2.6" class="flame"/>',
    today: Array.from({ length: 8 }, (_, i) => `<rect x="30.6" y="11" width="2.8" height="7.5" rx="1.4" class="gf" transform="rotate(${i * 45} 32 32)"/>`).join('') + '<circle cx="32" cy="32" r="10" class="gf"/>'
  };
  I3G.temple = I3G.bhakti; I3G.ask = I3G.aiask;
  function I3(k, cls = '') {
    const h = I3H[k], gph = I3G[k]; if (!h || !gph) return '';
    const id = 'i3' + k;
    return `<svg class="i3 ${cls}" viewBox="0 0 64 64" aria-hidden="true"><defs>
      <radialGradient id="${id}b" cx=".3" cy=".22" r="1"><stop offset="0" stop-color="${h[0]}"/><stop offset=".95" stop-color="${h[1]}"/></radialGradient>
      <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF4"/><stop offset=".6" stop-color="#FFE7A8"/><stop offset="1" stop-color="#F2BE57"/></linearGradient>
      <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="${id}d" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.2" flood-color="${h[1]}" flood-opacity=".9"/></filter></defs>
      <rect x="4" y="6.5" width="56" height="54" rx="17" fill="${h[1]}" opacity=".55"/>
      <rect x="4" y="3" width="56" height="54" rx="17" fill="url(#${id}b)"/>
      <rect x="5" y="4" width="54" height="52" rx="16" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.2"/>
      <path d="M9 16c0-6 5-10 11-10h24c6 0 11 4 11 10v3c-14-4-32-4-46 0z" fill="url(#${id}h)"/>
      <g filter="url(#${id}d)" style="--gc:url(#${id}c);--gd:${h[1]}">${gph}</g></svg>`;
  }

  /* new logo: 3D gold sphere with Om inside a zodiac ring, a tilted orbit with a planet */
  function logo3(id, bg) {
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180;
      return `<circle cx="${(32 + Math.cos(a) * 25.6).toFixed(2)}" cy="${(32 + Math.sin(a) * 25.6).toFixed(2)}" r="${i % 3 ? 0.9 : 1.5}" fill="#FFE9A8"/>`; }).join('');
    return `<defs>
      <radialGradient id="${id}sky" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="#A12E3C"/><stop offset=".55" stop-color="#6B1824"/><stop offset="1" stop-color="#2A0A12"/></radialGradient>
      <linearGradient id="${id}ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1BC"/><stop offset=".35" stop-color="#E9B54A"/><stop offset=".7" stop-color="#9C6410"/><stop offset="1" stop-color="#F7D47A"/></linearGradient>
      <radialGradient id="${id}orb" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#FFF9DE"/><stop offset=".32" stop-color="#FFD873"/><stop offset=".72" stop-color="#E08A1E"/><stop offset="1" stop-color="#8E3A0A"/></radialGradient>
      <radialGradient id="${id}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC857" stop-opacity=".55"/><stop offset="1" stop-color="#FFC857" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}pl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E7F0FF"/><stop offset=".5" stop-color="#7FA7FF"/><stop offset="1" stop-color="#2B3F9E"/></radialGradient></defs>
      ${bg ? `<rect width="64" height="64" fill="url(#${id}sky)"/>${[[9, 11], [54, 9], [50, 54], [12, 52], [58, 33], [6, 30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? .6 : .9}" fill="#FFF3D0" opacity=".8"/>`).join('')}` : ''}
      <circle cx="32" cy="32" r="30" fill="url(#${id}glow)"/>
      <circle cx="32" cy="32" r="28" fill="none" stroke="url(#${id}ring)" stroke-width="3.2"/>
      <circle cx="32" cy="32" r="23.3" fill="none" stroke="url(#${id}ring)" stroke-width="1" opacity=".75"/>${ticks}
      <g class="orbit"><ellipse cx="32" cy="32" rx="27" ry="8.5" fill="none" stroke="#FFE3A0" stroke-width="1.3" opacity=".8" transform="rotate(-22 32 32)" stroke-dasharray="44 6"/>
      <circle cx="54.5" cy="22.6" r="3.2" fill="url(#${id}pl)"/></g>
      <circle cx="32" cy="34.2" r="14.5" fill="#3A0A12" opacity=".35"/>
      <circle cx="32" cy="32" r="14.5" fill="url(#${id}orb)"/>
      <text x="32" y="38.6" text-anchor="middle" font-family="'Tiro Devanagari Hindi',serif" font-size="19" fill="#7B1E2B">ॐ</text>
      <ellipse cx="27.5" cy="24.5" rx="7.5" ry="4.2" fill="#fff" opacity=".45"/>`;
  }
  LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true">${logo3('lg')}</svg>`;
