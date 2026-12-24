// Orașul ca machetă 3D (three.js, MIT): insulă rotundă, tren pe inel, un monument pentru fiecare loc. Se rotește cu degetul.
import * as THREE from 'three';
const V = THREE.Vector3,
  PI = Math.PI;
const TI = {
  dimineata: { sky: ['#8fb4e8', '#ffd2b8'], sun: '#ffd9b0', i: 2.6, h: ['#dce8ff', '#c9a98f', 1.5], pos: [9, 6, 5], lit: 0 },
  zi: { sky: ['#4d9ff0', '#d9f0ff'], sun: '#fff4dc', i: 3, h: ['#e8f4ff', '#a9b98f', 1.7], pos: [7, 11, 6], lit: 0 },
  seara: { sky: ['#3a2f78', '#ff9f78'], sun: '#ffb27a', i: 3.2, h: ['#d9c2ff', '#a8707c', 2.3], pos: [-10, 4, 5], lit: 1 },
  noapte: { sky: ['#070b26', '#2c3a80'], sun: '#b9c8ff', i: 1.7, h: ['#8c9fe6', '#4a4a80', 2], pos: [6, 9, -4], lit: 1 },
};
export function scene3d(box, o) {
  const t = TI[o.time],
    snow = o.weather === 'ninge' || o.weather === 'craciun',
    xmas = o.weather === 'craciun',
    wet = o.weather === 'ploua',
    lit = t.lit || wet;
  const rd = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  rd.setPixelRatio(Math.min(1.75, devicePixelRatio));
  rd.shadowMap.enabled = true;
  rd.shadowMap.type = THREE.PCFSoftShadowMap;
  rd.toneMapping = THREE.ACESFilmicToneMapping;
  rd.toneMappingExposure = 1.12;
  box.style.background = `linear-gradient(${wet ? '#46546c' : t.sky[0]}, ${wet ? '#a3b0c0' : t.sky[1]})`;
  box.append(rd.domElement);
  const sc = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(27, 2, 1, 80);
  const hemi = new THREE.HemisphereLight(...t.h),
    sun = new THREE.DirectionalLight(t.sun, wet ? t.i * 0.5 : t.i);
  sun.position.set(...t.pos);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 34 });
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.03;
  sc.add(hemi, sun);
  if (lit) {
    const q = new THREE.PointLight('#ffb765', 26, 7, 1.6);
    q.position.set(0, 1.9, 2.6);
    sc.add(q);
  }
  const W = new THREE.Group();
  sc.add(W);
  const mats = {},
    geos = {};
  const M = (c, e) =>
    mats[c + (e || '')] ||
    (mats[c + (e || '')] = new THREE.MeshStandardMaterial({
      color: c,
      roughness: 0.82,
      flatShading: true,
      ...(e ? { emissive: e, emissiveIntensity: 1.5 } : {}),
    }));
  const G = (k, f) => geos[k] || (geos[k] = f());
  const add = (g, m, x, y, z, p = W) => {
    const q = new THREE.Mesh(g, m);
    q.position.set(x, y, z);
    q.castShadow = q.receiveShadow = true;
    p.add(q);
    return q;
  };
  const bx = (w, h, d, c, x, y, z, p) => {
    const q = add(
      G('b', () => new THREE.BoxGeometry(1, 1, 1)),
      M(c),
      x,
      y + h / 2,
      z,
      p,
    );
    q.scale.set(w, h, d);
    return q;
  };
  const cy = (r1, r2, h, c, x, y, z, p, s = 14) =>
    add(
      G('c' + [r1, r2, h, s], () => new THREE.CylinderGeometry(r1, r2, h, s)),
      M(c),
      x,
      y + h / 2,
      z,
      p,
    );
  const sp = (r, c, x, y, z, p) =>
    add(
      G('s' + r, () => new THREE.IcosahedronGeometry(r, 2)),
      M(c),
      x,
      y,
      z,
      p,
    );
  const roofC = (c) => (snow ? '#eef3f8' : c);
  const prism = G('pr', () => {
    const s = new THREE.Shape();
    s.moveTo(-0.5, 0);
    s.lineTo(0.5, 0);
    s.lineTo(0, 1);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    return g;
  });
  const roof = (w, h, d, c, x, y, z, p) => {
    const q = add(prism, M(roofC(c)), x, y, z, p);
    q.scale.set(w, h, d);
    return q;
  };
  const pyr = (r, h, c, x, y, z, p, s = 4) => {
    const q = add(
      G('p' + [r, h, s], () => new THREE.ConeGeometry(r, h, s)),
      M(roofC(c)),
      x,
      y + h / 2,
      z,
      p,
    );
    if (s === 4) q.rotation.y = PI / 4;
    return q;
  };
  let wn = 0;
  const win = (w, h, x, y, z, p, side) => {
    wn++;
    const on = lit && wn % 4;
    const q = bx(side ? 0.03 : w, h, side ? w : 0.03, on ? '#ffdf9a' : '#4f6b8c', x, y, z, p);
    q.castShadow = false;
    if (on) q.material = M('#ffdf9a', '#ffb84d');
    return q;
  };
  const wins = (w, h, d, nx, ny, x, y, z, p) => {
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++)
        for (const s of [1, -1]) win((w / nx) * 0.45, (h / ny) * 0.5, x - w / 2 + ((i + 0.5) * w) / nx, y + ((j + 0.25) * h) / ny, z + (s * d) / 2, p);
  };
  const house = (x, z, c, rf, h = 1, a = Math.atan2(x, z)) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = a;
    W.add(g);
    bx(0.72, h, 0.66, c, 0, 0, 0, g);
    roof(0.86, 0.5, 0.78, rf, 0, h, 0, g);
    wins(0.72, h, 0.66, 2, h > 1 ? 3 : 2, 0, 0.05, 0, g);
    bx(0.1, 0.3, 0.1, '#8a5546', 0.2, h + 0.15, 0.1, g);
  };
  const tree = (x, z, s = 1) => {
    cy(0.05 * s, 0.07 * s, 0.3 * s, '#6a4a35', x, 0, z, W, 6);
    sp(0.3, snow ? '#e3edf2' : '#58a563', x, 0.5 * s, z).scale.setScalar(s);
    sp(0.2, snow ? '#f2f7fa' : '#6fbb74', x + 0.16 * s, 0.42 * s, z + 0.1 * s).scale.setScalar(s);
  };
  const fir = (x, z, s = 1, y = 0) => {
    cy(0.05, 0.06, 0.2, '#5b4030', x, y, z, W, 6);
    for (let i = 0; i < 3; i++)
      pyr((0.36 - i * 0.09) * s, 0.42 * s, snow ? '' : ['#1f5c46', '#28705a', '#35866a'][i], x, y + 0.12 + i * 0.24 * s, z, W, 7).material = M(
        snow ? ['#b8d0d0', '#d5e5e6', '#f3f8f9'][i] : ['#1f5c46', '#28705a', '#35866a'][i],
      );
  };
  const gr = snow ? '#eef3f8' : { alpi: '#6d9c63' }[o.city] || '#8dbb6e',
    R0 = 4.9,
    RT = 4.05,
    up = [];
  add(new THREE.CylinderGeometry(R0, R0, 0.3, 64), M(gr), 0, -0.15, 0);
  add(new THREE.CylinderGeometry(R0 - 0.02, R0 - 0.9, 0.8, 40), M('#8a6a52'), 0, -0.7, 0).castShadow = false;
  // calea ferată și gările
  const tor = (r, w, c) => {
    const q = add(new THREE.TorusGeometry(r, w, 6, 90), M(c), 0, 0.04, 0);
    q.rotation.x = PI / 2;
    return q;
  };
  const bed = add(new THREE.RingGeometry(RT - 0.3, RT + 0.3, 80), M(snow ? '#c8d2dc' : '#8a8580'), 0, 0.012, 0);
  bed.rotation.x = -PI / 2;
  bed.castShadow = false;
  tor(RT - 0.13, 0.022, '#d5d9e0');
  tor(RT + 0.13, 0.022, '#d5d9e0');
  for (let i = 0; i < o.n; i++) {
    const a = -PI / 2 - 0.9 + ((i * 2 * PI) / o.n) * 0.999,
      x = Math.cos(a) * (RT + 0.58),
      z = -Math.sin(a) * (RT + 0.58),
      on = i < o.done,
      g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(x, z);
    W.add(g);
    bx(0.95, 0.1, 0.3, '#c8ccd4', 0, 0, 0, g);
    cy(0.022, 0.022, 0.62, '#3a4356', 0, 0.1, 0, g, 6);
    const l = add(
      G('st', () => new THREE.IcosahedronGeometry(0.12, 1)),
      on ? M('#ffd34d', '#ffb300') : M('#e9edf4'),
      0,
      0.8,
      0,
      g,
    );
    if (on)
      up.push((s) => {
        l.scale.setScalar(1 + 0.14 * Math.sin(s * 3 + i));
      });
  }
  const LI = { berlin: ['#f0b61d', '#a02a24'], hamburg: ['#c8202c', '#f4f4f4'], alpi: ['#c8202c', '#f4e6c8'] }[o.city] || ['#f7f8fb', '#e2202c'];
  const cars = [0, 1, 2].map((i) => {
    const g = new THREE.Group();
    W.add(g);
    bx(0.36, 0.4, 0.92, LI[0], 0, 0.1, 0, g);
    bx(0.375, 0.07, 0.925, LI[1], 0, 0.16, 0, g);
    for (const s of [1, -1])
      for (let k = 0; k < 4; k++) {
        const q = bx(0.02, 0.13, 0.15, '#26324a', s * 0.182, 0.3, -0.33 + k * 0.22, g);
        if (lit) q.material = M('#ffe08a', '#ffc04d');
      }
    if (!i) {
      const n = add(new THREE.SphereGeometry(0.185, 12, 10), M(LI[0]), 0, 0.29, 0.46, g);
      n.scale.set(0.98, 1, 1.4);
      bx(0.2, 0.1, 0.06, '#1d2740', 0, 0.33, 0.63, g);
      if (lit) {
        const l = new THREE.SpotLight('#ffe9a8', 14, 4, 0.5, 0.6);
        l.position.set(0, 0.35, 0.6);
        l.target.position.set(0, 0, 3);
        g.add(l, l.target);
      }
    }
    return g;
  });
  up.push((s) =>
    cars.forEach((g, i) => {
      const a = -s * 0.2 + i * 0.245;
      g.position.set(Math.cos(a) * RT, 0.02 + Math.sin(s * 14 + i) * 0.004, -Math.sin(-a) * RT);
      g.rotation.y = PI - a;
    }),
  );
  const water = (x0, w) => {
    const q = add(
      new THREE.CylinderGeometry(3.6, 3.6, 0.04, 48, 1, false, x0, w),
      new THREE.MeshStandardMaterial({ color: snow ? '#7fb0d0' : lit ? '#5f7fd6' : '#4aa3dc', roughness: 0.18, metalness: 0.25 }),
      0,
      0.02,
      0,
    );
    q.castShadow = false;
    for (let i = 0; i < 9; i++) {
      const a = x0 + w * (0.12 + 0.76 * ((i * 0.37) % 1)),
        r = 1.3 + ((i * 0.53) % 1) * 1.9,
        k = bx(0.36, 0.012, 0.03, '#ffffff', Math.sin(a) * r, 0.04, Math.cos(a) * r);
      k.castShadow = false;
      up.push((s) => {
        k.scale.x = 0.36 * (0.4 + 0.6 * Math.abs(Math.sin(s + i)));
      });
    }
  };
  const boat = (c, r, a0, a1, v) => {
    const g = new THREE.Group();
    W.add(g);
    bx(0.34, 0.16, 0.95, c, 0, 0.02, 0, g);
    const n = pyr(0.24, 0.3, c, 0, 0, 0.52, g);
    n.material = M(c);
    n.rotation.set(PI / 2, PI / 4, 0);
    n.position.set(0, 0.1, 0.58);
    bx(0.26, 0.16, 0.5, '#ffffff', 0, 0.18, -0.06, g);
    bx(0.16, 0.12, 0.16, '#ffffff', 0, 0.34, -0.12, g);
    cy(0.04, 0.04, 0.16, '#d8342e', 0, 0.44, -0.16, g, 8);
    up.push((s) => {
      const u = 0.5 - 0.5 * Math.cos(s * v),
        a = a0 + (a1 - a0) * u,
        d = Math.sin(s * v) > 0 ? 1 : -1;
      g.position.set(Math.sin(a) * r, 0.02 * Math.sin(s * 2), Math.cos(a) * r);
      g.rotation.set(0, a + (d * PI) / 2, 0.04 * Math.sin(s * 1.7));
    });
  };
  const L = {
    berlin() {
      const x = 1.3,
        z = -0.9;
      cy(0.1, 0.26, 3.9, '#e3e7ec', x, 0, z);
      sp(0.44, '#c3ccd8', x, 4.05, z);
      cy(0.46, 0.46, 0.09, '#8fa0b4', x, 4, z, W, 20);
      cy(0.035, 0.05, 1.3, '#e8ebf0', x, 4.4, z, W, 8);
      cy(0.052, 0.052, 0.16, '#d33', x, 4.8, z, W, 8);
      cy(0.045, 0.045, 0.16, '#d33', x, 5.2, z, W, 8);
      const b = add(
        G('bl', () => new THREE.SphereGeometry(0.07, 8, 8)),
        M('#ff5a5a', '#ff2020'),
        x,
        5.76,
        z,
      );
      up.push((s) => {
        b.visible = s % 1.6 < 1;
      });
      const g = new THREE.Group();
      g.position.set(-0.7, 0, 1);
      g.rotation.y = -0.25;
      W.add(g);
      const c = '#e6d2a6';
      bx(2.5, 0.1, 0.85, '#d2be94', 0, 0, 0, g);
      for (let i = 0; i < 6; i++) for (const s of [0.24, -0.24]) cy(0.09, 0.1, 1.1, c, -1.02 + i * 0.408, 0.1, s, g, 10);
      bx(2.45, 0.26, 0.78, c, 0, 1.2, 0, g);
      bx(1.6, 0.24, 0.66, '#dcc797', 0, 1.46, 0, g);
      for (let i = 0; i < 4; i++) bx(0.09, 0.26, 0.26, '#5e9c86', -0.24 + i * 0.16, 1.7, 0.08, g);
      bx(0.24, 0.2, 0.24, '#5e9c86', 0, 1.7, -0.16, g);
      cy(0.04, 0.06, 0.34, '#5e9c86', 0, 1.88, -0.14, g, 6);
      house(-2.5, -1.4, '#e9a27f', '#8a3a30', 1.2);
      house(-1.5, -2.4, '#f3d98f', '#8a3a30', 1.35);
      house(-0.4, -2.7, '#bcd3e0', '#8a3a30', 1.1);
      house(2.8, 0.8, '#f0c3a8', '#8a3a30', 1);
      tree(2.2, 1.9, 1.2);
      tree(1.3, 2.5);
      tree(-2.7, 0.4, 1.1);
      tree(-2.5, 1.9, 0.9);
      tree(2.7, -0.6, 1);
    },
    hamburg() {
      water(-0.9, 2.5);
      boat('#d8342e', 2.4, -0.7, 1.4, 0.22);
      boat('#1f3d6b', 1.5, 1.2, -0.5, 0.3);
      const g = new THREE.Group();
      g.position.set(-0.5, 0, -1);
      g.rotation.y = 0.3;
      W.add(g);
      bx(2, 1.1, 1.15, '#a1563f', 0, 0, 0, g);
      wins(2, 1.1, 1.15, 8, 4, 0, 0, 0, g);
      const s = new THREE.Shape();
      s.moveTo(-1, 0);
      s.lineTo(1, 0);
      s.lineTo(1, 1.5);
      for (let i = 0; i <= 24; i++) {
        const u = 1 - i / 12;
        s.lineTo(u, 1.25 + 0.22 * Math.cos(u * 7) + u * 0.22);
      }
      s.closePath();
      const q = add(
        new THREE.ExtrudeGeometry(s, { depth: 1.15, bevelEnabled: false }),
        new THREE.MeshStandardMaterial({
          color: '#a8d8ec',
          roughness: 0.12,
          metalness: 0.35,
          flatShading: true,
          emissive: lit ? '#ffb84d' : '#000',
          emissiveIntensity: 0.22,
        }),
        0,
        1.14,
        -0.575,
        g,
      );
      q.castShadow = true;
      for (const [x, z] of [
        [2.45, -1.2],
        [2.7, 0.1],
      ]) {
        const c = new THREE.Group();
        c.position.set(x, 0, z);
        c.rotation.y = -0.5;
        W.add(c);
        for (const a of [-0.25, 0.25]) for (const b of [-0.2, 0.2]) bx(0.06, 1.6, 0.06, '#2f6fb0', a, 0, b, c);
        bx(1.7, 0.09, 0.12, '#2f6fb0', -0.35, 1.6, 0, c);
        bx(0.06, 0.5, 0.06, '#2f6fb0', 0.2, 1.6, 0, c);
        const k = bx(0.24, 0.18, 0.18, '#e0702f', -0.8, 0.7, 0, c);
        up.push((s) => {
          k.position.x = -0.5 - 0.4 * Math.sin(s * 0.7);
          k.position.y = 0.9 + 0.3 * Math.sin(s * 0.5);
        });
      }
      ['#b4553d', '#c9745a', '#8f4334', '#b9644c'].forEach((c, i) => house(-2.9 + i * 0.1, 0.9 - i * 0.85, c, '#5d6a75', 1.1 + (i % 2) * 0.2, PI / 2));
      cy(0.2, 0.24, 1.9, '#a86b58', 0.9, 0, -2.6);
      cy(0.12, 0.2, 0.3, '#6aa08c', 0.9, 1.9, -2.6);
      pyr(0.12, 0.8, '#6aa08c', 0.9, 2.2, -2.6, W, 8);
    },
    koln() {
      water(-1, 2);
      boat('#f4f4f4', 2.3, -0.8, 0.8, 0.26);
      const g = new THREE.Group();
      g.position.set(-0.2, 0, -0.9);
      g.rotation.y = -0.55;
      W.add(g);
      const c = '#928d9c',
        d = '#7b7684';
      bx(1, 1.35, 2.3, c, 0, 0, -0.5, g);
      roof(1.1, 0.75, 2.3, '#6f7f84', 0, 1.35, -0.5, g);
      bx(2, 1.15, 0.7, c, 0, 0, -0.8, g);
      const r = roof(0.8, 0.6, 2, '#6f7f84', 0, 1.15, -0.8, g);
      r.rotation.y = PI / 2;
      for (const s of [-1, 1]) {
        const x = s * 0.42;
        bx(0.68, 2, 0.7, c, x, 0, 0.85, g);
        bx(0.5, 0.6, 0.5, d, x, 2, 0.85, g);
        for (const a of [-0.27, 0.27]) for (const b of [-0.27, 0.27]) pyr(0.1, 0.6, d, x + a, 2, 0.85 + b, g).material = M(d);
        pyr(0.34, 1.8, d, x, 2.6, 0.85, g, 8).material = M(d);
        sp(0.06, '#c9c4d2', x, 4.4, 0.85, g);
        win(0.18, 0.55, x, 0.3, 1.21, g);
        win(0.18, 0.5, x, 1.15, 1.21, g);
      }
      win(0.3, 0.5, 0, 0.8, 1.21, g);
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) win(0.18, 0.7, s * 0.51, 0.4, -1.4 + i * 0.4, g, 1);
      pyr(0.12, 0.9, d, 0, 2, -0.8, g, 6).material = M(d);
      [
        ['#e8b04e', 2.7, -0.7],
        ['#d86c5a', 2.3, -1.6],
        ['#7fb0c9', 1.5, -2.4],
        ['#f0e3c8', -2.7, -0.9],
        ['#8dbb86', -2.9, 0.1],
      ].forEach(([k, x, z], i) => house(x, z, k, '#8a4238', 0.95 + (i % 3) * 0.18));
      tree(-2.1, -2, 1.1);
      tree(2.9, 0.3, 0.9);
      const br = new THREE.Group();
      W.add(br);
      for (let i = 0; i < 3; i++) {
        const q = add(
          new THREE.TorusGeometry(0.62, 0.035, 6, 24, PI),
          M('#3f7a63'),
          Math.sin(-0.52 + i * 0.52) * 4.42,
          0.05,
          Math.cos(-0.52 + i * 0.52) * 4.42,
          br,
        );
        q.rotation.y = -0.52 + i * 0.52;
      }
    },
    munchen() {
      const g = new THREE.Group();
      g.position.set(-0.1, 0, -0.6);
      g.rotation.y = -0.5;
      W.add(g);
      const c = '#bd6650';
      bx(1.05, 1.5, 2.2, c, 0, 0, -0.5, g);
      roof(1.2, 0.95, 2.25, '#a34a38', 0, 1.5, -0.5, g);
      for (let i = 0; i < 5; i++) for (const s of [1, -1]) win(0.16, 0.8, s * 0.53, 0.4, -1.35 + i * 0.4, g, 1);
      for (const s of [-0.42, 0.42]) {
        bx(0.6, 2.8, 0.62, c, s, 0, 0.85, g);
        bx(0.66, 0.07, 0.68, '#ead9bf', s, 2.8, 0.85, g);
        for (let j = 0; j < 4; j++) win(0.13, 0.32, s, 0.35 + j * 0.6, 1.17, g);
        cy(0.15, 0.15, 0.03, '#f2ead8', s, 2.55, 1.17, g, 16).rotation.x = PI / 2;
        const k = sp(0.34, snow ? '#e4efec' : '#5fa38c', s, 3.1, 0.85, g);
        k.scale.y = 1.1;
        cy(0.08, 0.16, 0.2, '#5fa38c', s, 3.4, 0.85, g, 8);
        cy(0.012, 0.02, 0.3, '#d8b04a', s, 3.6, 0.85, g, 5);
      }
      [
        ['#f3d38a', -2.7, 0.5],
        ['#fbf1df', -2.7, -0.6],
        ['#e9927a', -2.2, -1.7],
        ['#bcd3b0', 2.3, -1.4],
        ['#a9cfe0', 2.75, -0.4],
        ['#f0b27a', 2.7, 0.7],
      ].forEach(([k, x, z], i) => house(x, z, k, '#a8472f', 0.95 + (i % 3) * 0.18));
      tree(-1.6, 2.3, 1);
      tree(2, 2, 1.1);
      tree(-2.3, 1.7, 0.9);
      cy(0.035, 0.035, 2, '#6fa9e8', 0.7, 0, 2.1, W, 8);
      for (let i = 0; i < 3; i++) {
        const q = add(
          G('rg', () => new THREE.TorusGeometry(0.2, 0.035, 6, 18)),
          M('#3f8a50'),
          0.7,
          1.1 + i * 0.35,
          2.1,
        );
        q.rotation.x = PI / 2;
      }
      for (const [x, z, h] of [
        [-1.2, -3, 1.7],
        [0.2, -3.2, 2.3],
        [1.5, -2.8, 1.6],
      ]) {
        pyr(1, h, '', x, 0, z, W, 6).material = M('#7f93b5');
        pyr(0.42, h * 0.4, '#fff', x, h * 0.605, z, W, 6).material = M('#ffffff');
      }
      const b = new THREE.Group();
      W.add(b);
      const k = sp(0.55, '#e2483d', 0, 0.75, 0, b);
      k.scale.y = 1.12;
      cy(0.57, 0.57, 0.16, '#fff', 0, 0.68, 0, b, 20);
      cy(0.28, 0.1, 0.3, '#e2483d', 0, 0.02, 0, b, 14);
      bx(0.2, 0.16, 0.2, '#9a6a3c', 0, -0.32, 0, b);
      up.push((s) => b.position.set(2.2 + Math.sin(s * 0.2) * 0.7, 3.3 + Math.sin(s * 0.8) * 0.15, 0.3 + Math.cos(s * 0.2) * 0.7));
    },
    alpi() {
      for (const [x, z, h, r] of [
        [-2, -2.2, 2.9, 1.4],
        [0.2, -2.9, 3.7, 1.5],
        [2.2, -2, 2.7, 1.3],
      ]) {
        pyr(r, h, '', x, 0, z, W, 6).material = M('#7a8fae');
        pyr(r * 0.42, h * 0.42, '', x, h * 0.585, z, W, 6).material = M('#ffffff');
      }
      cy(1, 2, 1.2, snow ? '#e3ebf2' : '#6d8f66', 0, 0, 0.1, W, 9);
      cy(0.92, 1.15, 0.3, '#8a8f98', 0, 1.05, 0.1, W, 9);
      const g = new THREE.Group();
      g.position.set(0, 1.35, 0.1);
      g.rotation.y = -0.35;
      W.add(g);
      const w = '#fbf8f2',
        b = '#4a6286';
      bx(0.95, 0.85, 0.55, w, -0.1, 0, 0, g);
      roof(0.95, 0.45, 0.55, b, -0.1, 0.85, 0, g);
      wins(0.95, 0.85, 0.55, 4, 3, -0.1, 0, 0, g);
      const tw = (x, z, h, r, c = w) => {
        cy(r, r, h, c, x, 0, z, g, 12);
        pyr(r * 1.25, r * 3.2, b, x, h, z, g, 12);
        win(0.05, 0.12, x, h - 0.25, z + r, g);
      };
      tw(-0.62, 0.2, 1.25, 0.13);
      tw(0.42, -0.12, 1.9, 0.17);
      tw(0.42, 0.3, 1.05, 0.11);
      tw(-0.55, -0.25, 1.45, 0.12);
      bx(0.5, 0.5, 0.4, '#c9705a', 0.72, 0, 0.1, g);
      tw(0.98, 0.22, 0.75, 0.1, '#c9705a');
      for (let i = 0; i < 17; i++) {
        const a = 0.4 + i * 0.335,
          r = 2.5 + ((i * 0.37) % 1) * 0.75;
        if (Math.cos(a) > -0.75) fir(Math.sin(a) * r, Math.cos(a) * r, 1 + (i % 3) * 0.2);
      }
      const c = new THREE.Group();
      W.add(c);
      bx(0.3, 0.26, 0.22, '#d8342e', 0, -0.4, 0, c);
      bx(0.02, 0.2, 0.02, '#333', 0, -0.15, 0, c);
      const p0 = new V(-2.8, 1, 1.5),
        p1 = new V(1.9, 3, -1.5),
        ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p0, p1]), new THREE.LineBasicMaterial({ color: '#444' }));
      W.add(ln);
      cy(0.05, 0.07, 1, '#5a6070', -2.8, 0, 1.5, W, 6);
      up.push((s) => c.position.lerpVectors(p0, p1, 0.5 - 0.5 * Math.cos(s * 0.35)));
    },
    wien() {
      const g = new THREE.Group();
      g.position.set(1.5, 2.05, 0.1);
      g.rotation.y = -0.3;
      W.add(g);
      const w = new THREE.Group();
      g.add(w);
      const c = '#b0483c';
      for (const z of [-0.16, 0.16]) {
        add(new THREE.TorusGeometry(1.7, 0.045, 6, 48), M(c), 0, 0, z, w);
        add(new THREE.TorusGeometry(1.35, 0.025, 6, 40), M(c), 0, 0, z, w);
      }
      const cab = [];
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6,
          s = bx(0.025, 1.7, 0.025, '#8a3a34', 0, 0, 0, w);
        s.position.set(Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0);
        s.rotation.z = a - PI / 2;
        const k = new THREE.Group();
        k.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0);
        w.add(k);
        bx(0.32, 0.24, 0.3, '#d2453a', 0, -0.34, 0, k);
        win(0.22, 0.1, 0, -0.25, 0.15, k);
        cab.push(k);
      }
      up.push((s) => {
        w.rotation.z = s * 0.16;
        cab.forEach((k) => {
          k.rotation.z = -w.rotation.z;
        });
      });
      for (const z of [-0.34, 0.34])
        for (const s of [-1, 1]) {
          const q = bx(0.09, 2.2, 0.09, c, s * 0.48, -2.08, z, g);
          q.rotation.z = s * 0.43;
        }
      cy(0.1, 0.1, 0.8, '#7a302a', 0, -0.4, 0, g, 10).rotation.x = PI / 2;
      const h = new THREE.Group();
      h.position.set(-1.1, 0, -0.5);
      h.rotation.y = 0.35;
      W.add(h);
      bx(1, 1.2, 1.8, '#d6cbb8', 0, 0, 0, h);
      roof(1.15, 1.25, 1.85, '#d9b84a', 0, 1.2, 0, h);
      if (!snow)
        for (const [y, k] of [
          [0.25, '#2f6b57'],
          [0.6, '#f4f0e6'],
          [0.9, '#3a3a3a'],
        ]) {
          const s = 1 - y / 1.25;
          bx(1.15 * s + 0.05, 0.07, 1.86, k, 0, 1.2 + y, 0, h);
        }
      for (let i = 0; i < 4; i++) for (const s of [1, -1]) win(0.18, 0.7, s * 0.5, 0.3, -0.6 + i * 0.4, h, 1);
      bx(0.52, 2.2, 0.52, '#cdc1ad', 0.55, 0, 0.95, h);
      for (const a of [-0.2, 0.2]) for (const b of [-0.2, 0.2]) pyr(0.08, 0.45, '#b9ad99', 0.55 + a, 2.2, 0.95 + b, h).material = M('#b9ad99');
      pyr(0.3, 1.9, '#b9ad99', 0.55, 2.2, 0.95, h, 8).material = M('#b9ad99');
      win(0.14, 0.5, 0.55, 1.4, 1.21, h);
      win(0.14, 0.5, 0.55, 0.5, 1.21, h);
      [
        ['#f3d98f', -2.8, 0.7],
        ['#f0c3a8', 0.1, -2.7],
        ['#f6e6c4', 1.3, -2.5],
        ['#cfe0d0', -2, -2.1],
      ].forEach(([k, x, z], i) => house(x, z, k, '#6a8a80', 1 + (i % 2) * 0.2));
      tree(-1.9, 2, 1.1);
      tree(-0.4, 2.7, 1);
      tree(2.8, -1, 0.9);
      tree(0.5, 2.2, 0.8);
    },
  };
  L[o.city]();
  if (xmas) {
    const f = [1.3, 2.9];
    if (o.city !== 'koln' && o.city !== 'hamburg') {
      fir(f[0] - 1, f[1], 1.9);
      for (let i = 0; i < 12; i++) {
        const a = i * 2.1,
          q = add(
            G('lt', () => new THREE.SphereGeometry(0.05, 6, 6)),
            M(['#ffd34d', '#ff6b6b', '#7cc4ff'][i % 3], ['#ffb000', '#ff2020', '#2080ff'][i % 3]),
            0.3 + Math.sin(a) * (0.62 - i * 0.05),
            0.3 + i * 0.09,
            2.9 + Math.cos(a) * (0.62 - i * 0.05),
          );
        q.castShadow = false;
        up.push((s) => {
          q.visible = (s * 1.3 + i * 0.37) % 1.6 > 0.35;
        });
      }
    }
    for (const [x, z] of [
      [-1.3, 3.2],
      [1.7, 2.9],
    ])
      if (o.city !== 'koln' && o.city !== 'hamburg') {
        const g = new THREE.Group();
        g.position.set(x, 0, z);
        g.rotation.y = Math.atan2(x, z);
        W.add(g);
        bx(0.7, 0.32, 0.4, '#8a5a3c', 0, 0, 0, g);
        const q = bx(0.6, 0.2, 0.04, '#ffdf9a', 0, 0.34, 0.1, g);
        q.material = M('#ffdf9a', '#ffb84d');
        roof(0.85, 0.3, 0.6, '#c0392b', 0, 0.56, 0, g);
      }
  }
  // nori, ninsoare sau ploaie
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    sc.add(g);
    const m = new THREE.MeshStandardMaterial({ color: wet ? '#8a97a8' : '#fff', roughness: 1, transparent: true, opacity: t.lit ? 0.55 : 0.92 });
    [
      [0, 0, 0.42],
      [0.42, -0.06, 0.32],
      [-0.42, -0.08, 0.3],
      [0.12, 0.2, 0.3],
    ].forEach(([x, y, r]) => {
      const q = new THREE.Mesh(
        G('cl' + r, () => new THREE.IcosahedronGeometry(r, 2)),
        m,
      );
      q.position.set(x, y, 0);
      g.add(q);
    });
    up.push((s) => {
      g.position.set(((i * 4.3 + s * 0.12) % 17) - 8.5, 4.3 + (i % 2) * 0.9, -5.5 - (i % 2));
    });
  }
  if (snow || wet) {
    const N = wet ? 320 : 260,
      p = new Float32Array(N * 3),
      v = [];
    for (let i = 0; i < N; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = Math.random() * 6.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
      v.push(wet ? 7 + Math.random() * 3 : 0.5 + Math.random() * 0.6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const q = new THREE.Points(g, new THREE.PointsMaterial({ color: wet ? '#cfe0ff' : '#fff', size: wet ? 0.05 : 0.085, transparent: true, opacity: 0.9 }));
    sc.add(q);
    up.push((s, d) => {
      for (let i = 0; i < N; i++) {
        p[i * 3 + 1] -= v[i] * d;
        if (!wet) p[i * 3] += Math.sin(s + i) * 0.004;
        if (p[i * 3 + 1] < 0) p[i * 3 + 1] = 6.5;
      }
      g.attributes.position.needsUpdate = true;
    });
  }
  // cameră: se leagănă singură, urmează degetul
  let rot = 0,
    vel = 0,
    drag = null,
    last = 0,
    raf = 0,
    vis = true,
    tt = 0,
    fr = 0;
  const el = rd.domElement;
  el.style.touchAction = 'pan-y';
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, m: 0 };
  });
  const mv = (e) => {
    if (!drag) return;
    const d = e.clientX - drag.x;
    drag.x = e.clientX;
    drag.m += Math.abs(d);
    rot += d * 0.009;
    vel = d * 0.009;
  };
  const upx = () => {
    if (drag && drag.m < 6) o.onTap?.();
    drag = null;
  };
  addEventListener('pointermove', mv);
  addEventListener('pointerup', upx);
  const cx = () => {
    drag = null;
  };
  addEventListener('pointercancel', cx);
  const size = () => {
    const w = box.clientWidth,
      h = box.clientHeight;
    if (!w || !h) return;
    rd.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  const draw = (d) => {
    tt += d;
    if (!drag) {
      vel *= 0.94;
      rot += vel;
    }
    W.rotation.y = rot + Math.sin(tt * 0.16) * 0.38;
    const y = 5.3,
      z = 15.8;
    cam.position.set(0, y, z);
    cam.lookAt(0, 1.5, 0);
    up.forEach((f) => f(tt, d));
    rd.shadowMap.autoUpdate = fr++ % 2 === 0;
    rd.render(sc, cam);
  };
  const loop = (ms) => {
    raf = requestAnimationFrame(loop);
    const d = (ms - last) / 1000;
    if (d < 0.03) return;
    last = ms;
    draw(Math.min(d, 0.06));
  };
  const go = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    if (vis && !document.hidden && !quiet) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((e) => {
    vis = e[0].isIntersecting;
    go();
  });
  io.observe(box);
  const ro = new ResizeObserver(() => {
    size();
    draw(0);
  });
  ro.observe(box);
  document.addEventListener('visibilitychange', go);
  size();
  draw(1);
  go();
  return {
    still() {
      draw(0);
      try {
        return el.toDataURL('image/webp', 0.9);
      } catch {
        return '';
      }
    },
    stop() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', go);
      removeEventListener('pointermove', mv);
      removeEventListener('pointerup', upx);
      removeEventListener('pointercancel', cx);
      sc.traverse((q) => {
        q.geometry?.dispose();
        q.material?.dispose?.();
      });
      rd.dispose();
      rd.forceContextLoss();
      el.remove();
    },
  };
}
