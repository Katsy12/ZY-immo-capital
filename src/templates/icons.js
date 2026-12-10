/* Line icons drawn for ZY IMMO. Stroke uses currentColor. */
const wrap = (d, size = 48, vb = 48) =>
  `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 ${vb} ${vb}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;

const service = {
  formation: wrap(`<path d="M13 5h15l8 8v30H13z"/><path d="M28 5v8h8"/><path d="M18 20h13M18 25h13M18 30h8"/><circle cx="31" cy="36" r="4.5"/><path d="M29.5 40.3 28.6 45l2.4-1.4 2.4 1.4-.9-4.7"/>`),
  corporate: wrap(`<path d="M6 42h36"/><path d="M9 42V19L24 9l15 10v23"/><path d="M8 19h32"/><path d="M15 23v15M21 23v15M27 23v15M33 23v15"/><path d="M12 38h24"/>`),
  tax: wrap(`<path d="M24 7v33"/><path d="M15 41h18"/><path d="M9 14h30"/><path d="M24 7a2 2 0 1 0 0 .1"/><path d="M12 14 6.5 27h11z"/><path d="M36 14l-5.5 13h11z"/><path d="M6.5 27a5.5 3 0 0 0 11 0M30.5 27a5.5 3 0 0 0 11 0"/>`),
  banking: wrap(`<rect x="6" y="11" width="36" height="26" rx="1.5"/><path d="M6 17h36"/><circle cx="17" cy="28" r="4.5"/><path d="M21.5 28H38M33 28v4M37 28v3"/>`),
  relocation: wrap(`<path d="M9 43V22a15 15 0 0 1 30 0v21"/><path d="M5 43h38"/><path d="M9 34h30"/><path d="M17 34a7 7 0 0 1 14 0"/><path d="M14 38h8M27 38h6M18 41h12"/>`),
  investment: wrap(`<path d="M6 42h36"/><path d="M10 42V25l11-9 11 9v17"/><path d="M18 42v-9h6v9"/><path d="M31 15 40 6"/><path d="M34 6h6v6"/>`),
};

const ui = {
  arrow: `<svg class="i-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`,
  chevron: `<svg class="i-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,
  check: `<svg class="i-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.2 4.2L19 7"/></svg>`,
  plus: `<svg class="i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M12 4v16"/><path d="M4 12h16"/></svg>`,
  menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path class="l1" d="M3 8h18"/><path class="l2" d="M3 16h18"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6 8.5 7 8.5-7"/></svg>`,
  telegram: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 4 3 11l6 2.2L18 7l-7 7.6.4 5.4 3.2-3.8L19 20z"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>`,
  pin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
};

/* Logo: a thin Mediterranean arch, the brand's recurring motif. */
const logoMark = `<svg class="logo-mark" width="26" height="32" viewBox="0 0 26 32" fill="none" aria-hidden="true" focusable="false"><path d="M1.5 31.5V13a11.5 11.5 0 0 1 23 0v18.5" stroke="currentColor" stroke-width="1.2"/><path d="M6 31.5V13.6a7 7 0 0 1 14 0v17.9" stroke="currentColor" stroke-width="1" opacity=".55"/><path d="M0 31.5h26" stroke="currentColor" stroke-width="1.2"/></svg>`;

/* Hero illustration: Limassol seafront seen through an arch. Used until a licensed photograph is configured. */
function heroArt() {
  const towers = [
    [92, 372, 18, 58], [114, 352, 14, 78], [132, 390, 22, 40], [158, 318, 16, 112], [178, 300, 20, 130],
    [202, 340, 12, 90], [218, 386, 30, 44], [252, 360, 14, 70], [270, 396, 40, 34], [316, 372, 16, 58],
    [336, 404, 28, 26], [368, 382, 12, 48], [384, 398, 34, 32],
  ];
  const t = towers.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('');
  let k = 0;
  const win = towers.filter(([, , , h]) => h > 70).map(([x, y, w, h]) => {
    let s = ''; for (let yy = y + 10; yy < y + h - 6; yy += 9) { k++; s += `<path d="M${x + 3} ${yy}h${w - 6}"${k % 4 === 0 ? ` class="tw" style="animation-delay:-${(k * 1.7) % 9}s"` : ''}/>`; } return s;
  }).join('');
  let sea = '';
  for (let i = 0; i < 16; i++) {
    const y = 440 + i * i * 0.8 + i * 6; const op = (0.55 - i * 0.03).toFixed(2);
    const x1 = 70 + ((i * 37) % 60); const x2 = 450 - ((i * 53) % 70);
    sea += `<path class="h-wave" style="animation-duration:${(7 + (i % 5) * 1.3).toFixed(1)}s;animation-delay:-${(i * 0.9).toFixed(1)}s" d="M${x1} ${y.toFixed(1)}H${x2}" stroke-opacity="${op}"/>`;
  }
  return `<svg class="hero-art" viewBox="0 0 520 640" role="img" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#253b56"/><stop offset=".6" stop-color="#1c2e46"/><stop offset="1" stop-color="#121f31"/></linearGradient>
<radialGradient id="hSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#B39A70" stop-opacity=".35"/><stop offset="1" stop-color="#B39A70" stop-opacity="0"/></radialGradient>
<clipPath id="hArch"><path d="M60 640V260a200 200 0 0 1 400 0v380z"/></clipPath>
</defs>
<path d="M60 640V260a200 200 0 0 1 400 0v380z" fill="url(#hSky)"/>
<g clip-path="url(#hArch)">
<g class="h-sun"><circle class="h-glow" cx="338" cy="292" r="120" fill="url(#hSun)"/>
<circle cx="338" cy="292" r="44" stroke="#B39A70" stroke-opacity=".8" fill="none"/></g>
<g fill="#16243a" stroke="#B39A70" stroke-width=".8" stroke-opacity=".9">${t}</g>
<g stroke="#B39A70" stroke-width=".5" stroke-opacity=".35">${win}</g>
<path d="M60 430H460" stroke="#B39A70" stroke-opacity=".9"/>
<g stroke="#B39A70" stroke-width=".8">${sea}</g>
<g class="h-boat" stroke="#B39A70" fill="none" stroke-linejoin="round"><path d="M0 0h34l-5 6H5z" fill="#16243a" stroke-width=".9"/><path d="M15 -1V-30L30 -3z" stroke-width=".8" fill="#B39A70" fill-opacity=".12"/><path d="M13 -4L4 -3L13 -22z" stroke-width=".7"/><path d="M2 11h30M8 15h18" stroke-opacity=".35" stroke-width=".6"/></g>
</g>
<path d="M60 640V260a200 200 0 0 1 400 0v380" fill="none" stroke="#B39A70" stroke-width="1.2"/>
<path class="h-trace" pathLength="1000" d="M60 640V260a200 200 0 0 1 400 0v380" fill="none" stroke="#E6D3AE" stroke-width="1.6" stroke-linecap="round"/>
<path d="M36 640V260a224 224 0 0 1 448 0v380" fill="none" stroke="#B39A70" stroke-opacity=".35"/>
</svg>`;
}

/* Quiet background arch for the private client section. */
const bgArch = `<svg class="bg-arch" viewBox="0 0 400 520" fill="none" aria-hidden="true" focusable="false"><path d="M20 520V200a180 180 0 0 1 360 0v320" stroke="currentColor"/><path d="M60 520V204a140 140 0 0 1 280 0v316" stroke="currentColor" opacity=".6"/><path d="M100 520V208a100 100 0 0 1 200 0v312" stroke="currentColor" opacity=".35"/></svg>`;

module.exports = { service, ui, logoMark, heroArt, bgArch };
