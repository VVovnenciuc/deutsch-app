// Orașul de pe ecranul Azi, desenat ca SVG pe straturi: 6 locuri, 3 stiluri (ilustrație, hârtie decupată, neon), oră și vreme.
export const CITY = { berlin: 'Berlin', hamburg: 'Hamburg', koln: 'Köln', munchen: 'München', alpi: 'Neuschwanstein', wien: 'Wien' };
export const HI = { dimineata: 'Guten Morgen!', zi: 'Guten Tag!', seara: 'Guten Abend!', noapte: 'Gute Nacht!' };
const T = {
  dimineata: {
    sky: ['#8fb4e8', '#ffd2b8', '#ffeed6'],
    mul: [1, 0.95, 0.92],
    fog: '#ffd9c4',
    sun: '#fff0c0',
    at: [322, 96],
    ink: '#2a2540',
    lit: 0,
    water: ['#e7b9ae', '#7f9cc4'],
  },
  zi: {
    sky: ['#4d9ff0', '#9fd2ff', '#e6f6ff'],
    mul: [1, 1, 1],
    fog: '#cfe8fb',
    sun: '#fff3b0',
    at: [330, 50],
    ink: '#0c2c4d',
    lit: 0,
    water: ['#8cc8ee', '#3d84c4'],
  },
  seara: {
    sky: ['#2b2a6b', '#c4588a', '#ffb072'],
    mul: [0.82, 0.66, 0.78],
    fog: '#d8708a',
    sun: '#ffd79a',
    at: [312, 128],
    ink: '#fff',
    lit: 1,
    water: ['#e58a7c', '#4a3a7c'],
  },
  noapte: {
    sky: ['#070b26', '#16215a', '#3a4590'],
    mul: [0.42, 0.46, 0.74],
    fog: '#2b3678',
    sun: '#f7f3dc',
    at: [330, 46],
    ink: '#fff',
    lit: 1,
    water: ['#2c3a80', '#101a48'],
  },
};
const hx = (h) => {
    if (h.length === 4) h = '#' + [...h.slice(1)].map((x) => x + x).join('');
    return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  },
  rgb = (a) =>
    '#' +
    a
      .map((v) =>
        Math.max(0, Math.min(255, Math.round(v)))
          .toString(16)
          .padStart(2, '0'),
      )
      .join(''),
  mix = (a, b, q) => rgb(hx(a).map((v, i) => v * (1 - q) + hx(b)[i] * q));
export function scene2d({ city, time, weather, style, done, n, from }) {
  const t = T[time],
    snow = weather === 'ninge' || weather === 'craciun',
    xmas = weather === 'craciun',
    wet = weather === 'ploua',
    neon = style === 'neon',
    paper = style === 'hartie',
    lit = t.lit || neon || wet;
  const base = paper ? { dimineata: '#c8553d', zi: '#1f6f8b', seara: '#6a2c70', noapte: '#1b2a6b' }[time] : 0;
  // D = adâncimea stratului: 0 aproape, 1 departe
  let D = 0;
  const col = (c) => {
    if (paper) return mix(base, '#ffffff', 0.1 + D * 0.66 + (hx(c).reduce((a, b) => a + b) / 765 - 0.5) * 0.2);
    const m = rgb(hx(c).map((v, i) => v * t.mul[i]));
    return mix(wet ? mix(m, '#5c6b80', 0.28) : m, t.fog, D * 0.72);
  };
  const NE = ['#5fd4ff', '#ff6fb5', '#8f8bff', '#5ff0b8', '#ffb35c'];
  const ne = (c) => {
    const v = hx(c),
      a = Math.max(...v),
      i = Math.min(...v);
    return a - i < 70 ? NE[(v[0] + v[1] * 3 + v[2] * 7) % 5] : rgb(v.map((q) => 40 + ((q - i) / (a - i)) * 215));
  };
  const P = (d, c, x = '') =>
    neon
      ? `<path d="${d}" fill="#0a0f2c" stroke="${ne(c)}" stroke-width="1.100" stroke-opacity="${1 - D * 0.55}" stroke-linejoin="round" ${x}/>`
      : `<path d="${d}" fill="${col(c)}" ${x}/>`;
  const R = (x, y, w, h, c, r = 0) =>
      P(r ? `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - r}h${-w}v${r - h}q0 ${-r} ${r} ${-r}z` : `M${x} ${y}h${w}v${h}h${-w}z`, c),
    C = (x, y, r, c, e = '') => P(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, c, e);
  const S = (d, c, w = 1.5, x = '') => `<path d="${d}" fill="none" stroke="${neon ? ne(c) : col(c)}" stroke-width="${neon ? Math.min(w, 1.2) : w}" ${x}/>`;
  const roof = (c) => (snow ? mix(c, '#ffffff', 0.82) : c);
  let wi = 0;
  const win = (x, y, w, h) => {
    wi++;
    const on = lit && wi % 5 !== 3;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".8" fill="${on ? (wi % 7 ? '#ffd873' : '#ffb45c') : neon ? '#1c2658' : paper ? mix(base, '#fff', D * 0.5) : col('#4c6480')}" ${on && wi % 6 === 0 ? 'class="tw"' : ''}/>`;
  };
  const grid = (x, y, w, h, a, b) => {
    let o = '';
    for (let i = 0; i < a; i++)
      for (let j = 0; j < b; j++)
        o += win(+(x + ((i + 0.22) * w) / a).toFixed(1), +(y + ((j + 0.2) * h) / b).toFixed(1), +((w / a) * 0.56).toFixed(1), +((h / b) * 0.55).toFixed(1));
    return o;
  };
  const house = (x, w, h, wall, rf, tim, B = 176) => {
    const y = B - h,
      m = x + w / 2,
      r = w * 0.6;
    let o = P(`M${x} ${B}V${y}L${m} ${y - r}L${x + w} ${y}V${B}z`, wall);
    if (!neon && !paper) o += `<path d="M${m} ${y - r}L${x + w} ${y}V${B}H${m}z" fill="#000" opacity=".09"/>`;
    if (tim)
      o += S(
        `M${x + 1} ${B}V${y}M${x + w - 1} ${B}V${y}M${x} ${y}h${w}M${x} ${y + h * 0.45}h${w}M${x} ${y + h * 0.45}l${w * 0.26} ${h * 0.55}M${x + w} ${y + h * 0.45}l${-w * 0.26} ${h * 0.55}M${x + w * 0.22} ${y}L${m} ${y - r * 0.5}L${x + w * 0.78} ${y}`,
        '#5a3a2b',
        1.6,
      );
    return (
      o +
      grid(x + w * 0.1, y + h * 0.04, w * 0.8, h * 0.8, w > 26 ? 3 : 2, h > 34 ? 3 : 2) +
      win(m - 2.2, y - r * 0.5, 4.4, 5) +
      P(`M${m} ${y - r - 3.5}L${x + w + 3.5} ${y + 1.5}l-2.500 2.500L${m} ${y - r + 2}L${x - 1} ${y + 4}l-2.500 -2.500z`, roof(rf)) +
      R(x + w * 0.72, y - r * 0.85, 3.6, 9, '#8a5546')
    );
  };
  const tree = (x, s, B = 176) =>
    `<g class="sway" style="transform-origin:${x}px ${B}px">` +
    S(`M${x} ${B}v${-10 * s}`, '#6a4a35', 2.6) +
    C(x, B - 17 * s, 9 * s, snow ? '#dfe9ee' : '#4c9a5c') +
    C(x - 6 * s, B - 12 * s, 6.5 * s, snow ? '#c9d8de' : '#3f8a50') +
    C(x + 6 * s, B - 12.5 * s, 6 * s, snow ? '#eef4f7' : '#5fae6b') +
    '</g>';
  const fir = (x, s, B = 176) => {
    let o = R(x - 1.2 * s, B - 5 * s, 2.4 * s, 5 * s, '#5b4030');
    for (let i = 0; i < 3; i++) {
      const w = (10 - i * 2.4) * s,
        y = B - 4 * s - i * 8 * s;
      o += P(
        `M${x - w} ${y}L${x} ${y - 13 * s}L${x + w} ${y}q${-w} ${-3 * s} ${-2 * w} 0z`,
        snow ? ['#a9c4c4', '#c9dcdc', '#eef5f5'][i] : ['#1f5c46', '#28705a', '#35866a'][i],
      );
    }
    return o;
  };
  const hill = (y, a, c, k) => {
    let d = `M0 230V${y}`;
    for (let i = 1; i <= 8; i++) d += `Q${i * 50 - 25} ${y + a * Math.sin(i * 1.7 + k)} ${i * 50} ${y + a * 0.5 * Math.sin(i * 1.1 + k)}`;
    return P(d + 'V230z', c);
  };
  const alps = (y, s, c) => {
    let o = '';
    [
      [20, 58],
      [78, 86],
      [140, 62],
      [196, 98],
      [258, 70],
      [318, 92],
      [382, 64],
    ].forEach(([x, h], i) => {
      h *= s;
      const w = h * 0.95;
      o +=
        P(`M${x - w} ${y}L${x - w * 0.3} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}L${x + w} ${y}z`, c) +
        P(
          `M${x - w * 0.3} ${y - h * 0.72}L${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}l${-w * 0.13} ${-h * 0.02}l${-w * 0.1} ${h * 0.09}l${-w * 0.12} ${-h * 0.1}l${-w * 0.12} ${h * 0.08}z`,
          '#ffffff',
        );
      if (!neon && !paper) o += `<path d="M${x} ${y - h}L${x + w * 0.34} ${y - h * 0.62}L${x + w} ${y}H${x + w * 0.1}z" fill="#1a2550" opacity=".13"/>`;
    });
    return o;
  };
  const water = (y, h) =>
    `<rect y="${y}" width="400" height="${h}" fill="${neon ? '#0a1236' : paper ? mix(base, '#fff', 0.2) : 'url(#wa)'}"/>` +
    Array.from(
      { length: 16 },
      (_, i) =>
        `<path class="wv" style="animation-delay:-${i * 0.7}s" d="M${(i * 67) % 380} ${y + 4 + ((i * 11) % (h - 5))}q7 -2.500 14 0t14 0" fill="none" stroke="${lit ? '#ffd9a0' : '#fff'}" stroke-width="1" opacity=".55"/>`,
    ).join('');
  const boat = (y, c, cl) =>
    `<g class="${cl}"><g class="bob">` +
    P(`M0 ${y}h58l-7 10H8z`, c) +
    R(12, y - 9, 30, 9, '#fff', 2) +
    grid(13, y - 8, 28, 7, 5, 1) +
    R(20, y - 15, 9, 6, '#fff', 1) +
    S(`M46 ${y}v-20`, '#fff', 1.3) +
    P(`M46 ${y - 20}h9v2h-9zM46 ${y - 18}h9v2h-9zM46 ${y - 16}h9v2h-9z`, '#d22') +
    '</g></g>';
  const W = {
    berlin() {
      D = 0.75;
      let far = '';
      for (let i = 0; i < 17; i++) far += R(i * 25 - 6, 176 - 26 - ((i * 37) % 30), 22, 60, '#8fa3bd');
      D = 0.3;
      let mid =
        P('M283 176l5 -112h4l5 112z', '#dfe4ea') +
        C(290, 60, 12, '#c3ccd8') +
        grid(280, 55, 20, 7, 6, 1) +
        S('M279 60h22', '#f5f7fa', 2) +
        R(288.6, 14, 2.8, 36, '#e8ebf0') +
        P('M288.600 22h2.800v5h-2.800zM288.600 32h2.800v5h-2.800z', '#d33') +
        '<circle class="tw" cx="290" cy="13" r="2" fill="#ff4b4b"/>';
      mid +=
        R(18, 132, 78, 44, '#d9cdb8') +
        R(12, 128, 90, 6, '#c7b99f') +
        grid(20, 138, 74, 34, 9, 2) +
        P('M40 128a17 17 0 0 1 34 0z', '#a9cbd8') +
        S('M57 111v17M46 116l5 12M68 116l-5 12M42 122h30', '#fff', 1) +
        S('M57 111v-12', '#fff', 1.2) +
        `<g class="flag">${P('M57 99h13v3H57z', '#222')}${P('M57 102h13v3H57z', '#d22')}${P('M57 105h13v3H57z', '#fc3')}</g>` +
        S('M20 128v-14M94 128v-14', '#c7b99f', 3);
      D = 0.08;
      let near = '';
      const g = '#e2cda0';
      near += R(140, 118, 104, 9, g) + R(146, 108, 92, 10, '#d8c090') + R(162, 101, 60, 7, g);
      for (let i = 0; i < 6; i++)
        near += R(143 + i * 18.6, 127, 6, 46, '#ecdcb8') + (neon || paper ? '' : `<path d="M${147 + i * 18.6} 127h2v46h-2z" fill="#000" opacity=".12"/>`);
      near += R(138, 172, 108, 5, '#c9b283') + P('M178 101q2 -9 6 -9l3 -5 2 5q6 -1 8 2l5 -1 1 8z', '#5e9c86') + S('M191 92v-10', '#5e9c86', 1.4);
      return { far, mid, near: tree(120, 1) + near + tree(262, 1.15) + tree(330, 0.95) + tree(352, 1.2) + house(366, 30, 46, '#e9a27f', '#8a3a30', 0) };
    },
    hamburg() {
      D = 0.7;
      let far = '';
      for (let i = 0; i < 18; i++) far += R(i * 24 - 8, 158 - 14 - ((i * 29) % 22), 20, 40, '#9a8a8a');
      far += R(36, 96, 12, 64, '#a86b58') + R(38, 84, 8, 12, '#6aa08c') + P('M36 84q6 -14 12 0z', '#6aa08c') + S('M42 78v-14', '#6aa08c', 1.5);
      D = 0.22;
      const cr = (x) =>
        S(`M${x} 160v-52M${x + 20} 160v-52M${x - 2} 134h24M${x} 160l20 -26M${x + 20} 160l-20 -26`, '#2f6fb0', 2.2) +
        S(`M${x - 34} 108h70M${x + 8} 108l4 -16 22 16M${x + 12} 92l-44 16`, '#2f6fb0', 2) +
        `<g class="trol">${S(`M${x - 14} 108v18`, '#444', 1)}${R(x - 21, 126, 14, 8, '#e0702f')}</g>`;
      let mid =
        R(200, 122, 84, 38, '#a1563f') +
        grid(203, 126, 78, 32, 12, 4) +
        P('M200 122V84q9 -12 20 0q10 9 22 -8q12 -14 24 0q9 8 18 -12V122z', '#a8d4e8') +
        grid(203, 92, 78, 28, 13, 4) +
        (neon || paper ? '' : '<path d="M200 122V84q9 -12 20 0l-6 38z" fill="#fff" opacity=".35"/>') +
        cr(330) +
        cr(374);
      D = 0.1;
      mid += [0, 1, 2, 3].map((i) => house(66 + i * 29, 26, 34 + ((i * 13) % 14), ['#b4553d', '#c9745a', '#8f4334', '#b9644c'][i], '#5d6a75', 0, 160)).join('');
      return { far, mid, near: water(158, 40) + boat(164, '#d8342e', 'sail') + `<g class="sail b2">${boat(176, '#1f3d6b', '')}</g>`, birds: 1 };
    },
    koln() {
      D = 0.72;
      let far = hill(150, 10, '#8fb0a4', 1);
      for (let i = 0; i < 9; i++) far += R(i * 47, 160 - 18 - ((i * 31) % 24), 26, 40, '#a5a0b2');
      D = 0.16;
      const sp = (x) =>
        R(x, 92, 25, 68, '#8c8794') +
        P(`M${x - 1} 92l4 -11 3 11 3.500 -15 3 15 3.500 -15 3 15 3 -11 4 11z`, '#7b7684') +
        P(`M${x + 4} 82L${x + 12.5} 18L${x + 21} 82z`, '#777281') +
        S(`M${x + 12.5} 18v-7M${x + 9.5} 14h6`, '#6b6676', 1.6) +
        S(`M${x + 7} 64h11M${x + 8.5} 50h8M${x + 10} 37h5`, '#aaa5b3', 1.2) +
        win(x + 9, 98, 7, 20) +
        win(x + 9, 126, 7, 22) +
        S(`M${x + 3} 92v68M${x + 22} 92v68`, '#a8a3b0', 2.4) +
        P(`M${x + 1} 92l2 -9 2 9zM${x + 20} 92l2 -9 2 9z`, '#8c8794');
      let mid =
        R(104, 114, 84, 46, '#96919e') +
        P('M100 114l10 -22h74l8 22z', snow ? '#eef2f7' : '#6f7f84') +
        [0, 1, 2, 3, 4, 5].map((i) => win(130 + i * 9.5, 120, 5, 22)).join('') +
        S('M146 92v-16', '#6b6676', 2) +
        sp(62) +
        sp(92) +
        R(87, 104, 5, 56, '#8c8794') +
        P('M82 160v-14q7.500 -12 15 0v14z', '#4a4452');
      D = 0.06;
      mid +=
        [0, 1, 2, 3, 4, 5]
          .map((i) => house(204 + i * 25, 22, 28 + ((i * 17) % 16), ['#e8b04e', '#d86c5a', '#7fb0c9', '#f0e3c8', '#8dbb86', '#e39a7a'][i], '#8a4238', 0, 160))
          .join('') +
        tree(364, 0.9, 160) +
        tree(384, 1.1, 160) +
        tree(18, 1.1, 160) +
        tree(40, 0.85, 160);
      return {
        far,
        mid,
        near:
          water(159, 40) +
          boat(166, '#f4f4f4', 'sail') +
          [0, 1, 2]
            .map((i) => {
              const x = i * 136 - 4;
              return (
                S(`M${x} 197Q${x + 68} 132 ${x + 136} 197`, '#3f7a63', 4) +
                S(
                  Array.from({ length: 9 }, (_, j) => {
                    const u = (j + 1) / 10,
                      yy = 197 - 4 * u * (1 - u) * 32.5;
                    return `M${(x + 136 * u).toFixed(1)} ${yy.toFixed(1)}V197`;
                  }).join(''),
                  '#5b9880',
                  1.2,
                )
              );
            })
            .join(''),
      };
    },
    munchen() {
      D = 0.78;
      const far = alps(168, 0.82, '#7b93b8');
      D = 0.5;
      let mid = hill(158, 8, '#8fb98a', 2);
      D = 0.14;
      const tw = (x) =>
        R(x, 72, 20, 104, '#b8604a') +
        R(x - 1, 72, 22, 3, '#e6d3b8') +
        grid(x + 3, 82, 14, 80, 2, 6) +
        C(x + 10, 80, 5, '#f2ead8') +
        S(`M${x + 10} 80v-3.500M${x + 10} 80h2.500`, '#333', 1) +
        P(`M${x + 1} 72q-3 -13 5 -17l1 -4h6l1 4q8 4 5 17z`, snow ? '#e4efec' : '#5fa38c') +
        S(`M${x + 10} 51v-8`, '#d8b04a', 1.6);
      mid +=
        P('M196 176v-52l12 -26h54l10 26v52z', '#c46a52') +
        P('M194 124l13 -27h56l11 27z', roof('#a34a38')) +
        [0, 1, 2, 3, 4].map((i) => win(204 + i * 13.5, 132, 6, 24)).join('') +
        tw(164) +
        tw(190);
      D = 0.05;
      const near =
        house(18, 30, 44, '#f3d38a', '#a8472f', 0) +
        house(50, 34, 36, '#fbf1df', '#96402f', 1) +
        house(86, 28, 50, '#e9927a', '#7f3a30', 0) +
        house(116, 32, 38, '#bcd3b0', '#9c4634', 0) +
        tree(156, 0.85) +
        house(284, 32, 42, '#fdf4e3', '#a8472f', 1) +
        house(318, 27, 52, '#f0b27a', '#88402f', 0) +
        house(348, 34, 36, '#a9cfe0', '#9c4634', 0) +
        tree(392, 1) +
        S('M270 176V104', '#fff', 2.4) +
        S('M270 170V108', '#3a7fd0', 2.4, 'stroke-dasharray="5 5"') +
        S('M262 122h16M259 138h22', '#3f8a50', 2.4) +
        C(270, 103, 4, '#3f8a50');
      return { far, mid, near, balloon: 1 };
    },
    alpi() {
      D = 0.7;
      const far = alps(176, 1.08, '#6d86b0');
      D = 0.42;
      let mid = hill(160, 14, '#6fa27c', 4);
      D = 0.1;
      const tw = (x, y, w, h, c = '#f4f0ea') =>
        R(x, y, w, h, c) +
        (neon || paper ? '' : `<path d="M${x + w * 0.6} ${y}h${w * 0.4}v${h}h${-w * 0.4}z" fill="#24304f" opacity=".12"/>`) +
        P(`M${x - 1.5} ${y}L${x + w / 2} ${y - w * 1.9}L${x + w + 1.5} ${y}z`, roof('#4a6286')) +
        win(x + w / 2 - 1.3, y + 5, 2.6, 5) +
        win(x + w / 2 - 1.3, y + 16, 2.6, 5);
      mid +=
        P('M96 230Q118 176 150 156q22 -14 62 -12q46 2 66 26q22 26 30 60z', '#5b7f5e') +
        P('M138 170l12 -22 14 6 18 -10 24 4 22 -4 20 10 10 20z', '#8a8f98') +
        tw(196, 74, 12, 74) +
        R(160, 112, 40, 38, '#fbf8f2') +
        P('M156 113l12 -16h28l8 16z', roof('#4a6286')) +
        grid(163, 117, 34, 28, 5, 3) +
        tw(152, 98, 10, 52) +
        R(206, 104, 34, 46, '#efe9e0') +
        P('M203 105l10 -18h20l10 18z', roof('#4a6286')) +
        grid(209, 109, 28, 36, 4, 3) +
        tw(238, 90, 11, 60) +
        tw(180, 92, 8, 24) +
        R(248, 124, 22, 28, '#c9705a') +
        tw(266, 114, 9, 38, '#c9705a') +
        `<g class="flag">${P('M202 51h11v6h-11z', '#4aa3e0')}</g>`;
      D = 0;
      let near = '';
      [4, 26, 44, 66, 88, 300, 320, 342, 362, 386].forEach((x, i) => {
        near += fir(x, 1.05 + ((i * 7) % 5) * 0.14, 180);
      });
      return {
        far,
        mid:
          mid +
          S('M-10 96L410 40', '#333', 1) +
          `<g class="cable">${S('M0 0v9', '#333', 1.2)}${R(-9, 9, 18, 12, '#d8342e', 3)}${grid(-8, 10, 16, 8, 3, 1)}</g>`,
        near,
      };
    },
    wien() {
      D = 0.72;
      let far = hill(150, 14, '#8fb48e', 3);
      for (let i = 0; i < 16; i++) far += R(i * 26, 176 - 20 - ((i * 41) % 22), 22, 40, '#b9a99a');
      D = 0.22;
      const cx = 306,
        cy = 100,
        r = 54;
      let wheel = '';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        wheel += S(`M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`, '#8a3a34', 0.9);
      }
      let mid =
        S(`M${cx} ${cy}L${cx - 26} 176M${cx} ${cy}L${cx + 26} 176`, '#a34a40', 4) +
        `<g class="rad" style="transform-origin:${cx}px ${cy}px">` +
        S(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, '#a34a40', 3) +
        S(`M${cx - r + 6} ${cy}a${r - 6} ${r - 6} 0 1 0 ${2 * r - 12} 0a${r - 6} ${r - 6} 0 1 0 ${-2 * r + 12} 0`, '#a34a40', 1) +
        wheel +
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6,
            x = cx + r * Math.cos(a),
            y = cy + r * Math.sin(a);
          return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="gon">${R(-6, 0, 12, 9, '#d2453a', 2)}${win(-4, 2, 8, 3.5)}</g></g>`;
        }).join('') +
        '</g>' +
        C(cx, cy, 5, '#7a302a');
      D = 0.1;
      mid +=
        R(92, 122, 86, 54, '#d6cbb8') +
        P('M86 122l16 -34h64l18 34z', '#e3c24e') +
        (neon
          ? ''
          : [0, 1, 2]
              .map((i) => S(`M${92 + i * 3} ${116 - i * 9}l9 -6 9 6 9 -6 9 6 9 -6 9 6 9 -6 9 6 ${i ? '' : '9 -6'}`, ['#2f6b57', '#fff', '#3a3a3a'][i], 3))
              .join('')) +
        [0, 1, 2, 3, 4].map((i) => win(114 + i * 12.5, 130, 5.5, 26)).join('') +
        R(76, 84, 20, 92, '#cdc1ad') +
        P('M75 85L86 14L97 85z', '#b9ad99') +
        S('M86 14v-7M83 10h6M80 62h12M82 46h8', '#9b8f7c', 1.4) +
        P('M74 85l3 -9 3 9zM92 85l3 -9 3 9z', '#b9ad99') +
        win(83, 92, 6, 16) +
        win(83, 116, 6, 16) +
        win(83, 142, 6, 18);
      D = 0.04;
      const bar = (x, w, h, c) =>
        R(x, 176 - h, w, h, c) +
        R(x - 2, 176 - h - 4, w + 4, 5, '#fff') +
        P(`M${x} ${172 - h}q${w * 0.1} -11 ${w * 0.5} -12q${w * 0.4} 1 ${w * 0.5} 12z`, roof('#6a8a80')) +
        grid(x + 3, 180 - h, w - 6, h - 12, 4, 3) +
        S(`M${x + w * 0.5 - 4} 176v-9q4 -5 8 0v9`, '#7a5a40', 2);
      return { far, mid, near: bar(14, 42, 44, '#f3d98f') + tree(66, 0.85) + bar(186, 40, 40, '#f0c3a8') + tree(238, 1) + bar(352, 44, 46, '#f6e6c4') };
    },
  };
  const w = W[city](),
    rail = 200,
    st = Array.from({ length: n }, (_, i) => 132 + (i * 232) / Math.max(1, n - 1)),
    at = done ? st[Math.min(done, n) - 1] : 20;
  D = 0;
  const cloud = (x, y, s, o, c) =>
    `<g class="cl" style="animation-duration:${c}s;animation-delay:-${x}s"><g transform="translate(0 ${y}) scale(${s})" fill="${paper ? mix(base, '#fff', 0.9) : neon ? 'none' : wet ? '#76849a' : time === 'noapte' ? '#4a5698' : time === 'seara' ? '#f0a0a8' : '#fff'}" ${neon ? 'stroke="#7f8fe0"' : ''} opacity="${o}"><path d="M9 26a11 11 0 0 1 3 -21.500A17 17 0 0 1 44 3a13 13 0 0 1 24 7a8.500 8.500 0 0 1 0 16z"/></g></g>`;
  const drops = wet
    ? Array.from(
        { length: 46 },
        (_, i) =>
          `<path class="rn" style="animation-delay:-${((i * 0.137) % 0.9).toFixed(2)}s" d="M${(i * 53) % 430} -20l-5 15" stroke="#dbe8ff" stroke-width="1" opacity=".6"/>`,
      ).join('')
    : snow
      ? Array.from(
          { length: 44 },
          (_, i) =>
            `<circle class="sn" style="animation-delay:-${((i * 1.31) % 9).toFixed(1)}s;animation-duration:${6 + (i % 5)}s" cx="${(i * 47) % 400}" cy="-6" r="${1 + (i % 3) * 0.55}" fill="#fff" opacity=".9"/>`,
        ).join('')
      : '';
  const lights = (y, k) => {
    let o = `<path d="M0 ${y}${[0, 1, 2, 3, 4].map((i) => `Q${i * 80 + 40} ${y + 15} ${i * 80 + 80} ${y}`).join('')}" fill="none" stroke="#26331f" stroke-width="1"/>`;
    for (let i = 1; i < 30; i++) {
      const u = ((i * 13.4) % 80) / 80,
        x = i * 13.4;
      if (x < 400)
        o += `<circle class="tw" style="animation-delay:-${(i % 5) * 0.6}s" cx="${x.toFixed(1)}" cy="${(y + 30 * u * (1 - u) + 1.5).toFixed(1)}" r="2" fill="${['#ffd34d', '#ff6b6b', '#6be08f', '#7cc4ff'][(i + k) % 4]}"/>`;
    }
    return o;
  };
  const market = xmas
    ? [30, 336]
        .map(
          (x, i) =>
            R(x, 180, 34, 15, '#8a5a3c') +
            P(`M${x - 4} 181l5 -9h32l5 9z`, i ? '#c0392b' : '#1f7a4d') +
            P(`M${x - 4} 181h42v2.500q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0q-3.500 3 -7 0z`, '#fff') +
            `<rect x="${x + 3}" y="185" width="28" height="7" fill="#ffd873"/>`,
        )
        .join('') +
      fir(200, 1.5, 197) +
      Array.from(
        { length: 9 },
        (_, i) =>
          `<circle class="tw" style="animation-delay:-${i * 0.4}s" cx="${200 + [-8, 5, -3, 9, 1, -5, 4, -2, 0][i]}" cy="${190 - i * 4.2}" r="1.500" fill="${['#ffd34d', '#ff6b6b', '#7cc4ff'][i % 3]}"/>`,
      ).join('') +
      '<path class="tw" d="M200 141l1.800 4 4.200 .4-3.200 2.900 1 4.200-3.800-2.200-3.800 2.200 1-4.200-3.200-2.900 4.200-.4z" fill="#ffd34d"/>'
    : '';
  const bridge = city === 'koln' || city === 'hamburg',
    ground = snow ? '#e8eff5' : { berlin: '#7fa36a', munchen: '#86ab6c', alpi: '#4f7f55', wien: '#93ab74' }[city] || '#7d8894';
  const [c1, c2] = { berlin: ['#f0b61d', '#a02a24'], hamburg: ['#c8202c', '#8f1520'], alpi: ['#c8202c', '#f4e6c8'] }[city] || ['#f7f8fb', '#e2202c'];
  const train =
    P('M0 197v-17q0 -4 4 -4h36q3 0 3 3v18z', c1) +
    P('M45 197v-18q0 -3 3 -3h35q3 0 3 3v18z', c1) +
    P('M88 197v-18q0 -3 3 -3h24q15 2 22 15q3 6 -4 6z', c1) +
    P('M0 190h43v3H0zM45 190h41v3H45zM88 190h49.500q1 1.500 1.200 3H88z', c2) +
    `<path d="M118 179q9 2 14 9h-14z" fill="${neon ? '#9fd0ff' : '#1d2740'}"/>` +
    [4, 14, 24, 34, 50, 60, 70, 92, 102].map((x) => `<rect x="${x}" y="180" width="7" height="6" rx="1.500" fill="${lit ? '#ffe08a' : '#26324a'}"/>`).join('') +
    S('M60 176l6 -7 6 7M58 169h16', '#5a6070', 1.3) +
    (lit ? '<path d="M137 190l58 -9v20z" fill="url(#beam)"/><circle cx="136" cy="191" r="1.800" fill="#fff6d0"/>' : '') +
    [9, 33, 54, 77, 97, 122]
      .map(
        (x) =>
          `<g class="wh" style="transform-origin:${x}px 198px"><circle cx="${x}" cy="198" r="3" fill="#2b2f3a"/><path d="M${x - 2} 198h4" stroke="#9aa3b5" stroke-width="1"/></g>`,
      )
      .join('');
  const svg = `<svg viewBox="0 0 400 214" preserveAspectRatio="xMidYMax slice" class="${style}" role="img" aria-label="${CITY[city]}: trenul arată pașii de azi, ${done} din ${n}"><defs><linearGradient id="sk" x2="0" y2="1">${(neon ? ['#050818', '#0c1238', '#2a1550'] : paper ? [mix(base, '#fff', 0.8), mix(base, '#fff', 0.9), '#fff'] : wet ? t.sky.map((c) => mix(c, '#54627a', 0.55)) : t.sky).map((c, i) => `<stop offset="${[0, 0.52, 0.84][i]}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="wa" x2="0" y2="1"><stop stop-color="${t.water[0]}"/><stop offset="1" stop-color="${t.water[1]}"/></linearGradient><radialGradient id="gl"><stop stop-color="${t.sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${t.sun}" stop-opacity=".3"/><stop offset="1" stop-color="${t.sun}" stop-opacity="0"/></radialGradient><linearGradient id="beam"><stop stop-color="#ffe9a8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient><linearGradient id="hz" x2="0" y2="1"><stop stop-color="${t.fog}" stop-opacity="0"/><stop offset="1" stop-color="${t.fog}" stop-opacity=".5"/></linearGradient></defs>
  <rect width="400" height="214" fill="url(#sk)"/>${time === 'noapte' || neon ? Array.from({ length: 40 }, (_, i) => `<circle class="${i % 3 ? '' : 'tw'}" style="animation-delay:-${(i % 7) * 0.5}s" cx="${(i * 83.7) % 400}" cy="${((i * 37.3) % 104) + 3}" r="${i % 4 ? 0.7 : 1.3}" fill="#fff" opacity=".85"/>`).join('') + '<path class="met" d="M0 0l34 10" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>' : ''}
  <g class="ly" style="--d:.12"><g class="sun"><circle cx="${t.at[0]}" cy="${t.at[1]}" r="66" fill="url(#gl)"/>${time === 'noapte' ? `<path transform="translate(${t.at[0]} ${t.at[1]}) rotate(-24)" d="M4 -15A15 15 0 1 0 4 15A12.500 12.500 0 0 1 4 -15z" fill="${t.sun}"/>` : `<circle cx="${t.at[0]}" cy="${t.at[1]}" r="15" fill="${paper ? '#fff' : t.sun}"/>`}</g></g>
  <g class="ly" style="--d:.2">${cloud(10, 18, 0.95, 0.85, 90)}${cloud(62, 46, 0.6, 0.7, 130)}${cloud(104, 6, 0.7, 0.6, 150)}</g>
  <g class="ly l1" style="--d:.3">${w.far}</g>${neon || paper ? '' : '<rect y="90" width="400" height="90" fill="url(#hz)"/>'}
  ${w.balloon ? `<g class="ball"><g class="bob">${P('M0 0a17 19 0 1 1 34 0q0 11 -12 22h-10Q0 11 0 0z', '#e2483d')}${P('M10 0q0 -18 7 -19q7 1 7 19q0 12 -4 22h-6Q10 12 10 0z', '#fff')}${S('M12 22l1 7M22 22l-1 7', '#555', 1)}${R(12, 29, 10, 7, '#9a6a3c')}</g></g>` : ''}${!wet && (w.birds || time !== 'noapte') && !neon ? '<g class="brd"><path d="M0 0q4 -5 8 0q4 -5 8 0M22 9q3 -4 6 0q3 -4 6 0M14 -9q3 -4 6 0q3 -4 6 0" fill="none" stroke="#33405c" stroke-width="1.400"/></g>' : ''}
  <g class="ly l2" style="--d:.55">${w.mid}</g><g class="ly l3" style="--d:1">${bridge ? '' : `<path d="M-20 175h440v40H-20z" fill="${neon ? '#0a0f2c' : col(ground)}" ${neon ? 'stroke="#5fe0b0"' : ''}/>`}${w.near}</g>
  <path d="M0 197h400v17H0z" fill="${neon ? '#070b22' : col(bridge ? '#5b6470' : snow ? '#cfdae4' : '#6d6a66')}"/>${xmas ? lights(150, 0) + market : ''}<path d="M0 201h400" stroke="${neon ? '#ff5fa8' : lit ? '#aeb8dc' : '#e9e6e0'}" stroke-width="1.800"/><path d="M0 204h400" stroke="#0005" stroke-width="3" stroke-dasharray="3 5"/>
  ${st.map((x, i) => `<g transform="translate(${x} 209)"><circle r="3.600" fill="${i < done ? '#ffd34d' : '#ffffff'}" opacity="${i < done ? 1 : 0.5}"/>${i === done - 1 ? '<circle class="ping" r="3.600" fill="none" stroke="#ffd34d"/>' : ''}</g>`).join('')}
  <g id="train" style="transform:translateX(${from ?? -160}px)"><g class="rum">${train}</g></g>${drops}</svg>`;
  return { svg, x: at - 122, ink: neon || wet ? '#fff' : paper ? mix(base, '#000', 0.35) : t.ink };
}
